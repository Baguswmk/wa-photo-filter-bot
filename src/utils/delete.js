export const deleteMessage = async (sock, msg) => {
  try {
    await sock.sendMessage(msg.key.remoteJid, {
      delete: msg.key
    })
  } catch (e) {
    console.log('Delete gagal:', e.message)
  }
}
