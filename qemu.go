package main

import (
	"bufio"
	"encoding/json"
	"fmt"
	"io"
	"net"
	"os"
	"os/exec"
	"path/filepath"
	"regexp"
	"runtime"
	"strconv"
	"strings"
	"sync"
	"time"

	"golang.org/x/text/encoding/charmap"
)

const maxLogLines = 4000

// ProcInfo stores live runtime state for a running VM.
type ProcInfo struct {
	Cmd       *exec.Cmd
	PID       int
	StartedAt time.Time
	QMPPort   int
	Paused    bool
	Stdin     io.WriteCloser
}

// VMRuntime is a snapshot of a VM's live state for UI rendering.
type VMRuntime struct {
	Running   bool
	Paused    bool
	PID       int
	StartedAt time.Time
	QMPPort   int
}

// Engine owns QEMU discovery, running processes and logs.
type cachedFormat struct {
	format  string
	size    int64
	modTime time.Time
}

type Engine struct {
	QemuPath string
	ImgPath  string

	mu          sync.Mutex
	procs       map[string]*ProcInfo
	starting    map[string]bool
	logs        map[string][]string
	listeners   map[string][]chan string
	formatCache map[string]cachedFormat

	OnOutput func(vmID, line string)
	OnExit   func(vmID string)
}

func resolveTool(name string) string {
	if p, err := exec.LookPath(name); err == nil {
		return p
	}
	candidates := []string{
		filepath.Join(`C:\Program Files\qemu`, name+".exe"),
		filepath.Join(`C:\Program Files\qemu`, name),
	}
	if local := os.Getenv("LOCALAPPDATA"); local != "" {
		candidates = append(candidates,
			filepath.Join(local, "Programs", "qemu", name+".exe"),
			filepath.Join(local, "qemu", name+".exe"),
		)
	}
	if exe, err := os.Executable(); err == nil {
		candidates = append(candidates,
			filepath.Join(filepath.Dir(exe), name+".exe"),
			filepath.Join(filepath.Dir(exe), "qemu", name+".exe"),
		)
	}
	for _, c := range candidates {
		if st, err := os.Stat(c); err == nil && !st.IsDir() {
			return c
		}
	}
	return ""
}

// RefreshTools re-runs QEMU discovery (e.g. after installing QEMU).
func (e *Engine) RefreshTools() {
	e.mu.Lock()
	defer e.mu.Unlock()
	e.QemuPath = resolveTool("qemu-system-x86_64")
	e.ImgPath = resolveTool("qemu-img")
}

// decodeQemuText converts qemu-img output from the Windows ANSI code page
// (CP1251 on this machine) to UTF-8 so Cyrillic snapshot tags list correctly.
func decodeQemuText(b []byte) string {
	if runtime.GOOS == "windows" {
		if d, err := charmap.Windows1251.NewDecoder().Bytes(b); err == nil {
			return strings.TrimSpace(string(d))
		}
	}
	return strings.TrimSpace(string(b))
}

func NewEngine() *Engine {
	return &Engine{
		QemuPath:    resolveTool("qemu-system-x86_64"),
		ImgPath:     resolveTool("qemu-img"),
		procs:       make(map[string]*ProcInfo),
		starting:    make(map[string]bool),
		logs:        make(map[string][]string),
		listeners:   make(map[string][]chan string),
		formatCache: make(map[string]cachedFormat),
	}
}

func defaultAccel() string {
	switch runtime.GOOS {
	case "windows":
		return "whpx"
	case "darwin":
		return "hvf"
	default:
		return "kvm"
	}
}

func escapeQemuOption(s string) string {
	return strings.ReplaceAll(s, ",", ",,")
}

func (e *Engine) HasQEMU() bool { return e.QemuPath != "" }
func (e *Engine) HasImg() bool  { return e.ImgPath != "" }

func (e *Engine) IsRunning(vmID string) bool {
	e.mu.Lock()
	defer e.mu.Unlock()
	if _, ok := e.procs[vmID]; ok {
		return true
	}
	return e.starting[vmID]
}

func (e *Engine) RunningCount() int {
	e.mu.Lock()
	defer e.mu.Unlock()
	return len(e.procs)
}

func (e *Engine) Runtime(vmID string) VMRuntime {
	e.mu.Lock()
	defer e.mu.Unlock()
	p, ok := e.procs[vmID]
	if !ok {
		return VMRuntime{}
	}
	return VMRuntime{
		Running:   true,
		Paused:    p.Paused,
		PID:       p.PID,
		StartedAt: p.StartedAt,
		QMPPort:   p.QMPPort,
	}
}

