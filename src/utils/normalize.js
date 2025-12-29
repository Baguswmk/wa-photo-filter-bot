export const normalizeNumber = (jid = "") => {
  if (!jid) return "";

  const cleanJid = jid.split(":")[0];

  let num = cleanJid.split("@")[0];

  num = num.replace(/[^0-9]/g, "");

  if (num.startsWith("0")) num = "62" + num.slice(1);
  if (num.startsWith("8")) num = "62" + num;

  return num;
};
