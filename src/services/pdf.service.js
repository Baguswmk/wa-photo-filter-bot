import fs from 'fs'
import path from 'path'
import PDFDocument from 'pdfkit'
import sizeOf from 'image-size'

export const generatePDF = (images, outputPath, title) => {
  return new Promise((resolve, reject) => {
    const dir = path.dirname(outputPath)
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true })
    }

    const doc = new PDFDocument({ autoFirstPage: false })
    const stream = fs.createWriteStream(outputPath)

    doc.pipe(stream)

    doc.addPage()
    doc.fontSize(18).text(title, { align: 'center' })
    doc.moveDown()

    for (const img of images) {
      const buffer = fs.readFileSync(img)
      const { width, height } = sizeOf(buffer)

      doc.addPage({
        size: [width, height]
      })
      doc.image(buffer, 0, 0)
    }

    doc.end()

    stream.on('finish', () => resolve())
    stream.on('error', reject)
  })
}