func freeLocalPort() (int, error) {
	ln, err := net.Listen("tcp", "127.0.0.1:0")
	if err != nil {
		return 0, err
	}
	defer ln.Close()
	addr, ok := ln.Addr().(*net.TCPAddr)
	if !ok {
		return 0, fmt.Errorf("unexpected listener address")
	}
	return addr.Port, nil
}

// splitArgs splits ExtraArgs on whitespace, honoring double quotes and \" escapes.
func splitArgs(s string) []string {
	var args []string
	var cur strings.Builder
	inQuote := false
	hasToken := false
	runes := []rune(s)
	for i := 0; i < len(runes); i++ {
		r := runes[i]
		if r == '\\' && i+1 < len(runes) && runes[i+1] == '"' {
			cur.WriteRune('"')
			hasToken = true
			i++
			continue
		}
		switch {
		case r == '"':
			inQuote = !inQuote
			hasToken = true
		case (r == ' ' || r == '\t' || r == '\n') && !inQuote:
			if hasToken {
				args = append(args, cur.String())
				cur.Reset()
				hasToken = false
			}
		default:
			cur.WriteRune(r)
			hasToken = true
		}
	}
	if hasToken {
		args = append(args, cur.String())
	}
	return args
}

// ValidateVM checks for obvious launch problems before starting QEMU.
func (e *Engine) ValidateVM(vm VM) []string {
	var errs []string
	if e.QemuPath == "" {
		errs = append(errs, "qemu-system-x86_64 не знайдено")
	}
	if vm.CPU < 1 {
		errs = append(errs, "CPU має бути >= 1")
	}
	if vm.RAM_MB < 128 {
		errs = append(errs, "RAM має бути >= 128 MB")
	}
	if disk := strings.TrimSpace(vm.DiskPath); disk != "" {
		if ok, _ := DiskFileInfo(disk); !ok {
			errs = append(errs, "Файл диска не знайдено: "+disk)
		}
	}
	if iso := strings.TrimSpace(vm.ISOPath); iso != "" {
		if ok, _ := DiskFileInfo(iso); !ok {
			errs = append(errs, "ISO файл не знайдено: "+iso)
		}
	}
	return errs
}

func BuildArgs(vm VM, qmpPort int) []string {
	cpu := vm.CPU
	if cpu < 1 {
		cpu = 1
	}
	ram := vm.RAM_MB
	if ram < 128 {
		ram = 512
	}
	accel := strings.TrimSpace(vm.Accel)
	if accel == "" || accel == "auto" {
		accel = defaultAccel()
	}

	args := []string{"-name", escapeQemuOption(vm.Name)}
	if accel == "whpx" && runtime.GOOS == "windows" {
		args = append(args, "-machine", "q35,accel=whpx:tcg")
	} else if strings.Contains(accel, ":") {
		args = append(args, "-machine", "q35,accel="+accel)
	} else {
		args = append(args, "-machine", "q35", "-accel", accel)
	}

	args = append(args,
		"-cpu", "max",
		"-smp", strconv.Itoa(cpu),
		"-m", strconv.Itoa(ram),
	)

	if disk := strings.TrimSpace(vm.DiskPath); disk != "" {
		format := strings.ToLower(strings.TrimSpace(vm.DiskFormat))
		if format == "" {
			format = "qcow2"
		}
		args = append(args, "-drive", "file="+escapeQemuOption(disk)+",format="+format+",if=virtio")
	}
	if iso := strings.TrimSpace(vm.ISOPath); iso != "" {
		args = append(args, "-cdrom", iso)
	}
	if boot := strings.TrimSpace(vm.BootOrder); boot != "" && boot != "auto" {
		args = append(args, "-boot", "order="+boot)
	}
	if vm.Headless {
		args = append(args, "-nographic")
	} else if disp := strings.TrimSpace(vm.Display); disp != "" && disp != "default" {
		if strings.HasPrefix(disp, "vnc=") {
			args = append(args, "-vnc", strings.TrimPrefix(disp, "vnc="))
		} else {
			args = append(args, "-display", disp)
		}
	}
	if netw := strings.TrimSpace(vm.Network); netw != "" {
		if netw == "none" {
			args = append(args, "-nic", "none")
		} else {
			netID := netdevID(netw)
			if netID == "" {
				netID = "n0"
				netw += ",id=" + netID
			}
			args = append(args, "-netdev", netw, "-device", "virtio-net-pci,netdev="+netID)
		}
	}
	if qmpPort > 0 {
		args = append(args, "-qmp", fmt.Sprintf("tcp:127.0.0.1:%d,server=on,wait=off", qmpPort))
	}
	if extra := strings.TrimSpace(vm.ExtraArgs); extra != "" {
		args = append(args, splitArgs(extra)...)
	}
	return args
}

