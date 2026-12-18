package main

import (
	"strings"
	"testing"
)

func TestSplitArgs(t *testing.T) {
	args := splitArgs(`-vga virtio -name "My VM" -device usb-tablet`)
	want := []string{"-vga", "virtio", "-name", "My VM", "-device", "usb-tablet"}
	if len(args) != len(want) {
		t.Fatalf("got %v, want %v", args, want)
	}
	for i := range want {
		if args[i] != want[i] {
			t.Fatalf("arg %d: got %q, want %q", i, args[i], want[i])
		}
	}
}

func TestBuildArgsDiskFormat(t *testing.T) {
	vm := VM{Name: "test", CPU: 2, RAM_MB: 1024, DiskPath: `D:\vm\disk.raw`, DiskFormat: "raw"}
	args := BuildArgs(vm, 0)
	joined := strings.Join(args, " ")
	if !strings.Contains(joined, `format=raw`) {
		t.Fatalf("expected format=raw in args: %s", joined)
	}
	vm.DiskFormat = ""
	args = BuildArgs(vm, 0)
	if !strings.Contains(strings.Join(args, " "), "format=qcow2") {
		t.Fatalf("expected qcow2 fallback: %v", args)
	}
}

func TestNetdevID(t *testing.T) {
	if got := netdevID("user,hostfwd=tcp:127.0.0.1:2222-:22,id=custom0"); got != "custom0" {
		t.Fatalf("netdevID = %q", got)
	}
	if got := netdevID("user"); got != "" {
		t.Fatalf("netdevID = %q", got)
	}
	args := BuildArgs(VM{Name: "n", CPU: 1, RAM_MB: 512, Network: "user,id=custom0"}, 0)
	joined := strings.Join(args, " ")
	if !strings.Contains(joined, "virtio-net-pci,netdev=custom0") {
		t.Fatalf("device should reference custom0: %s", joined)
	}
}

func TestCompareVersions(t *testing.T) {
	if compareVersions("10.0.0", "9.2.0") <= 0 {
		t.Fatal("10.0.0 must be newer than 9.2.0")
	}
	if compareVersions("9.2.0", "9.2.1") >= 0 {
		t.Fatal("9.2.0 must be older than 9.2.1")
	}
	if compareVersions("9.2", "9.2.0") != 0 {
		t.Fatal("9.2 and 9.2.0 should be equal")
	}
}

func TestBuildArgsEscapesCommas(t *testing.T) {
	vm := VM{Name: "My, VM", CPU: 1, RAM_MB: 512, DiskPath: `D:\VMs\a,b.qcow2`, DiskFormat: "qcow2"}
	args := BuildArgs(vm, 0)
	joined := strings.Join(args, " ")
	if !strings.Contains(joined, `-name My,, VM`) {
		t.Fatalf("comma in name not escaped: %s", joined)
	}
	if !strings.Contains(joined, `file=D:\VMs\a,,b.qcow2,format=qcow2`) {
		t.Fatalf("comma in disk path not escaped: %s", joined)
	}
}

func TestSplitArgsEscapedQuote(t *testing.T) {
	args := splitArgs(`-name "My \"VM\"" -vga virtio`)
	want := []string{"-name", `My "VM"`, "-vga", "virtio"}
	if len(args) != len(want) {
		t.Fatalf("got %v, want %v", args, want)
	}
	for i := range want {
		if args[i] != want[i] {
			t.Fatalf("arg %d: got %q, want %q", i, args[i], want[i])
		}
	}
}

func TestDefaultAccelNonEmpty(t *testing.T) {
	if defaultAccel() == "" {
		t.Fatal("defaultAccel() must not be empty")
	}
}

func TestSnapshotTagAcceptsCyrillic(t *testing.T) {
	for _, tag := range []string{"clean-base", "снапшот_1", "привет-мир", "версія.2"} {
		if !validSnapTagRe.MatchString(tag) {
			t.Fatalf("tag %q should be valid", tag)
		}
	}
	for _, tag := range []string{"", "with space", "bad/slash"} {
		if validSnapTagRe.MatchString(tag) {
			t.Fatalf("tag %q should be rejected", tag)
		}
	}
}
