import fs from 'fs'
import path from 'path'
import archiver from 'archiver'
import moment from 'moment-timezone'

export const runBackup = async () => {
  const date = moment().tz('Asia/Jakarta').format('YYYY-MM-DD')
  const backupDir = path.resolve('backup')
  const outputPath = path.join(backupDir, `backup-${date}.zip`)

  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true })
  }

  if (fs.existsSync(outputPath)) return

  const output = fs.createWriteStream(outputPath)
  const archive = archiver('zip', { zlib: { level: 9 } })

  archive.pipe(output)

  if (fs.existsSync('storage')) {
    archive.directory('storage', 'storage')
  }

  if (fs.existsSync('src/config')) {
    archive.directory('src/config', 'config')
  }

  await archive.finalize()
}