var netdevIDRe = regexp.MustCompile(`(?:^|,)id=([^,]+)`)

func netdevID(netdev string) string {
	m := netdevIDRe.FindStringSubmatch(netdev)
	if m == nil {
		return ""
	}
	return strings.TrimSpace(m[1])
}

func quoteArg(s string) string {
	if s == "" || strings.ContainsAny(s, " \t\"") {
		return `"` + strings.ReplaceAll(s, `"`, `\"`) + `"`
	}
	return s
}

func quoteAll(args []string) []string {
	out := make([]string, len(args))
	for i, a := range args {
		out[i] = quoteArg(a)
	}
	return out
}

func (e *Engine) CommandLine(vm VM) string {
	if vm.DiskPath != "" && vm.DiskFormat == "" {
		vm.DiskFormat = e.DetectDiskFormat(vm.DiskPath)
	}
	program := e.QemuPath
	if program == "" {
		program = "qemu-system-x86_64"
	}
	parts := []string{quoteArg(program)}
	for _, a := range BuildArgs(vm, 0) {
		parts = append(parts, quoteArg(a))
	}
	return strings.Join(parts, " ")
}

func (e *Engine) appendLog(vmID, line string) {
	e.mu.Lock()
	lines := append(e.logs[vmID], line)
	if len(lines) > maxLogLines {
		lines = lines[len(lines)-maxLogLines:]
	}
	e.logs[vmID] = lines
	// Send while holding the lock so unsub cannot close the channel mid-send.
	for _, ch := range e.listeners[vmID] {
		select {
		case ch <- line:
		default:
		}
	}
	e.mu.Unlock()

	if e.OnOutput != nil {
		e.OnOutput(vmID, line)
	}
}

func (e *Engine) ClearLogs(vmID string) {
	e.mu.Lock()
	e.logs[vmID] = nil
	e.mu.Unlock()
}

func (e *Engine) LogLines(vmID string) []string {
	e.mu.Lock()
	defer e.mu.Unlock()
	out := make([]string, len(e.logs[vmID]))
	copy(out, e.logs[vmID])
	return out
}

func (e *Engine) SubscribeLogs(vmID string) (chan string, func()) {
	ch := make(chan string, 128)
	e.mu.Lock()
	e.listeners[vmID] = append(e.listeners[vmID], ch)
	e.mu.Unlock()
	unsub := func() {
		e.mu.Lock()
		defer e.mu.Unlock()
		subs := e.listeners[vmID]
		for i, s := range subs {
			if s == ch {
				e.listeners[vmID] = append(subs[:i], subs[i+1:]...)
				close(ch)
				break
			}
		}
	}
	return ch, unsub
}

func (e *Engine) scanPipe(vmID string, rd io.Reader) {
	sc := bufio.NewScanner(rd)
	sc.Buffer(make([]byte, 0, 64*1024), 1024*1024)
	for sc.Scan() {
		line := strings.TrimRight(sc.Text(), "\r")
		e.appendLog(vmID, line)
	}
	if err := sc.Err(); err != nil {
		e.appendLog(vmID, "[sys] log reader: "+err.Error())
		// Keep draining the pipe so a chatty/long output cannot block QEMU.
		_, _ = io.Copy(io.Discard, rd)
	}
}

// DetectDiskFormat reads the real image format using qemu-img info.
func (e *Engine) DetectDiskFormat(diskPath string) string {
	diskPath = strings.TrimSpace(diskPath)
	if diskPath == "" {
		return ""
	}
	var size int64
	var modTime time.Time
	hasStat := false
	if st, err := os.Stat(diskPath); err == nil && !st.IsDir() {
		size = st.Size()
		modTime = st.ModTime()
		hasStat = true
	}
	e.mu.Lock()
	if c, ok := e.formatCache[diskPath]; ok && c.format != "" && hasStat && c.size == size && c.modTime.Equal(modTime) {
		e.mu.Unlock()
		return c.format
	}
	imgPath := e.ImgPath
	e.mu.Unlock()
	format := ""
	probed := false
	if imgPath != "" {
		out, err := hiddenCommand(imgPath, "info", "--output=json", diskPath).CombinedOutput()
		if err == nil {
			var parsed struct {
				Format string `json:"format"`
			}
			if json.Unmarshal(out, &parsed) == nil && parsed.Format != "" {
				format = strings.ToLower(parsed.Format)
				probed = true
			}
		}
	}
	if format == "" {
		switch strings.ToLower(filepath.Ext(diskPath)) {
		case ".qcow2":
			format = "qcow2"
		case ".raw", ".img":
			format = "raw"
		case ".vmdk":
			format = "vmdk"
		case ".vdi":
			format = "vdi"
		case ".vhdx":
			format = "vhdx"
		default:
			format = "qcow2"
		}
	}
	// Only cache a verified probe tied to current file size/mtime. Extension
	// fallbacks are not cached, so later real files are detected correctly.
	if probed && hasStat {
		e.mu.Lock()
		if e.formatCache == nil {
			e.formatCache = make(map[string]cachedFormat)
		}
		e.formatCache[diskPath] = cachedFormat{format: format, size: size, modTime: modTime}
		e.mu.Unlock()
	}
	return format
}

