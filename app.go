package main

import (
	"context"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"strings"
	"sync"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

type Store struct {
	mu      sync.Mutex
	path    string
	vms     []VM
	loadErr error
}

func NewStore(path string) *Store {
	vms, err := LoadVMs(path)
	if err != nil {
		// Keep the load error so Save/Delete cannot overwrite an unreadable file.
		return &Store{path: path, vms: []VM{}, loadErr: err}
	}
	if vms == nil {
		vms = []VM{}
	}
	return &Store{path: path, vms: vms}
}

func (s *Store) LoadError() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	return s.loadErr
}

func (s *Store) List() []VM {
	s.mu.Lock()
	defer s.mu.Unlock()
	out := make([]VM, len(s.vms))
	copy(out, s.vms)
	return out
}

func (s *Store) Get(id string) (VM, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for _, vm := range s.vms {
		if vm.ID == id {
			return vm, true
		}
	}
	return VM{}, false
}

func (s *Store) Save(vm VM) (VM, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.loadErr != nil {
		return vm, fmt.Errorf("vms.json не завантажено: %w", s.loadErr)
	}
	if vm.ID == "" {
		vm.ID = newVMID()
		s.vms = append(s.vms, vm)
	} else {
		found := false
		for i := range s.vms {
			if s.vms[i].ID == vm.ID {
				s.vms[i] = vm
				found = true
				break
			}
		}
		if !found {
			s.vms = append(s.vms, vm)
		}
	}
	if err := SaveVMs(s.path, s.vms); err != nil {
		return vm, err
	}
	return vm, nil
}

func (s *Store) Delete(id string) (bool, error) {
	s.mu.Lock()
	defer s.mu.Unlock()
	if s.loadErr != nil {
		return false, fmt.Errorf("vms.json не завантажено: %w", s.loadErr)
	}
	for i := range s.vms {
		if s.vms[i].ID == id {
			s.vms = append(s.vms[:i], s.vms[i+1:]...)
			if err := SaveVMs(s.path, s.vms); err != nil {
				return true, err
			}
			return true, nil
		}
	}
	return false, nil
}

type App struct {
	ctx        context.Context
	engine     *Engine
	store      *Store
	settingsMu sync.RWMutex
	settings   Settings
	installMu  sync.Mutex
}

func NewApp() *App {
	return &App{
		engine:   NewEngine(),
		store:    NewStore(configPath()),
		settings: LoadSettings(settingsPath()),
	}
}

func (a *App) startup(ctx context.Context) {
	a.ctx = ctx
	a.applyWindowTheme(a.GetSettings().Theme)
	a.engine.OnOutput = func(vmID, line string) {
		runtime.EventsEmit(ctx, "vm:log", map[string]string{
			"vm_id": vmID,
			"line":  line,
		})
	}
	a.engine.OnExit = func(vmID string) {
		runtime.EventsEmit(ctx, "vm:exit", vmID)
	}
}

func (a *App) shutdown(_ context.Context) {
	a.engine.ShutdownAll()
}

func (a *App) applyWindowTheme(theme string) {
	if a.ctx == nil {
		return
	}
	if theme == "light" {
		runtime.WindowSetLightTheme(a.ctx)
		runtime.WindowSetBackgroundColour(a.ctx, 250, 250, 250, 255)
	} else {
		runtime.WindowSetDarkTheme(a.ctx)
		runtime.WindowSetBackgroundColour(a.ctx, 9, 9, 11, 255)
	}
}

func (a *App) GetSettings() Settings {
	a.settingsMu.RLock()
	defer a.settingsMu.RUnlock()
	return a.settings
}

func (a *App) SaveSettings(s Settings) (Settings, error) {
	if s.Theme != "light" && s.Theme != "dark" {
		s.Theme = "dark"
	}
	if !IsSupportedLang(s.Lang) {
		s.Lang = "uk"
	}
	if s.RAMUnit != "GB" && s.RAMUnit != "MB" {
		s.RAMUnit = "GB"
	}
	a.settingsMu.Lock()
	a.settings = s
	a.settingsMu.Unlock()
	a.applyWindowTheme(s.Theme)
	if err := SaveSettings(settingsPath(), s); err != nil {
		return s, err
	}
	return s, nil
}

type HealthDTO struct {
	HasQEMU    bool   `json:"has_qemu"`
	HasImg     bool   `json:"has_img"`
	QemuPath   string `json:"qemu_path"`
	ImgPath    string `json:"img_path"`
	ConfigDir  string `json:"config_dir"`
	Running    int    `json:"running"`
	StoreError string `json:"store_error,omitempty"`
}

