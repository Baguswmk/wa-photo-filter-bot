export const handleHelp = async (sock, to) => {
  await sock.sendMessage(to, {
    text: `📖 PANDUAN BOT DOKUMENTASI

/status <lokasi>
/summary <lokasi>
/check <lokasi> <tag>

/report <lokasi> <tanggal>
/export <lokasi> hari_ini pdf

/whoami
/roles
/grant <role> <nomor>
/revoke <role> <nomor>

/health
/help`,
  });
};