func (e *Engine) Start(vm VM) error {
	if errs := e.ValidateVM(vm); len(errs) > 0 {
		return fmt.Errorf("%s", strings.Join(errs, "; "))
	}
	if vm.DiskPath != "" && vm.DiskFormat == "" {
		vm.DiskFormat = e.DetectDiskFormat(vm.DiskPath)
	}
	e.mu.Lock()
	if e.starting == nil {
		e.starting = make(map[string]bool)
	}
	if _, ok := e.procs[vm.ID]; ok {
		e.mu.Unlock()
		return fmt.Errorf("VM вже запущена")
	}
	if e.starting[vm.ID] {
		e.mu.Unlock()
		return fmt.Errorf("VM вже запускається")
	}
	// Reserve the slot before releasing the lock to prevent double-start races.
	e.starting[vm.ID] = true
	e.logs[vm.ID] = nil
	e.mu.Unlock()
	startedOK := false
	defer func() {
		if !startedOK {
			e.mu.Lock()
			delete(e.starting, vm.ID)
			e.mu.Unlock()
		}
	}()

	qmpPort, err := freeLocalPort()
	if err != nil {
		qmpPort = 0
	}

	args := BuildArgs(vm, qmpPort)
	cmd := noConsoleCommand(e.QemuPath, args...)
	stdin, err := cmd.StdinPipe()
	if err != nil {
		return err
	}
	stdout, err := cmd.StdoutPipe()
	if err != nil {
		return err
	}
	stderr, err := cmd.StderrPipe()
	if err != nil {
		return err
	}
	if err := cmd.Start(); err != nil {
		return err
	}

	info := &ProcInfo{
		Cmd:       cmd,
		PID:       cmd.Process.Pid,
		StartedAt: time.Now(),
		QMPPort:   qmpPort,
		Stdin:     stdin,
	}

	e.mu.Lock()
	e.procs[vm.ID] = info
	delete(e.starting, vm.ID)
	e.mu.Unlock()
	startedOK = true

	e.appendLog(vm.ID, fmt.Sprintf("$ %s %s", quoteArg(e.QemuPath), strings.Join(quoteAll(args), " ")))
	e.appendLog(vm.ID, fmt.Sprintf("[sys] started pid=%d qmp=%d", info.PID, info.QMPPort))

	var scanWG sync.WaitGroup
	scanWG.Add(2)
	go func() {
		defer scanWG.Done()
		e.scanPipe(vm.ID, stdout)
	}()
	go func() {
		defer scanWG.Done()
		e.scanPipe(vm.ID, stderr)
	}()

	go func(id string, c *exec.Cmd) {
		// Wait until both pipes reach EOF before calling Wait, as required by os/exec.
		scanWG.Wait()
		err := c.Wait()
		e.mu.Lock()
		if cur, ok := e.procs[id]; ok && cur.Cmd == c {
			delete(e.procs, id)
		}
		e.mu.Unlock()
		if err != nil {
			e.appendLog(id, "[exit] process ended: "+err.Error())
		} else {
			e.appendLog(id, "[exit] process ended cleanly")
		}
		if e.OnExit != nil {
			e.OnExit(id)
		}
	}(vm.ID, cmd)

	return nil
}

func readQMPResult(rd *bufio.Reader) error {
	for i := 0; i < 16; i++ {
		line, err := rd.ReadString('\n')
		if err != nil {
			return err
		}
		var resp struct {
			Return any `json:"return"`
			Error  *struct {
				Desc string `json:"desc"`
			} `json:"error"`
			Event string `json:"event"`
		}
		if json.Unmarshal([]byte(line), &resp) != nil {
			continue
		}
		if resp.Event != "" {
			continue
		}
		if resp.Error != nil {
			if resp.Error.Desc == "" {
				resp.Error.Desc = "unknown QMP error"
			}
			return fmt.Errorf("QMP: %s", resp.Error.Desc)
		}
		return nil
	}
	return fmt.Errorf("QMP: no response")
}

