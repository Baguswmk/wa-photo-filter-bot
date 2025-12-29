import moment from "moment-timezone";
import { getLogsByDateLocation } from "../services/log.service.js";

export const handleReport = async (sock, to, args) => {
  const location = args[0];
  const dateArg = args[1];

  if (!location || !dateArg) {
    return sock.sendMessage(to, {
      text: "❌ Gunakan: /report <lokasi> <YYYY-MM-DD | hari_ini>",
    });
  }

  const date =
    dateArg === "hari_ini"
      ? moment().tz("Asia/Jakarta").format("YYYY-MM-DD")
      : dateArg;

  const logs = getLogsByDateLocation(date, location);

  if (!Array.isArray(logs) || logs.length === 0) {
    return sock.sendMessage(to, {
      text: `📊 LAPORAN ${location}\nTanggal: ${date}\n\n❌ Tidak ada data`,
    });
  }

  const byTag = {};
  for (const log of logs) {
    if (!log.tag) continue;
    byTag[log.tag] = (byTag[log.tag] || 0) + 1;
  }

  let total = 0;
  let text = `📊 LAPORAN ${location}\nTanggal: ${date}\n────────────────\n`;

  for (const tag in byTag) {
    text += `${tag} : ${byTag[tag]} foto\n`;
    total += byTag[tag];
  }

  text += `────────────────\nTotal: ${total} foto`;

  await sock.sendMessage(to, { text });
};