func (a *App) Health() HealthDTO {
	storeErr := ""
	if err := a.store.LoadError(); err != nil {
		storeErr = err.Error()
	}
	return HealthDTO{
		HasQEMU:    a.engine.HasQEMU(),
		HasImg:     a.engine.HasImg(),
		QemuPath:   a.engine.QemuPath,
		ImgPath:    a.engine.ImgPath,
		ConfigDir:  configDir(),
		Running:    a.engine.RunningCount(),
		StoreError: storeErr,
	}
}

type VMDTO struct {
	VM
	Running       bool   `json:"running"`
	Paused        bool   `json:"paused"`
	PID           int    `json:"pid"`
	Uptime        string `json:"uptime"`
	DiskExists    bool   `json:"disk_exists"`
	DiskSizeBytes int64  `json:"disk_size_bytes"`
	DiskSizeHuman string `json:"disk_size_human"`
	ISOExists     bool   `json:"iso_exists"`
	ISOSizeHuman  string `json:"iso_size_human"`
	Command       string `json:"command"`
}

func (a *App) toDTO(vm VM) VMDTO {
	rt := a.engine.Runtime(vm.ID)
	dOk, dSz := DiskFileInfo(vm.DiskPath)
	iOk, iSz := DiskFileInfo(vm.ISOPath)
	dHuman := ""
	if dOk {
		dHuman = formatBytes(dSz)
	}
	iHuman := ""
	if iOk {
		iHuman = formatBytes(iSz)
	}
	uptime := ""
	if rt.Running {
		uptime = formatUptime(rt.StartedAt)
	}
	return VMDTO{
		VM:            vm,
		Running:       rt.Running,
		Paused:        rt.Paused,
		PID:           rt.PID,
		Uptime:        uptime,
		DiskExists:    dOk,
		DiskSizeBytes: dSz,
		DiskSizeHuman: dHuman,
		ISOExists:     iOk,
		ISOSizeHuman:  iHuman,
		Command:       a.engine.CommandLine(vm),
	}
}

func (a *App) ListVMs() []VMDTO {
	vms := a.store.List()
	out := make([]VMDTO, len(vms))
	for i, vm := range vms {
		out[i] = a.toDTO(vm)
	}
	return out
}

func sanitizeVM(vm *VM) error {
	vm.Name = strings.TrimSpace(vm.Name)
	vm.DiskPath = strings.TrimSpace(vm.DiskPath)
	vm.ISOPath = strings.TrimSpace(vm.ISOPath)
	vm.Accel = strings.TrimSpace(vm.Accel)
	vm.Network = strings.TrimSpace(vm.Network)
	vm.Display = strings.TrimSpace(vm.Display)
	vm.BootOrder = strings.TrimSpace(vm.BootOrder)
	vm.DiskFormat = strings.ToLower(strings.TrimSpace(vm.DiskFormat))
	vm.ExtraArgs = strings.TrimSpace(vm.ExtraArgs)

	if vm.Name == "" {
		return fmt.Errorf("вкажи назву VM")
	}
	if vm.CPU < 1 {
		return fmt.Errorf("CPU >= 1")
	}
	if vm.RAM_MB < 128 {
		return fmt.Errorf("RAM >= 128 MB")
	}
	if vm.Accel == "" {
		vm.Accel = defaultAccel()
	}
	if vm.Display == "" {
		vm.Display = "default"
	}
	if vm.BootOrder == "" {
		vm.BootOrder = "auto"
	}
	return nil
}

func (a *App) SaveVM(vm VM) (VMDTO, error) {
	if err := sanitizeVM(&vm); err != nil {
		return VMDTO{}, err
	}
	if vm.DiskPath != "" && vm.DiskFormat == "" {
		vm.DiskFormat = a.engine.DetectDiskFormat(vm.DiskPath)
	}
	saved, err := a.store.Save(vm)
	if err != nil {
		return VMDTO{}, err
	}
	return a.toDTO(saved), nil
}

func (a *App) DeleteVM(id string) error {
	if a.engine.IsRunning(id) {
		return fmt.Errorf("спочатку зупини VM")
	}
	ok, err := a.store.Delete(id)
	if err != nil {
		return err
	}
	if !ok {
		return fmt.Errorf("VM не знайдено")
	}
	return nil
}

func (a *App) StartVM(id string) error {
	vm, ok := a.store.Get(id)
	if !ok {
		return fmt.Errorf("VM не знайдено")
	}
	return a.engine.Start(vm)
}

func (a *App) StopVM(id string, force bool) error {
	if _, ok := a.store.Get(id); !ok {
		return fmt.Errorf("VM не знайдено")
	}
	if force {
		return a.engine.ForceStop(id)
	}
	return a.engine.GracefulStop(id)
}

func (a *App) SendInput(id, text string) error {
	return a.engine.SendInput(id, text)
}

func (a *App) GetLogs(id string) []string {
	return a.engine.LogLines(id)
}

func (a *App) ClearLogs(id string) {
	a.engine.ClearLogs(id)
}

