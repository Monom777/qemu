<p align="center">
  <img src="build/appicon.png" alt="QEMU Manager icon" width="128" height="128">
</p>

<h1 align="center">QEMU Manager</h1>

<p align="center">
  A native, dark-first desktop app for managing QEMU virtual machines on Windows —<br>
  built with <strong>Go + Wails v2 (WebView2)</strong>, no browser tab and no Node.js runtime.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Go-1.24%2B-00ADD8?logo=go&logoColor=white" alt="Go 1.24+">
  <img src="https://img.shields.io/badge/Wails-v2-DF0000?logo=wails&logoColor=white" alt="Wails v2">
  <img src="https://img.shields.io/badge/platform-Windows%2010%2F11-0078D6?logo=windows&logoColor=white" alt="Windows 10/11">
  <img src="https://img.shields.io/badge/languages-7-35D07F" alt="7 languages">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue" alt="MIT License"></a>
  <a href=".github/workflows/build.yml"><img src="https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white" alt="CI"></a>
</p>

---

## ✨ Why QEMU Manager

QEMU is powerful, but editing command lines for every VM gets old fast.
QEMU Manager keeps your profiles, disks, snaps and console in one lightweight
native window — and still shows the exact `qemu-system-x86_64` command it runs.

- 🖥️ **Native Windows UI** — Wails v2 + WebView2, single `.exe`, no local HTTP server.
- ⚡ **VM lifecycle** — Start, ACPI shutdown via QMP, Force Kill, pause, resume, reset.
- 💽 **Disk manager** — inspect, check, compact, backup, resize, shrink and convert
  `qcow2 / raw / vmdk / vdi / vhdx`, with automatic format detection via `qemu-img`.
- 📸 **Snapshots** — create, restore and delete qcow2 snapshots, including Cyrillic tags.
- ⬇️ **One-click QEMU setup** — download and run the official QEMU installer from Settings
  (with a progress bar), then auto-discover `qemu-system-x86_64` and `qemu-img`.
- 🌍 **7 languages** — English, Deutsch, Español, Français, Polski, Русский, Українська.
- 🛡️ **Data-safe by default** — atomic config writes, corrupt `vms.json` backup and
  read-error protection so a transient lock can never wipe your VM list.
- 🤫 **No console flashes** — helper tools and QEMU run hidden (`CREATE_NO_WINDOW`).

## 📋 Requirements

| Component | Requirement |
|---|---|
| OS | Windows 10 / 11 x64 (primary target; Linux/macOS code paths exist) |
| Runtime | Microsoft Edge WebView2 (preinstalled on Windows 11) |
| QEMU | Installed on `PATH`, in `C:\Program Files\qemu`, or install from **Settings → QEMU** |
| Build | Go 1.24+ and [Wails v2 CLI](https://wails.io/docs/gettingstarted/installation) |

## 🚀 Getting started

### Use a release

1. Download the latest `qemu-manager.exe` from the **Releases** page.
2. Put it anywhere you want — `vms.json` and `settings.json` are created next to it.
3. Launch the app. If QEMU is missing, use the banner or **Settings → QEMU → Download QEMU**.

> The QEMU installer requests administrator rights (UAC) and downloads ~190 MB from
> `qemu.weilnetz.de`.

### Build from source

```powershell
git clone <repository-url> qemu-manager
cd qemu-manager
go install github.com/wailsapp/wails/v2/cmd/wails@latest
wails build
```

The binary is written to:

```text
build\bin\qemu-manager.exe
```

Without the Wails CLI (no custom embedded icon or version metadata):

```powershell
go test ./...
go build -tags desktop,production -ldflags="-H windowsgui" -o qemu-manager.exe .
```

## 🎮 Usage

1. Click **+ New VM**, pick CPU cores, RAM and a disk path (or create one with **+ Disk**).
2. Optionally attach an ISO, enable **WHPX** hardware acceleration and set boot order.
3. Press **Start**. Use **Console** to see live logs or send stdin to `-nographic` VMs.
4. Open **Snapshots** or **Disk** from the action bar for backup, resize, compact and convert.
5. Everything is saved automatically in `vms.json` / `settings.json`.

### Configuration files

| File | Location | Notes |
|---|---|---|
| `vms.json` | Next to `qemu-manager.exe` (or CWD with `go run`) | VM profiles; written atomically via `.tmp` + rename |
| `settings.json` | Same directory | Theme, language, console visibility, RAM unit, auto-scroll |

If `vms.json` is corrupt, it is renamed to `vms.json.corrupt-<timestamp>` and the app
starts with an empty list instead of overwriting your data.

## 🗂️ Project structure

```text
.
├── app.go              # Bound Wails methods, VM DTOs, dialogs, store integration
├── config.go           # VM/Settings structs, atomic JSON persistence
├── qemu.go             # Engine: process lifecycle, logs, QMP, snapshots, disks
├── qemu_install.go     # QEMU listing, download, silent installer
├── exec_windows.go     # Hidden console helpers, Explorer reveal
├── exec_other.go       # Non-Windows stubs
├── main.go             # Wails app bootstrap and embedded frontend
├── frontend/           # Vanilla HTML/CSS/JS UI (no build step)
├── build/
│   ├── appicon.png     # 512px app icon
│   └── windows/icon.ico
├── qemu_test.go        # Unit tests for args, versions, tags, escaping
└── .github/workflows/  # GitHub Actions: vet, test, Wails build artifact
```

## 🌍 Localization

The UI ships with complete translation dictionaries for:

`English` · `Deutsch` · `Español` · `Français` · `Polski` · `Русский` · `Українська`

All UI strings live in `I18N` inside `frontend/app.js`. When adding a string,
add it to every language dictionary.

## 🧪 Development checks

```powershell
gofmt -w app.go config.go qemu.go qemu_install.go exec_windows.go exec_other.go qemu_test.go
go vet ./...
go test ./...
node --check frontend\app.js
wails build
```

## ⚠️ Known limitations

- Disk **shrink** only works safely after you shrink the partition/filesystem inside
  the guest OS first; snapshots block shrink/compact.
- Conversions create a new `*-converted.<format>` file next to the original and do not
  automatically re-point the VM profile yet.
- The built-in QEMU installer is Windows-specific and requires UAC confirmation.
- Windows caches Explorer icons; after replacing the `.exe` you may need to refresh
  or restart Explorer.

## 🤝 Contributing

Issues and PRs are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and
checklist, and [SECURITY.md](SECURITY.md) for responsible disclosure.

## 📄 License

[MIT](LICENSE) © 2026 QEMU Manager contributors

---

<details>
<summary><strong>Українською</strong></summary>

**QEMU Manager** — нативна Windows-апка на Go + Wails v2 для керування
віртуальними машинами QEMU без браузера й Node.js. Профілі VM, диск-менеджер
(`qcow2/raw/vmdk/vdi/vhdx`), снапшоти, консоль, встановлення QEMU однією кнопкою
та 7 мов інтерфейсу. Збірка: `wails build` → `build\bin\qemu-manager.exe`.
Ліцензія MIT.

</details>
