# Changelog

All notable changes to QEMU Manager are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [1.0.0] - 2026-12-18

### Added

- Native Windows desktop UI built with Go + Wails v2 (WebView2, no browser).
- VM profiles stored in `vms.json` with atomic writes and corrupt-file backup.
- Start / ACPI shutdown via QMP / Force Kill / pause / resume / reset.
- Disk manager: format detection, check, compact, backup, resize, shrink,
  convert between `raw`, `qcow2`, `vmdk`, `vdi`, `vhdx`.
- qcow2 snapshots with Cyrillic tag support.
- Built-in QEMU downloader and silent installer for Windows.
- 7 UI languages: English, Deutsch, Español, Français, Polski, Русский, Українська.
- Dark/light theme, in-app console, live logs and launch command preview.

### Fixed

- Prevented `vms.json` overwrite when loading fails.
- Fixed log subscription channel race and `os/exec` pipe drain ordering.
- Prevented double-start race for the same VM.
- Drained long log lines so QEMU cannot block on a full pipe.
- Semantic QEMU installer version comparison (`10.x` > `9.x`).
- Escaped commas in QEMU option values and preserved quoted extra args.
- Reliable Explorer reveal for paths with spaces and junctioned folders.
- Added download timeout for the QEMU installer.
- Invalidated disk format cache when the image changes.
- Selected platform default acceleration (WHPX / KVM / HVF) and added QMP error checks.
