// Copyright (c) 2026 Rithika Liyanage (https://github.com/k-rithik04)
// Licensed under the MIT License - see LICENSE for details

export interface ClaudeLaunchSpec {
  command: string;
  args: string[];
}

/**
 * Returns the executable and arguments used to launch Claude Code.
 *
 * Windows package managers commonly expose Claude Code as claude.cmd. Modern
 * Node/Bun process spawning cannot execute a .cmd shim directly with
 * shell=false, so route the command through cmd.exe while keeping shell mode
 * disabled on the parent spawn call.
 */
export function getClaudeLaunchSpec(
  platform: NodeJS.Platform = process.platform,
  comSpec: string | undefined = process.env.ComSpec ?? process.env.COMSPEC,
): ClaudeLaunchSpec {
  if (platform === "win32") {
    return {
      command: comSpec || "cmd.exe",
      args: ["/d", "/s", "/c", "claude"],
    };
  }

  return {
    command: "claude",
    args: [],
  };
}
