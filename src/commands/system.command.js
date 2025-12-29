import os from "os";
import process from "process";

export const handleHealth = async (sock, to) => {
  const uptimeSec = process.uptime();
  const uptime = `${Math.floor(uptimeSec / 3600)}h ${Math.floor(
    (uptimeSec % 3600) / 60
  )}m`;

  const memory = process.memoryUsage().rss / 1024 / 1024;

  const text = `
🤖 BOT HEALTH STATUS
────────────────
🟢 Status   : ONLINE
⏱️ Uptime   : ${uptime}
💾 Memory   : ${memory.toFixed(1)} MB
🧠 Node.js  : ${process.version}
🖥️ Server   : ${os.platform()} ${os.release()}
────────────────
`.trim();

  await sock.sendMessage(to, { text });
};
