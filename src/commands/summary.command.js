import moment from "moment-timezone";
import { getLogsByDateLocation } from "../services/log.service.js";

export const handleSummary = async (sock, to, args) => {
  const location = args[0];
  if (!location) {
    return sock.sendMessage(to, { text: "❌ /summary <lokasi>" });
  }

  const today = moment().tz("Asia/Jakarta").format("YYYY-MM-DD");
  const logs = getLogsByDateLocation(today, location);

  if (!Array.isArray(logs) || logs.length === 0) {
    return sock.sendMessage(to, {
      text: `📊 SUMMARY ${location}\nTanggal : ${today}\n\n❌ Belum ada dokumentasi`,
    });
  }

  const byTag = {};
  for (const log of logs) {
    if (!log.tag) continue;
    byTag[log.tag] = (byTag[log.tag] || 0) + 1;
  }

  const totalFoto = logs.length;
  const activeAlat = Object.keys(byTag).length;

  const text = `
📊 SUMMARY ${location}
Tanggal : ${today}
────────────────
📸 Total Foto : ${totalFoto}
🛠️ Aktif      : ${activeAlat} alat
────────────────
`.trim();

  await sock.sendMessage(to, { text });
};
