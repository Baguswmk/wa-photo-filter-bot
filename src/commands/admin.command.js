import fs from "fs";
import path from "path";

const ROLE_FILE = path.resolve("src/config/roles.json");
const loadRoles = () => JSON.parse(fs.readFileSync(ROLE_FILE, "utf-8"));

const saveRoles = (data) =>
  fs.writeFileSync(ROLE_FILE, JSON.stringify(data, null, 2));

const normalize = (n) => {
  let num = n.replace(/[^0-9]/g, "");
  if (num.startsWith("0")) num = "62" + num.slice(1);
  if (num.startsWith("8")) num = "62" + num;
  return num;
};

export const handleGrant = async (sock, to, sender, args) => {
  const [role, number] = args;
  if (!role || !number) {
    return sock.sendMessage(to, {
      text: "❌ Gunakan: /grant <role> <nomor>",
    });
  }

  const roles = loadRoles();

  if (!roles.super_admin.includes(sender)) {
    return sock.sendMessage(to, { text: "❌ Akses ditolak" });
  }

  const num = normalize(number);
  if (!roles[role]) roles[role] = [];
  if (!roles[role].includes(num)) roles[role].push(num);

  saveRoles(roles);

  await sock.sendMessage(to, {
    text: `✅ ${num} ditambahkan sebagai ${role.toUpperCase()}`,
  });
};

export const handleRevoke = async (sock, to, sender, args) => {
  const [role, number] = args;
  if (!role || !number) return;

  const roles = loadRoles();

  if (!roles.super_admin.includes(sender)) {
    return sock.sendMessage(to, { text: "❌ Akses ditolak" });
  }

  const num = normalize(number);
  roles[role] = roles[role]?.filter((n) => n !== num) || [];

  saveRoles(roles);

  await sock.sendMessage(to, {
    text: `🗑️ ${num} dihapus dari ${role.toUpperCase()}`,
  });
};

export const handleRoles = async (sock, to) => {
  const roles = loadRoles();
  let text = `👥 ROLE LIST\n──────────────\n`;

  for (const r in roles) {
    text += `${r.toUpperCase()} : ${roles[r].length}\n`;
  }

  await sock.sendMessage(to, { text });
};

export const handleWhoAmI = async (sock, to, sender) => {
  const roles = loadRoles();
  const myRoles = Object.keys(roles).filter((r) => roles[r].includes(sender));

  await sock.sendMessage(to, {
    text: `👤 ROLE KAMU\n${myRoles.join(", ") || "USER"}`,
  });
};
