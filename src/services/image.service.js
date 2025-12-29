import sharp from 'sharp'

export const compressImage = async (buffer) => {
  return sharp(buffer)
    .resize({ width: 1280 })
    .jpeg({ quality: 75 })
    .toBuffer()
}
