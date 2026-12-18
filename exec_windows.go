//go:build windows

package main

import (
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"syscall"
)

const createNoWindow = 0x08000000

// configureHidden suppresses any console window for console-subsystem tools.
func configureHidden(cmd *exec.Cmd) {
	cmd.SysProcAttr = &syscall.SysProcAttr{
		HideWindow:    true,
		CreationFlags: createNoWindow,
	}
}

// configureNoConsole suppresses the console window but leaves GUI windows
// (such as QEMU's SDL display) visible.
func configureNoConsole(cmd *exec.Cmd) {
	cmd.SysProcAttr = &syscall.SysProcAttr{
		CreationFlags: createNoWindow,
	}
}

func hiddenCommand(name string, args ...string) *exec.Cmd {
	cmd := exec.Command(name, args...)
	configureHidden(cmd)
	return cmd
}

func noConsoleCommand(name string, args ...string) *exec.Cmd {
	cmd := exec.Command(name, args...)
	configureNoConsole(cmd)
	return cmd
}

// revealInExplorer selects a file in Explorer using an explicit command line,
// so paths with spaces are parsed by Explorer itself rather than Go's quoting.
func revealInExplorer(path string) error {
	clean := filepath.Clean(path)
	if _, err := os.Stat(clean); err == nil {
		cmd := exec.Command("explorer.exe")
		escaped := strings.ReplaceAll(clean, `"`, `\"`)
		cmd.SysProcAttr = &syscall.SysProcAttr{CmdLine: `explorer.exe /select,"` + escaped + `"`}
		return cmd.Start()
	}
	cmd := exec.Command("explorer.exe", filepath.Dir(clean))
	return cmd.Start()
}
