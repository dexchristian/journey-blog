import { copyFile, mkdir, readdir, rename, rm, stat } from 'node:fs/promises'
import { constants } from 'node:fs'
import { extname, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const projectRoot = fileURLToPath(new URL('../', import.meta.url))
const galleryDirectory = resolve(projectRoot, 'src', 'assets', 'gallery')
const backupDirectory = resolve(projectRoot, '..', 'gallery-originals')
const supportedExtensions = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif'])
const minimumFileSize = 300 * 1024
const maximumWidth = 1400

async function findImages(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const nested = await Promise.all(
    entries.map(entry => {
      const path = resolve(directory, entry.name)
      return entry.isDirectory() ? findImages(path) : [path]
    }),
  )

  return nested
    .flat()
    .filter(path => supportedExtensions.has(extname(path).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
}

async function backupImage(path) {
  const backupPath = resolve(backupDirectory, relative(galleryDirectory, path))
  await mkdir(resolve(backupPath, '..'), { recursive: true })

  try {
    await copyFile(path, backupPath, constants.COPYFILE_EXCL)
  } catch (error) {
    if (error.code !== 'EEXIST') throw error
  }
}

async function optimizeImage(path) {
  const { size } = await stat(path)
  if (size < minimumFileSize) return

  const extension = extname(path).toLowerCase()
  const format = extension === '.jpg' ? 'jpeg' : extension.slice(1)
  const temporaryPath = `${path}.optimized`

  try {
    await sharp(path)
      .resize({ width: maximumWidth, withoutEnlargement: true })
      .toFormat(format, { quality: 80 })
      .toFile(temporaryPath)
    await rename(temporaryPath, path)
  } finally {
    await rm(temporaryPath, { force: true })
  }
}

const images = await findImages(galleryDirectory)
await Promise.all(images.map(backupImage))
await Promise.all(images.map(optimizeImage))