func sendQMPCmd(port int, command string) error {
	if port <= 0 {
		return fmt.Errorf("QMP порт недоступний")
	}
	addr := fmt.Sprintf("127.0.0.1:%d", port)
	conn, err := net.DialTimeout("tcp", addr, 2*time.Second)
	if err != nil {
		return err
	}
	defer conn.Close()
	_ = conn.SetDeadline(time.Now().Add(3 * time.Second))

	rd := bufio.NewReader(conn)
	if _, err := rd.ReadString('\n'); err != nil { // QMP greeting
		return err
	}
	if err := json.NewEncoder(conn).Encode(map[string]any{"execute": "qmp_capabilities"}); err != nil {
		return err
	}
	if err := readQMPResult(rd); err != nil {
		return err
	}
	if err := json.NewEncoder(conn).Encode(map[string]any{"execute": command}); err != nil {
		return err
	}
	return readQMPResult(rd)
}

func (e *Engine) GracefulStop(vmID string) error {
	e.mu.Lock()
	p, ok := e.procs[vmID]
	e.mu.Unlock()
	if !ok {
		return fmt.Errorf("VM не запущена")
	}
	if p.QMPPort > 0 {
		if err := sendQMPCmd(p.QMPPort, "system_powerdown"); err == nil {
			e.appendLog(vmID, "[sys] sent ACPI system_powerdown via QMP")
			return nil
		}
	}
	e.appendLog(vmID, "[sys] QMP unavailable, forcing kill")
	return p.Cmd.Process.Kill()
}

func (e *Engine) ForceStop(vmID string) error {
	e.mu.Lock()
	p, ok := e.procs[vmID]
	e.mu.Unlock()
	if !ok {
		return fmt.Errorf("VM не запущена")
	}
	e.appendLog(vmID, "[sys] force killing process")
	return p.Cmd.Process.Kill()
}

// QMPAction runs system_reset, stop (pause), or cont (resume) on a running VM.
func (e *Engine) QMPAction(vmID, action string) error {
	e.mu.Lock()
	p, ok := e.procs[vmID]
	e.mu.Unlock()
	if !ok {
		return fmt.Errorf("VM не запущена")
	}
	var cmd string
	switch action {
	case "reset":
		cmd = "system_reset"
	case "pause":
		cmd = "stop"
	case "resume":
		cmd = "cont"
	default:
		return fmt.Errorf("невідома дія: %s", action)
	}
	if err := sendQMPCmd(p.QMPPort, cmd); err != nil {
		return err
	}
	e.mu.Lock()
	if cur, exists := e.procs[vmID]; exists && cur == p {
		if action == "pause" {
			cur.Paused = true
		} else if action == "resume" || action == "reset" {
			cur.Paused = false
		}
	}
	e.mu.Unlock()
	e.appendLog(vmID, "[sys] QMP action: "+cmd)
	return nil
}

// ShutdownAll powerdowns running VMs and kills the ones still alive after a short grace period.
func (e *Engine) ShutdownAll() {
	e.mu.Lock()
	procs := make([]*ProcInfo, 0, len(e.procs))
	for _, p := range e.procs {
		procs = append(procs, p)
	}
	e.mu.Unlock()
	if len(procs) == 0 {
		return
	}
	for _, p := range procs {
		if p.QMPPort > 0 {
			_ = sendQMPCmd(p.QMPPort, "system_powerdown")
		}
	}
	deadline := time.Now().Add(5 * time.Second)
	for time.Now().Before(deadline) {
		if e.RunningCount() == 0 {
			return
		}
		time.Sleep(100 * time.Millisecond)
	}
	e.mu.Lock()
	left := make([]*ProcInfo, 0, len(e.procs))
	for _, p := range e.procs {
		left = append(left, p)
	}
	e.mu.Unlock()
	for _, p := range left {
		_ = p.Cmd.Process.Kill()
	}
}

// Snapshot is an internal qcow2 snapshot.
type Snapshot struct {
	ID   int    `json:"id"`
	Tag  string `json:"tag"`
	Info string `json:"info"`
}

var snapRowRe = regexp.MustCompile(`^\s*(\d+)\s+(\S+)\s*(.*)$`)

