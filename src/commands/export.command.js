import fs from "fs";
import path from "path";
import moment from "moment-timezone";
import { generatePDF } from "../services/pdf.service.js";

export const handleExport = async (sock, to, args) => {
  const location = args[0];
  const dateArg = args[1];

  if (!location || !dateArg) {
    return sock.sendMessage(to, {
      text: "❌ Gunakan: /export <lokasi> <hari_ini | YYYY-MM-DD> pdf",
    });
  }

  const date =
    dateArg === "hari_ini"
      ? moment().tz("Asia/Jakarta").format("YYYY-MM-DD")
      : dateArg;

  const imageDir = path.resolve(`storage/${location}/${date}`);
  if (!fs.existsSync(imageDir)) {
    return sock.sendMessage(to, {
      text: `❌ Tidak ada arsip ${location} pada ${date}`,
    });
  }

  const outputDir = path.resolve("storage/output");
  fs.mkdirSync(outputDir, { recursive: true });

  await sock.sendMessage(to, {
    text: `⏳ Sedang memproses PDF ${location} (${date})`,
  });

  const images = fs
    .readdirSync(imageDir)
    .filter((f) => f.endsWith(".jpg"))
    .map((f) => path.join(imageDir, f));

  const CHUNK = 20;
  let part = 1;

  for (let i = 0; i < images.length; i += CHUNK) {
    const slice = images.slice(i, i + CHUNK);
    const pdfPath = path.join(
      outputDir,
      `output-${location}-${date}-part${part}.pdf`
    );

    await generatePDF(
      slice,
      pdfPath,
      `LAPORAN ${location} – ${date} (Part ${part})`
    );

    await sock.sendMessage(to, {
      document: fs.readFileSync(pdfPath),
      mimetype: "application/pdf",
      fileName: `LAPORAN-${location}-${date}-part${part}.pdf`,
    });

    part++;
  }
};
