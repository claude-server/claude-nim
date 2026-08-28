// Copyright (c) 2026 Rithika Liyanage (https://github.com/k-rithik04)
// Licensed under the MIT License - see LICENSE for details
import { getClaudeLaunchSpec } from "../src/cli/claude-launch";

describe("getClaudeLaunchSpec", () => {
  it("uses ComSpec on Windows instead of spawning the command shim directly", () => {
    expect(getClaudeLaunchSpec("win32", "C:\\test\\command-shell.exe")).toEqual({
      command: "C:\\test\\command-shell.exe",
      args: ["/d", "/s", "/c", "claude"],
    });
  });

  it("falls back to the default Windows command interpreter", () => {
    expect(getClaudeLaunchSpec("win32", undefined)).toEqual({
      command: "cmd.exe",
      args: ["/d", "/s", "/c", "claude"],
    });
  });

  it("launches claude directly on non-Windows platforms", () => {
    expect(getClaudeLaunchSpec("linux", undefined)).toEqual({
      command: "claude",
      args: [],
    });
  });
});
