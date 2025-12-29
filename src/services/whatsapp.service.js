import makeWASocket, {
  DisconnectReason,
  useMultiFileAuthState
} from '@whiskeysockets/baileys'
import Pino from 'pino'
import { handleIncomingMessage } from '../handlers/message.handler.js'
import { log } from '../utils/logger.js'
import qrcode from 'qrcode-terminal'

export const startWhatsApp = async () => {
  const { state, saveCreds } = await useMultiFileAuthState('session')

  const sock = makeWASocket({
    auth: state,
    logger: Pino({ level: 'silent' })
  })

  sock.ev.on('creds.update', saveCreds)

  sock.ev.on('connection.update', ({ connection, lastDisconnect, qr }) => {
    if (qr) {
      log.info('QR Code muncul, silakan scan')
      qrcode.generate(qr, { small: true })
    }

    if (connection === 'open') {
      log.success('Bot WhatsApp connected')
    }

    if (connection === 'close') {
      const reason = lastDisconnect?.error?.output?.statusCode
      if (reason !== DisconnectReason.loggedOut) {
        startWhatsApp()
      }
    }
  })

  sock.ev.on('messages.upsert', async ({ messages }) => {
    for (const msg of messages) {
      if (!msg.message) continue
      await handleIncomingMessage(sock, msg)
    }
  })
}
