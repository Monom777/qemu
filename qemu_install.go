package main

import (
	"fmt"
	"io"
	"net/http"
	"os"
	"path/filepath"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/wailsapp/wails/v2/pkg/runtime"
)

const qemuW64Listing = "https://qemu.weilnetz.de/w64/"

var qemuInstallerRe = regexp.MustCompile(`href="(qemu-w64-setup-([0-9][0-9.]*)\.exe)"`)

func compareVersions(a, b string) int {
	pa := strings.Split(a, ".")
	pb := strings.Split(b, ".")
	n := len(pa)
	if len(pb) > n {
		n = len(pb)
	}
	for i := 0; i < n; i++ {
		va, vb := 0, 0
		if i < len(pa) {
			va, _ = strconv.Atoi(pa[i])
		}
		if i < len(pb) {
			vb, _ = strconv.Atoi(pb[i])
		}
		if va < vb {
			return -1
		}
		if va > vb {
			return 1
		}
	}
	return 0
}

func (a *App) emitQEMUDownload(stage string, percent int, downloaded, total int64, message string) {
	if a.ctx == nil {
		return
	}
	runtime.EventsEmit(a.ctx, "qemu:download", map[string]any{
		"stage":      stage,
		"percent":    percent,
		"downloaded": downloaded,
		"total":      total,
		"message":    message,
	})
}

func latestQEMUInstallerURL() (string, error) {
	client := &http.Client{Timeout: 20 * time.Second}
	req, err := http.NewRequest("GET", qemuW64Listing, nil)
	if err != nil {
		return "", err
	}
	req.Header.Set("User-Agent", "QEMU-Manager/1.0")
	resp, err := client.Do(req)
	if err != nil {
		return "", fmt.Errorf("не вдалося отримати список QEMU: %w", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != 200 {
		return "", fmt.Errorf("сервер QEMU відповів HTTP %d", resp.StatusCode)
	}
	body, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
	if err != nil {
		return "", err
	}
	matches := qemuInstallerRe.FindAllStringSubmatch(string(body), -1)
	if len(matches) == 0 {
		return "", fmt.Errorf("на сайті QEMU не знайдено інсталятор")
	}
	latestFile, latestVer := "", ""
	for _, m := range matches {
		if compareVersions(m[2], latestVer) > 0 {
			latestFile, latestVer = m[1], m[2]
		}
	}
	if latestFile == "" {
		return "", fmt.Errorf("на сайті QEMU не знайдено інсталятор")
	}
	return qemuW64Listing + latestFile, nil
}

func (a *App) RefreshQEMU() HealthDTO {
	a.engine.RefreshTools()
	return a.Health()
}

// InstallQEMU downloads the latest official Windows QEMU installer, runs it
// silently (UAC prompt will appear) and refreshes the discovered tool paths.
func (a *App) InstallQEMU() (string, error) {
	if !a.installMu.TryLock() {
		return "", fmt.Errorf("завантаження QEMU вже виконується")
	}
	defer a.installMu.Unlock()

	a.emitQEMUDownload("listing", 0, 0, 0, "Пошук останньої версії QEMU...")
	url, err := latestQEMUInstallerURL()
	if err != nil {
		a.emitQEMUDownload("error", 0, 0, 0, err.Error())
		return "", err
	}
	fileName := filepath.Base(url)
	dst := filepath.Join(os.TempDir(), fileName)
	_ = os.Remove(dst)

	a.emitQEMUDownload("download", 0, 0, 0, "Завантаження "+fileName+"...")
	client := &http.Client{Timeout: 30 * time.Minute}
	req, err := http.NewRequest("GET", url, nil)
	if err != nil {
		a.emitQEMUDownload("error", 0, 0, 0, err.Error())
		return "", err
	}
	req.Header.Set("User-Agent", "QEMU-Manager/1.0")
	resp, err := client.Do(req)
	if err != nil {
		a.emitQEMUDownload("error", 0, 0, 0, err.Error())
		return "", fmt.Errorf("помилка завантаження: %w", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != 200 {
		a.emitQEMUDownload("error", 0, 0, 0, fmt.Sprintf("HTTP %d", resp.StatusCode))
		return "", fmt.Errorf("HTTP %d при завантаженні QEMU", resp.StatusCode)
	}
	f, err := os.Create(dst)
	if err != nil {
		a.emitQEMUDownload("error", 0, 0, 0, err.Error())
		return "", err
	}
	total := resp.ContentLength
	var downloaded int64
	lastEmit := time.Now()
	buf := make([]byte, 64*1024)
	for {
		n, rerr := resp.Body.Read(buf)
		if n > 0 {
			if _, werr := f.Write(buf[:n]); werr != nil {
				f.Close()
				_ = os.Remove(dst)
				a.emitQEMUDownload("error", 0, downloaded, total, werr.Error())
				return "", werr
			}
			downloaded += int64(n)
			if time.Since(lastEmit) > 200*time.Millisecond {
				pct := 0
				if total > 0 {
					pct = int(downloaded * 100 / total)
				}
				a.emitQEMUDownload("download", pct, downloaded, total,
					fmt.Sprintf("Завантаження... %s / %s", formatBytes(downloaded), formatBytes(total)))
				lastEmit = time.Now()
			}
		}
		if rerr == io.EOF {
			break
		}
		if rerr != nil {
			f.Close()
			_ = os.Remove(dst)
			a.emitQEMUDownload("error", 0, downloaded, total, rerr.Error())
			return "", rerr
		}
	}
	if cerr := f.Close(); cerr != nil {
		_ = os.Remove(dst)
		a.emitQEMUDownload("error", 0, downloaded, total, cerr.Error())
		return "", cerr
	}
	a.emitQEMUDownload("download", 100, downloaded, total, "Завантажено: "+formatBytes(downloaded))

	a.emitQEMUDownload("install", 100, downloaded, total, "Запуск інсталятора QEMU (підтверди UAC)...")
	escaped := strings.ReplaceAll(dst, "'", "''")
	ps := fmt.Sprintf("Start-Process -FilePath '%s' -ArgumentList '/S' -Verb RunAs -Wait", escaped)
	cmd := hiddenCommand("powershell", "-NoProfile", "-ExecutionPolicy", "Bypass", "-Command", ps)
	if out, err := cmd.CombinedOutput(); err != nil {
		msg := decodeQemuText(out)
		if msg == "" {
			msg = err.Error()
		}
		a.emitQEMUDownload("error", 100, downloaded, total, msg)
		return "", fmt.Errorf("інсталятор не завершився: %s", msg)
	}
	a.engine.RefreshTools()
	_ = os.Remove(dst)
	if a.engine.QemuPath == "" || a.engine.ImgPath == "" {
		msg := "інсталятор завершився, але QEMU не знайдено у стандартних шляхах — перевір встановлення вручну"
		a.emitQEMUDownload("error", 100, downloaded, total, msg)
		return "", fmt.Errorf("%s", msg)
	}
	msg := "QEMU встановлено: " + a.engine.QemuPath
	a.emitQEMUDownload("done", 100, downloaded, total, msg)
	return msg, nil
}
