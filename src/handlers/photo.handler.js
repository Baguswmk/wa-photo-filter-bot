import fs from "fs";
import path from "path";
import moment from "moment-timezone";
import { downloadContentFromMessage } from "@whiskeysockets/baileys";

import { ARCHIVE_RULES } from "../config/groups.js";
import { addLog } from "../services/log.service.js";
import { compressImage } from "../services/image.service.js";
import { log } from "../utils/logger.js";
import { getSenderNumber } from "../utils/sender.js";
import { isDuplicate, saveHash } from "../services/hash.service.js";

export const handlePhotoMessage = async (sock, msg, fromGroup) => {
  try {
    const rule = ARCHIVE_RULES[fromGroup];
    if (!rule) return;

    const imageMsg = msg.message?.imageMessage;
    if (!imageMsg) return;

    const caption = imageMsg.caption || "";

    const captionLower = caption.toLowerCase();

    const matchedTag = rule.tags.find((t) =>
      captionLower.includes(t.toLowerCase())
    );

    if (!matchedTag) return;

    const date = moment().tz("Asia/Jakarta").format("YYYY-MM-DD");
    const time = moment().tz("Asia/Jakarta").format("HH:mm:ss");
    const location = matchedTag.replace("#", "");
    const sender = getSenderNumber(msg);

    const stream = await downloadContentFromMessage(imageMsg, "image");
    let buffer = Buffer.from([]);
    for await (const chunk of stream) {
      buffer = Buffer.concat([buffer, chunk]);
    }

    const compressed = await compressImage(buffer);

    const fileHash = imageMsg.fileSha256
      ? Buffer.from(imageMsg.fileSha256).toString("hex")
      : null;

    if (fileHash && isDuplicate(fileHash)) {
      await sock.sendMessage(rule.target, {
        image: compressed,
        caption:
          `📦 Arsip ${location}\n` +
          `🕒 Tanggal : ${date} Jam: ${time}\n` +
          `👤 Pengirim : ${sender}\n\n` +
          `⚠️ *Foto Sudah ada dan terduplikat*`,
      });

      log.info(`Foto duplikat di-forward (${location})`);
      return;
    }

    const dir = path.resolve(`storage/${location}/${date}`);
    fs.mkdirSync(dir, { recursive: true });

    const filename = `${Date.now()}.jpg`;
    fs.writeFileSync(path.join(dir, filename), compressed);

    await sock.sendMessage(rule.target, {
      image: compressed,
      caption:
        `📦 Arsip ${location}\n` +
        `🕒 Tanggal : ${date} Jam: ${time}\n` +
        `👤 Pengirim : ${sender}`,
    });

    if (fileHash) saveHash(fileHash);

    addLog(location, date, {
      sender,
      tag: matchedTag,
      caption,
      file: filename,
      time,
    });

    log.success(`Foto baru tersimpan & tercatat (${location})`);
  } catch (err) {
    console.error("❌ handlePhotoMessage error:", err);
  }
};
