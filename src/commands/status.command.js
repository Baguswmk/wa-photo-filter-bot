import moment from "moment-timezone";
import { getLogsByDateLocation } from "../services/log.service.js";

export const handleStatus = async (sock, to, args) => {
  const location = args[0];
  if (!location) {
    return sock.sendMessage(to, { text: "❌ Gunakan: /status <lokasi>" });
  }

  const today = moment().tz("Asia/Jakarta").format("YYYY-MM-DD");
  const logs = getLogsByDateLocation(today, location);

  if (!Array.isArray(logs) || logs.length === 0) {
    return sock.sendMessage(to, {
      text: `📍 STATUS ${location} – ${today}\n\n❌ Belum ada dokumentasi`,
    });
  }

  const tags = [...new Set(logs.map((l) => l.tag).filter(Boolean))];

  let text = `📍 STATUS ${location} – ${today}\n────────────────\n`;
  for (const tag of tags) {
    text += `${tag} : ✅\n`;
  }

  await sock.sendMessage(to, { text });
};
