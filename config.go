package main

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"
)

// VM is a single virtual machine profile stored in vms.json.
type VM struct {
	ID         string `json:"id"`
	Name       string `json:"name"`
	CPU        int    `json:"cpu"`
	RAM_MB     int    `json:"ram_mb"`
	DiskPath   string `json:"disk_path"`
	ISOPath    string `json:"iso_path"`
	Accel      string `json:"accel"`
	Headless   bool   `json:"headless,omitempty"`
	Network    string `json:"network"`
	Display    string `json:"display,omitempty"`
	BootOrder  string `json:"boot_order,omitempty"`
	DiskFormat string `json:"disk_format,omitempty"`
	ExtraArgs  string `json:"extra_args"`
}

// Settings holds persistent UI preferences stored in settings.json.
type Settings struct {
	Theme       string `json:"theme"`        // "dark" | "light"
	Lang        string `json:"lang"`         // "uk" | "en" | "ru"
	ConsoleOpen bool   `json:"console_open"` // default false (hidden)
	RAMUnit     string `json:"ram_unit"`     // "GB" | "MB"
	AutoScroll  bool   `json:"auto_scroll"`
}

func defaultSettings() Settings {
	return Settings{
		Theme:       "dark",
		Lang:        "uk",
		ConsoleOpen: false,
		RAMUnit:     "GB",
		AutoScroll:  true,
	}
}

func isTempBuildDir(dir string) bool {
	low := strings.ToLower(dir)
	tmp := strings.ToLower(os.TempDir())
	if strings.Contains(low, "go-build") {
		return true
	}
	if tmp != "" && strings.HasPrefix(low, tmp) {
		return true
	}
	return false
}

// configDir returns the directory where vms.json and settings.json live.
func configDir() string {
	exe, err := os.Executable()
	if err == nil {
		dir := filepath.Dir(exe)
		if !isTempBuildDir(dir) {
			return dir
		}
	}
	if cwd, err := os.Getwd(); err == nil && cwd != "" {
		return cwd
	}
	if cfg, err := os.UserConfigDir(); err == nil && cfg != "" {
		dir := filepath.Join(cfg, "qemu-manager")
		_ = os.MkdirAll(dir, 0o755)
		return dir
	}
	return "."
}

func configPath() string {
	return filepath.Join(configDir(), "vms.json")
}

func settingsPath() string {
	return filepath.Join(configDir(), "settings.json")
}

func newVMID() string {
	return fmt.Sprintf("vm-%x", time.Now().UnixNano())
}

func defaultVMs() []VM {
	return []VM{}
}

func atomicWriteFile(path string, data []byte) error {
	if err := os.MkdirAll(filepath.Dir(path), 0o755); err != nil {
		return err
	}
	tmp := path + ".tmp"
	if err := os.WriteFile(tmp, data, 0o644); err != nil {
		return err
	}
	if err := os.Rename(tmp, path); err != nil {
		_ = os.Remove(tmp)
		return err
	}
	return nil
}

func LoadVMs(path string) ([]VM, error) {
	data, err := os.ReadFile(path)
	if os.IsNotExist(err) {
		vms := defaultVMs()
		if err := SaveVMs(path, vms); err != nil {
			return vms, err
		}
		return vms, nil
	}
	if err != nil {
		return nil, err
	}
	var vms []VM
	if err := json.Unmarshal(data, &vms); err != nil {
		backup := fmt.Sprintf("%s.corrupt-%s", path, time.Now().Format("20060102-150405"))
		if rerr := os.Rename(path, backup); rerr != nil {
			return nil, fmt.Errorf("vms.json пошкоджено (%v), але не вдалося зробити бекап: %w", err, rerr)
		}
		// The corrupt file is safely preserved; start with an empty list.
		vms = defaultVMs()
		if serr := SaveVMs(path, vms); serr != nil {
			return nil, serr
		}
		return vms, nil
	}
	if vms == nil {
		vms = defaultVMs()
	}
	return vms, nil
}

func SaveVMs(path string, vms []VM) error {
	data, err := json.MarshalIndent(vms, "", "  ")
	if err != nil {
		return err
	}
	data = append(data, '\n')
	return atomicWriteFile(path, data)
}

func LoadSettings(path string) Settings {
	def := defaultSettings()
	data, err := os.ReadFile(path)
	if err != nil {
		return def
	}
	var s Settings
	if err := json.Unmarshal(data, &s); err != nil {
		return def
	}
	if s.Theme != "light" && s.Theme != "dark" {
		s.Theme = def.Theme
	}
	if !IsSupportedLang(s.Lang) {
		s.Lang = def.Lang
	}
	if s.RAMUnit != "GB" && s.RAMUnit != "MB" {
		s.RAMUnit = def.RAMUnit
	}
	return s
}

func IsSupportedLang(lang string) bool {
	switch lang {
	case "uk", "en", "ru", "pl", "de", "es", "fr":
		return true
	}
	return false
}

func SaveSettings(path string, s Settings) error {
	data, err := json.MarshalIndent(s, "", "  ")
	if err != nil {
		return err
	}
	data = append(data, '\n')
	return atomicWriteFile(path, data)
}

func DiskFileInfo(path string) (bool, int64) {
	path = strings.TrimSpace(path)
	if path == "" {
		return false, 0
	}
	st, err := os.Stat(path)
	if err != nil || st.IsDir() {
		return false, 0
	}
	return true, st.Size()
}

func formatBytes(b int64) string {
	const unit = 1024
	if b < unit {
		return fmt.Sprintf("%d B", b)
	}
	div, exp := int64(unit), 0
	for n := b / unit; n >= unit; n /= unit {
		div *= unit
		exp++
	}
	return fmt.Sprintf("%.1f %ciB", float64(b)/float64(div), "KMGTPE"[exp])
}
