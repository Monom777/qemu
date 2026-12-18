//go:build !windows

package main

import (
	"os/exec"
	"path/filepath"
	"runtime"
)

func configureHidden(cmd *exec.Cmd)    {}
func configureNoConsole(cmd *exec.Cmd) {}

func hiddenCommand(name string, args ...string) *exec.Cmd {
	return exec.Command(name, args...)
}

func noConsoleCommand(name string, args ...string) *exec.Cmd {
	return exec.Command(name, args...)
}

func revealInExplorer(path string) error {
	if runtime.GOOS == "darwin" {
		return exec.Command("open", "-R", path).Start()
	}
	return exec.Command("xdg-open", filepath.Dir(path)).Start()
}