var validSnapTagRe = regexp.MustCompile(`^[\p{L}\p{N}._-]+$`)

func isBrokenTag(tag string) bool {
	if strings.Contains(tag, "?") {
		return true
	}
	for _, r := range tag {
		if r > 127 {
			return true
		}
	}
	return false
}

func (a *App) ListSnapshots(id string) ([]Snapshot, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return nil, fmt.Errorf("VM не знайдено")
	}
	snaps, err := a.engine.ListSnapshots(vm.DiskPath)
	if err != nil {
		return nil, err
	}
	if snaps == nil {
		snaps = []Snapshot{}
	}
	return snaps, nil
}

func (a *App) CreateSnapshot(id, tag string) (string, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return "", fmt.Errorf("VM не знайдено")
	}
	if a.engine.IsRunning(id) {
		return "", fmt.Errorf("спочатку зупини VM")
	}
	tag = strings.TrimSpace(tag)
	if !validSnapTagRe.MatchString(tag) {
		return "", fmt.Errorf("назва снапшоту: літери (включно з кирилицею), цифри, крапка, дефіс, підкреслення — без пробілів")
	}
	return a.engine.CreateSnapshot(vm.DiskPath, tag)
}

func (a *App) RestoreSnapshot(id, tag string, snapID int) (string, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return "", fmt.Errorf("VM не знайдено")
	}
	if a.engine.IsRunning(id) {
		return "", fmt.Errorf("спочатку зупини VM")
	}
	target := strings.TrimSpace(tag)
	if snapID > 0 && (target == "" || isBrokenTag(target)) {
		target = fmt.Sprintf("%d", snapID)
	}
	out, err := a.engine.RestoreSnapshot(vm.DiskPath, target)
	if err != nil && snapID > 0 && target != fmt.Sprintf("%d", snapID) {
		if out2, err2 := a.engine.RestoreSnapshot(vm.DiskPath, fmt.Sprintf("%d", snapID)); err2 == nil {
			return out2, nil
		}
	}
	return out, err
}

func (a *App) DeleteSnapshot(id, tag string, snapID int) (string, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return "", fmt.Errorf("VM не знайдено")
	}
	if a.engine.IsRunning(id) {
		return "", fmt.Errorf("спочатку зупини VM")
	}
	target := strings.TrimSpace(tag)
	if snapID > 0 && (target == "" || isBrokenTag(target)) {
		target = fmt.Sprintf("%d", snapID)
	}
	out, err := a.engine.DeleteSnapshot(vm.DiskPath, target)
	if err != nil && snapID > 0 && target != fmt.Sprintf("%d", snapID) {
		if out2, err2 := a.engine.DeleteSnapshot(vm.DiskPath, fmt.Sprintf("%d", snapID)); err2 == nil {
			return out2, nil
		}
	}
	return out, err
}

type DiskDetailsDTO struct {
	Path             string `json:"path"`
	Format           string `json:"format"`
	VirtualSizeHuman string `json:"virtual_size_human"`
	ActualSizeHuman  string `json:"actual_size_human"`
	ClusterSize      int64  `json:"cluster_size"`
	BackingFile      string `json:"backing_file"`
	Raw              string `json:"raw"`
}

func (a *App) DiskDetails(id string) (DiskDetailsDTO, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return DiskDetailsDTO{}, fmt.Errorf("VM не знайдено")
	}
	d, err := a.engine.DiskDetails(vm.DiskPath)
	if err != nil {
		return DiskDetailsDTO{}, err
	}
	return DiskDetailsDTO{
		Path:             d.Path,
		Format:           d.Format,
		VirtualSizeHuman: formatBytes(d.VirtualSize),
		ActualSizeHuman:  formatBytes(d.ActualSize),
		ClusterSize:      d.ClusterSize,
		BackingFile:      d.BackingFile,
		Raw:              d.Raw,
	}, nil
}

func (a *App) ResizeDisk(id string, addGB int) (string, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return "", fmt.Errorf("VM не знайдено")
	}
	if a.engine.IsRunning(id) {
		return "", fmt.Errorf("спочатку зупини VM")
	}
	if addGB < 1 {
		return "", fmt.Errorf("GB >= 1")
	}
	return a.engine.ResizeDisk(vm.DiskPath, fmt.Sprintf("+%dG", addGB))
}

func (a *App) ShrinkDisk(id string, subGB int) (string, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return "", fmt.Errorf("VM не знайдено")
	}
	if a.engine.IsRunning(id) {
		return "", fmt.Errorf("спочатку зупини VM")
	}
	if subGB < 1 {
		return "", fmt.Errorf("GB >= 1")
	}
	return a.engine.ShrinkDisk(vm.DiskPath, subGB)
}

