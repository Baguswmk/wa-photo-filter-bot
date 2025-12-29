import { handlePhotoMessage } from "./photo.handler.js";
import { handleCommand } from "./command.handler.js";

export const handleIncomingMessage = async (sock, msg) => {
  if (!msg.message) return;

  const from = msg.key.remoteJid;
  const text =
    msg.message.conversation || msg.message.extendedTextMessage?.text;

  if (text?.startsWith("/")) {
    return handleCommand(sock, msg, text);
  }

  const type = Object.keys(msg.message)[0];
  if (type === "imageMessage") {
    return handlePhotoMessage(sock, msg, from);
  }
};