func (e *Engine) ListSnapshots(diskPath string) ([]Snapshot, error) {
	if e.ImgPath == "" {
		return nil, fmt.Errorf("qemu-img не знайдено")
	}
	diskPath = strings.TrimSpace(diskPath)
	if diskPath == "" {
		return nil, fmt.Errorf("у VM не вказано шлях до диска")
	}
	out, err := hiddenCommand(e.ImgPath, "snapshot", "-l", diskPath).CombinedOutput()
	text := decodeQemuText(out)
	if err != nil {
		if text == "" {
			text = err.Error()
		}
		return nil, fmt.Errorf("%s", text)
	}
	var snaps []Snapshot
	for _, line := range strings.Split(text, "\n") {
		line = strings.TrimRight(line, "\r")
		trimmed := strings.TrimSpace(line)
		if trimmed == "" || strings.HasPrefix(trimmed, "Snapshot list") || strings.HasPrefix(trimmed, "ID") {
			continue
		}
		m := snapRowRe.FindStringSubmatch(line)
		if m == nil {
			continue
		}
		id, _ := strconv.Atoi(m[1])
		snaps = append(snaps, Snapshot{ID: id, Tag: m[2], Info: strings.TrimSpace(m[3])})
	}
	return snaps, nil
}

func (e *Engine) snapshotOp(diskPath, flag, tag string) (string, error) {
	if e.ImgPath == "" {
		return "", fmt.Errorf("qemu-img не знайдено")
	}
	args := []string{"snapshot", flag}
	if tag != "" {
		args = append(args, tag)
	}
	args = append(args, diskPath)
	out, err := hiddenCommand(e.ImgPath, args...).CombinedOutput()
	res := decodeQemuText(out)
	if err != nil {
		if res == "" {
			res = err.Error()
		}
		return res, err
	}
	return res, nil
}

func (e *Engine) CreateSnapshot(diskPath, tag string) (string, error) {
	tag = strings.TrimSpace(tag)
	if tag == "" {
		return "", fmt.Errorf("не вказано назву снапшоту")
	}
	return e.snapshotOp(diskPath, "-c", tag)
}

func (e *Engine) RestoreSnapshot(diskPath, tag string) (string, error) {
	return e.snapshotOp(diskPath, "-a", tag)
}

func (e *Engine) DeleteSnapshot(diskPath, tag string) (string, error) {
	return e.snapshotOp(diskPath, "-d", tag)
}

func (e *Engine) CreateDisk(imagePath, size string) (string, error) {
	if e.ImgPath == "" {
		return "", fmt.Errorf("qemu-img не знайдено")
	}
	imagePath = strings.TrimSpace(imagePath)
	size = strings.TrimSpace(size)
	if imagePath == "" {
		return "", fmt.Errorf("не вказано ім'я файлу")
	}
	if size == "" {
		return "", fmt.Errorf("не вказано розмір")
	}
	if err := os.MkdirAll(filepath.Dir(imagePath), 0o755); err != nil {
		return "", err
	}
	out, err := hiddenCommand(e.ImgPath, "create", "-f", "qcow2", imagePath, size).CombinedOutput()
	res := decodeQemuText(out)
	if err != nil {
		if res == "" {
			res = err.Error()
		}
		return res, err
	}
	return res, nil
}

func (e *Engine) DiskInfo(diskPath string) (string, error) {
	if e.ImgPath == "" {
		return "", fmt.Errorf("qemu-img не знайдено")
	}
	diskPath = strings.TrimSpace(diskPath)
	if diskPath == "" {
		return "", fmt.Errorf("не вказано шлях до диска")
	}
	out, err := hiddenCommand(e.ImgPath, "info", diskPath).CombinedOutput()
	res := decodeQemuText(out)
	if err != nil {
		if res == "" {
			res = err.Error()
		}
		return res, err
	}
	return res, nil
}

func formatUptime(started time.Time) string {
	d := time.Since(started).Round(time.Second)
	if d < 0 {
		d = 0
	}
	h := int(d.Hours())
	m := int(d.Minutes()) % 60
	s := int(d.Seconds()) % 60
	if h > 0 {
		return fmt.Sprintf("%dh %02dm %02ds", h, m, s)
	}
	if m > 0 {
		return fmt.Sprintf("%dm %02ds", m, s)
	}
	return fmt.Sprintf("%ds", s)
}

// DiskDetails holds parsed metadata from `qemu-img info --output=json`.
type DiskDetails struct {
	Path        string `json:"path"`
	Format      string `json:"format"`
	VirtualSize int64  `json:"virtual_size"`
	ActualSize  int64  `json:"actual_size"`
	ClusterSize int64  `json:"cluster_size"`
	BackingFile string `json:"backing_file"`
	Raw         string `json:"raw"`
}