func (a *App) CheckDisk(id string) (string, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return "", fmt.Errorf("VM не знайдено")
	}
	if a.engine.IsRunning(id) {
		return "", fmt.Errorf("спочатку зупини VM")
	}
	return a.engine.CheckDisk(vm.DiskPath)
}

func (a *App) CompactDisk(id string) (string, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return "", fmt.Errorf("VM не знайдено")
	}
	if a.engine.IsRunning(id) {
		return "", fmt.Errorf("спочатку зупини VM")
	}
	return a.engine.CompactDisk(vm.DiskPath)
}

func (a *App) BackupDisk(id string) (string, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return "", fmt.Errorf("VM не знайдено")
	}
	if a.engine.IsRunning(id) {
		return "", fmt.Errorf("спочатку зупини VM")
	}
	return a.engine.BackupDisk(vm.DiskPath)
}

func (a *App) ConvertDisk(id, format string) (string, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return "", fmt.Errorf("VM не знайдено")
	}
	if a.engine.IsRunning(id) {
		return "", fmt.Errorf("спочатку зупини VM")
	}
	return a.engine.ConvertDisk(vm.DiskPath, format)
}

func (a *App) ChangeVMDisk(id string) (VMDTO, error) {
	vm, ok := a.store.Get(id)
	if !ok {
		return VMDTO{}, fmt.Errorf("VM не знайдено")
	}
	if a.engine.IsRunning(id) {
		return VMDTO{}, fmt.Errorf("спочатку зупини VM")
	}
	p, err := a.PickDiskFile()
	if err != nil {
		return VMDTO{}, err
	}
	if strings.TrimSpace(p) == "" {
		return a.toDTO(vm), nil
	}
	vm.DiskPath = p
	vm.DiskFormat = a.engine.DetectDiskFormat(p)
	saved, err := a.store.Save(vm)
	if err != nil {
		return VMDTO{}, err
	}
	return a.toDTO(saved), nil
}

func (a *App) RevealInExplorer(path string) error {
	path = strings.TrimSpace(path)
	if path == "" {
		return fmt.Errorf("шлях порожній")
	}
	return revealInExplorer(path)
}

func (a *App) CreateDisk(path, size string) (string, error) {
	path = strings.TrimSpace(path)
	if path != "" && !filepath.IsAbs(path) {
		path = filepath.Join(configDir(), path)
	}
	out, err := a.engine.CreateDisk(path, size)
	if err != nil {
		return "", fmt.Errorf("%s", out)
	}
	return path, nil
}

// safeDefaultDir returns a real directory path suitable for Wails dialogs.
// Wails uses os.Lstat, so Windows junctions/symlinks (e.g. OneDrive Desktop)
// are rejected as "not a directory" unless resolved first.
func safeDefaultDir(dir string) string {
	dir = strings.TrimSpace(dir)
	// Wails checks directories with os.Lstat, which rejects Windows junctions
	// (e.g. OneDrive Desktop). Resolve reparse points via Readlink and verify
	// the final path with Lstat, because EvalSymlinks does not resolve junctions.
	for i := 0; i < 8 && dir != ""; i++ {
		st, err := os.Lstat(dir)
		if err == nil && st.IsDir() {
			return dir
		}
		target, rerr := os.Readlink(dir)
		if rerr != nil {
			break
		}
		if !filepath.IsAbs(target) {
			target = filepath.Join(filepath.Dir(dir), target)
		}
		dir = strings.TrimSpace(target)
	}
	if home, err := os.UserHomeDir(); err == nil {
		if st, err := os.Lstat(home); err == nil && st.IsDir() {
			return home
		}
	}
	return ""
}

func (a *App) PickDiskFile() (string, error) {
	return runtime.OpenFileDialog(a.ctx, runtime.OpenDialogOptions{
		Title:            "Select disk",
		DefaultDirectory: safeDefaultDir(configDir()),
		Filters: []runtime.FileFilter{
			{DisplayName: "Disk images", Pattern: "*.qcow2;*.img;*.raw;*.vmdk"},
			{DisplayName: "All files", Pattern: "*.*"},
		},
	})
}

func (a *App) PickISOFile() (string, error) {
	return runtime.OpenFileDialog(a.ctx, runtime.OpenDialogOptions{
		Title:            "Select ISO image",
		DefaultDirectory: safeDefaultDir(configDir()),
		Filters: []runtime.FileFilter{
			{DisplayName: "ISO images", Pattern: "*.iso;*.img"},
			{DisplayName: "All files", Pattern: "*.*"},
		},
	})
}

func (a *App) PickDirectory() (string, error) {
	return runtime.OpenDirectoryDialog(a.ctx, runtime.OpenDialogOptions{
		Title:            "Select folder",
		DefaultDirectory: safeDefaultDir(configDir()),
	})
}

func (a *App) CopyText(text string) error {
	return runtime.ClipboardSetText(a.ctx, text)
}
