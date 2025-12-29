import fs from 'fs'
import path from 'path'

const HASH_FILE = path.resolve('storage/hashes.json')

const loadHashes = () => {
  if (!fs.existsSync(HASH_FILE)) return []
  const content = fs.readFileSync(HASH_FILE, 'utf-8')
  if (!content.trim()) return []
  return JSON.parse(content)
}

const saveHashes = (data) => {
  fs.writeFileSync(HASH_FILE, JSON.stringify(data, null, 2))
}

export const isDuplicate = (hash) => {
  const hashes = loadHashes()
  return hashes.includes(hash)
}

export const saveHash = (hash) => {
  const hashes = loadHashes()
  if (!hashes.includes(hash)) {
    hashes.push(hash)
    saveHashes(hashes)
  }
}
