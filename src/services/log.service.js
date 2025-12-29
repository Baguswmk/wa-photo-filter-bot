import fs from 'fs'
import path from 'path'

/* ========================
   Helpers
======================== */

const ensureDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

const safeLoadJSON = (file) => {
  try {
    if (!fs.existsSync(file)) return []

    const content = fs.readFileSync(file, 'utf-8')
    if (!content.trim()) return []

    return JSON.parse(content)
  } catch (err) {
    console.error('❌ JSON log rusak:', file)
    return []
  }
}

/* ========================
   Log Functions
======================== */

export const addLog = (location, date, log) => {
  if (!log || typeof log !== 'object') {
    console.error('❌ LOG INVALID:', log)
    return
  }

  const dir = path.resolve(`storage/logs/${location}`)
  const file = path.join(dir, `${date}.json`)

  ensureDir(dir)

  const data = safeLoadJSON(file)
  data.push(log)

  fs.writeFileSync(file, JSON.stringify(data, null, 2))
}


export const getLogsByDateLocation = (date, location) => {
  const file = path.resolve(`storage/logs/${location}/${date}.json`)
  return safeLoadJSON(file)
}