func (e *Engine) DiskDetails(diskPath string) (DiskDetails, error) {
	if e.ImgPath == "" {
		return DiskDetails{}, fmt.Errorf("qemu-img не знайдено")
	}
	diskPath = strings.TrimSpace(diskPath)
	if diskPath == "" {
		return DiskDetails{}, fmt.Errorf("не вказано шлях до диска")
	}
	raw, err := e.DiskInfo(diskPath)
	if err != nil {
		return DiskDetails{Path: diskPath, Raw: raw}, err
	}
	d := DiskDetails{Path: diskPath, Raw: raw}
	out, jerr := hiddenCommand(e.ImgPath, "info", "--output=json", diskPath).CombinedOutput()
	if jerr == nil {
		var parsed struct {
			Format      string `json:"format"`
			VirtualSize int64  `json:"virtual-size"`
			ActualSize  int64  `json:"actual-size"`
			ClusterSize int64  `json:"cluster-size"`
			BackingFile string `json:"backing-filename"`
		}
		if json.Unmarshal(out, &parsed) == nil {
			d.Format = parsed.Format
			d.VirtualSize = parsed.VirtualSize
			d.ActualSize = parsed.ActualSize
			d.ClusterSize = parsed.ClusterSize
			d.BackingFile = parsed.BackingFile
		}
	}
	return d, nil
}

// ResizeDisk grows (or sets size of) a qcow2 image, e.g. sizeArg="+10G" or "50G".
func (e *Engine) ResizeDisk(diskPath, sizeArg string) (string, error) {
	if e.ImgPath == "" {
		return "", fmt.Errorf("qemu-img не знайдено")
	}
	diskPath = strings.TrimSpace(diskPath)
	sizeArg = strings.TrimSpace(sizeArg)
	if diskPath == "" {
		return "", fmt.Errorf("не вказано шлях до диска")
	}
	if sizeArg == "" {
		return "", fmt.Errorf("не вказано розмір")
	}
	out, err := hiddenCommand(e.ImgPath, "resize", diskPath, sizeArg).CombinedOutput()
	res := decodeQemuText(out)
	if err != nil {
		if res == "" {
			res = err.Error()
		}
		return res, err
	}
	if res == "" {
		res = "OK: диск розширено (" + sizeArg + ")"
	}
	return res, nil
}

// ShrinkDisk shrinks an image with --shrink. The guest partition/filesystem must be shrunk first.
func (e *Engine) ShrinkDisk(diskPath string, subGB int) (string, error) {
	if e.ImgPath == "" {
		return "", fmt.Errorf("qemu-img не знайдено")
	}
	diskPath = strings.TrimSpace(diskPath)
	if diskPath == "" {
		return "", fmt.Errorf("не вказано шлях до диска")
	}
	if subGB < 1 {
		return "", fmt.Errorf("GB >= 1")
	}
	if snaps, serr := e.ListSnapshots(diskPath); serr == nil && len(snaps) > 0 {
		return "", fmt.Errorf("у диска є снапшоти (%d) — перед зменшенням видали їх", len(snaps))
	}
	d, err := e.DiskDetails(diskPath)
	if err != nil {
		return "", err
	}
	if d.VirtualSize <= 0 {
		return "", fmt.Errorf("не вдалося визначити віртуальний розмір диска")
	}
	newSize := d.VirtualSize - int64(subGB)*1024*1024*1024
	if newSize < 1024*1024*1024 {
		return "", fmt.Errorf("не можна зменшити диск менше 1 GiB")
	}
	out, err := hiddenCommand(e.ImgPath, "resize", "--shrink", diskPath, fmt.Sprintf("-%dG", subGB)).CombinedOutput()
	res := decodeQemuText(out)
	if err != nil {
		if res == "" {
			res = err.Error()
		}
		return res, err
	}
	if res == "" {
		res = fmt.Sprintf("OK: диск зменшено на %dG (новий розмір %s)", subGB, formatBytes(newSize))
	}
	return res, nil
}

// CheckDisk runs `qemu-img check` to verify image integrity.
func (e *Engine) CheckDisk(diskPath string) (string, error) {
	if e.ImgPath == "" {
		return "", fmt.Errorf("qemu-img не знайдено")
	}
	diskPath = strings.TrimSpace(diskPath)
	if diskPath == "" {
		return "", fmt.Errorf("не вказано шлях до диска")
	}
	out, err := hiddenCommand(e.ImgPath, "check", diskPath).CombinedOutput()
	res := decodeQemuText(out)
	if err != nil {
		if res == "" {
			res = err.Error()
		}
		return res, err
	}
	return res, nil
}

