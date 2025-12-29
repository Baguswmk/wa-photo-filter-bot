import { jidDecode } from "@whiskeysockets/baileys";

export const getSenderNumber = (msg) => {
  const jid = msg.key.participantAlt || msg.key.remoteJid;

  if (!jid) return "";

  const decoded = jidDecode(jid);

  if (decoded?.user) {
    return decoded.user;
  }

  return jid.split(":")[0].split("@")[0];
};
