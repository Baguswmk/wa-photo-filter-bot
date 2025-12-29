const buckets = new Map()

export const rateLimit = (key, limit, windowMs) => {
  const now = Date.now()

  if (!buckets.has(key)) {
    buckets.set(key, [])
  }

  const timestamps = buckets.get(key)

  const valid = timestamps.filter(t => now - t < windowMs)
  valid.push(now)

  buckets.set(key, valid)

  return valid.length <= limit
}
