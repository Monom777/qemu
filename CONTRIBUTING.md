# Contributing

Thanks for considering a contribution! Bug reports, translations, icons and
small focused PRs are all welcome.

## Development setup

Requirements:

- Windows 10/11 x64 (primary target)
- Go 1.24+
- Wails v2 CLI: `go install github.com/wailsapp/wails/v2/cmd/wails@latest`
- WebView2 runtime (preinstalled on Windows 11)
- QEMU installed, or use the built-in installer in Settings

Run checks before opening a PR:

```powershell
gofmt -w app.go config.go qemu.go qemu_install.go exec_windows.go exec_other.go qemu_test.go
go vet ./...
go test ./...
node --check frontend\app.js
wails build
```

## Pull requests

- Keep changes focused and describe **what** and **why**.
- Add or update tests for backend logic when possible.
- Do not commit `vms.json`, `settings.json`, `*.exe`, `build/bin/` or secrets.
- If you add a new UI string, add it to all 7 languages in `frontend/app.js`
  (`en, de, es, fr, pl, ru, uk`).
- Keep `build/appicon.png` and `build/windows/icon.ico` in sync.

## Reporting bugs

Use the issue template and include:

- Windows version and QEMU version (`qemu-system-x86_64 --version`);
- steps to reproduce;
- what you expected vs. what happened;
- relevant log lines from the in-app Console;
- screenshots if the problem is visual.

Please redact personal paths or tokens before posting logs.
