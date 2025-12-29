import 'dotenv/config'
import { startWhatsApp } from './services/whatsapp.service.js'
import { runBackup } from './services/backup.service.js'

setInterval(runBackup, 720 * 60 * 1000) 
startWhatsApp()