// CompactDisk converts/compresses a qcow2 image into a temp file and swaps it in atomically.
func (e *Engine) CompactDisk(diskPath string) (string, error) {
	if e.ImgPath == "" {
		return "", fmt.Errorf("qemu-img не знайдено")
	}
	diskPath = strings.TrimSpace(diskPath)
	if diskPath == "" {
		return "", fmt.Errorf("не вказано шлях до диска")
	}
	details, derr := e.DiskDetails(diskPath)
	if derr == nil && details.Format != "" && details.Format != "qcow2" {
		return "", fmt.Errorf("стискати можна тільки qcow2 (зараз %s)", details.Format)
	}
	snaps, serr := e.ListSnapshots(diskPath)
	if serr == nil && len(snaps) > 0 {
		return "", fmt.Errorf("у диска є снапшоти (%d) — конвертація їх видалить, спочатку видали снапшоти", len(snaps))
	}
	stBefore, err := os.Stat(diskPath)
	if err != nil {
		return "", err
	}
	tmpPath := diskPath + ".compact.tmp"
	_ = os.Remove(tmpPath)
	out, err := hiddenCommand(e.ImgPath, "convert", "-O", "qcow2", "-c", diskPath, tmpPath).CombinedOutput()
	res := decodeQemuText(out)
	if err != nil {
		_ = os.Remove(tmpPath)
		if res == "" {
			res = err.Error()
		}
		return res, err
	}
	stAfter, err := os.Stat(tmpPath)
	if err != nil {
		return "", err
	}
	if err := os.Rename(tmpPath, diskPath); err != nil {
		_ = os.Remove(tmpPath)
		return "", err
	}
	return fmt.Sprintf("Стиснуто: %s -> %s", formatBytes(stBefore.Size()), formatBytes(stAfter.Size())), nil
}

// BackupDisk copies the qcow2 file next to the original with a timestamped suffix.
func (e *Engine) BackupDisk(diskPath string) (string, error) {
	diskPath = strings.TrimSpace(diskPath)
	if diskPath == "" {
		return "", fmt.Errorf("не вказано шлях до диска")
	}
	ext := filepath.Ext(diskPath)
	base := strings.TrimSuffix(diskPath, ext)
	dst := fmt.Sprintf("%s-backup-%s%s", base, time.Now().Format("20060102-150405"), ext)

	srcF, err := os.Open(diskPath)
	if err != nil {
		return "", err
	}
	defer srcF.Close()

	dstF, err := os.Create(dst)
	if err != nil {
		return "", err
	}
	n, err := io.Copy(dstF, srcF)
	cerr := dstF.Close()
	if err != nil {
		_ = os.Remove(dst)
		return "", err
	}
	if cerr != nil {
		_ = os.Remove(dst)
		return "", cerr
	}
	return fmt.Sprintf("Бекап збережено: %s (%s)", dst, formatBytes(n)), nil
}

// SendInput writes a line to a running VM's stdin (useful for -nographic console).
func (e *Engine) SendInput(vmID, text string) error {
	e.mu.Lock()
	p, ok := e.procs[vmID]
	e.mu.Unlock()
	if !ok {
		return fmt.Errorf("VM не запущена")
	}
	if p.Stdin == nil {
		return fmt.Errorf("stdin недоступний для цієї VM")
	}
	if !strings.HasSuffix(text, "\n") {
		text += "\n"
	}
	_, err := io.WriteString(p.Stdin, text)
	if err == nil {
		e.appendLog(vmID, "> "+strings.TrimRight(text, "\r\n"))
	}
	return err
}

// ConvertDisk converts a disk image to target format ("raw", "vmdk", "qcow2") next to the original.
func (e *Engine) ConvertDisk(diskPath, format string) (string, error) {
	if e.ImgPath == "" {
		return "", fmt.Errorf("qemu-img не знайдено")
	}
	diskPath = strings.TrimSpace(diskPath)
	format = strings.ToLower(strings.TrimSpace(format))
	switch format {
	case "raw", "vmdk", "qcow2", "vdi", "vhdx":
	default:
		return "", fmt.Errorf("непідтримуваний формат: %s", format)
	}
	if cur := e.DetectDiskFormat(diskPath); cur == format {
		return "", fmt.Errorf("диск уже у форматі %s", format)
	}
	ext := filepath.Ext(diskPath)
	base := strings.TrimSuffix(diskPath, ext)
	dst := fmt.Sprintf("%s-converted.%s", base, format)
	if _, err := os.Stat(dst); err == nil {
		return "", fmt.Errorf("файл вже існує: %s", dst)
	}
	out, err := hiddenCommand(e.ImgPath, "convert", "-O", format, diskPath, dst).CombinedOutput()
	res := decodeQemuText(out)
	if err != nil {
		if res == "" {
			res = err.Error()
		}
		return res, err
	}
	return fmt.Sprintf("Готово: %s", dst), nil
}
