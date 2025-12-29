import { COMMAND_GROUPS } from "../config/settings.js";
import { deleteMessage } from "../utils/delete.js";
import { hasPermission } from "../utils/permission.js";

import { handleStatus } from "../commands/status.command.js";
import { handleSummary } from "../commands/summary.command.js";
import { handleReport } from "../commands/report.command.js";
import { handleExport } from "../commands/export.command.js";
import {
  handleGrant,
  handleRevoke,
  handleRoles,
  handleWhoAmI,
} from "../commands/admin.command.js";
import { handleHealth } from "../commands/system.command.js";
import { handleHelp } from "../commands/help.command.js";
import { getSenderNumber } from "../utils/sender.js";
import { rateLimit } from "../utils/rateLimiter.js";

export const handleCommand = async (sock, msg, text) => {
  const from = msg.key.remoteJid;
  const sender = getSenderNumber(msg);
  const ok = rateLimit(`cmd_${sender}`, 5, 60_000);

  if (!ok) {
    return sock.sendMessage(msg.key.remoteJid, {
      text: "⏳ Terlalu banyak command, tunggu sebentar",
    });
  }
  if (!from.endsWith("@g.us")) return;

  if (!COMMAND_GROUPS.includes(from)) {
    await sock.sendMessage(from, {
      text: "❌ Command hanya bisa digunakan di grup arsip/admin",
    });
    return;
  }

  const [cmd, ...args] = text.trim().split(/\s+/);

  const run = async (fn) => {
    await fn();
    setTimeout(() => deleteMessage(sock, msg), 2000);
  };

  switch (cmd) {
    case "/help":
      return run(() => handleHelp(sock, from));

    case "/health":
      return run(() => handleHealth(sock, from));

    case "/status":
      if (!hasPermission(sender, ["admin", "supervisor"])) break;
      return run(() => handleStatus(sock, from, args));

    case "/summary":
      if (!hasPermission(sender, ["admin", "supervisor"])) break;
      return run(() => handleSummary(sock, from, args));

    case "/report":
      if (!hasPermission(sender, ["admin", "supervisor"])) break;
      return run(() => handleReport(sock, from, args));

    case "/export":
      if (!hasPermission(sender, ["super_admin", "supervisor"])) break;
      return run(() => handleExport(sock, from, args));

    case "/grant":
      return run(() => handleGrant(sock, from, sender, args));

    case "/revoke":
      return run(() => handleRevoke(sock, from, sender, args));

    case "/roles":
      return run(() => handleRoles(sock, from));

    case "/whoami":
      return run(() => handleWhoAmI(sock, from, sender));

    default:
      break;
  }
};
