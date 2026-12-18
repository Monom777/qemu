# Security Policy

## Supported versions

Only the latest release of QEMU Manager is supported with security fixes.

## Reporting a vulnerability

Please do **not** open a public issue for security-sensitive reports.
Use GitHub's private vulnerability reporting on this repository, or contact the
maintainer directly if private reporting is unavailable.

Include:

- affected version / commit;
- steps to reproduce;
- impact and any proof-of-concept details;
- suggested fix, if you have one.

## Scope notes

QEMU Manager launches local VM profiles and invokes `qemu-system-x86_64`,
`qemu-img` and the installed QEMU installer. It does not expose a network
service of its own. `vms.json` and `settings.json` are stored next to the
executable (or in the working directory during development) and contain local
filesystem paths — review them before sharing logs or configs.
