#!/usr/bin/env node
import fs from 'node:fs/promises'
import path from 'node:path'

const ROOT = process.cwd()
const SRC_DIR = path.join(ROOT, 'public', 'screenshots')

async function ensureSharp() {
  try {
    const sharp = (await import('sharp')).default
    return sharp
  } catch (err) {
    console.error('\n[img:gen] Le module "sharp" est requis. Installez-le avec:')
    console.error('  npm i -D sharp\n')
    process.exitCode = 1
    return null
  }
}

async function listImages(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true })
  return entries
    .filter(e => e.isFile())
    .map(e => e.name)
    .filter(name => name.match(/\.(png|jpe?g)$/i))
}

async function toWebp(sharp, file) {
  const src = path.join(SRC_DIR, file)
  const base = file.replace(/\.(png|jpe?g)$/i, '')
  const dest = path.join(SRC_DIR, `${base}.webp`)
  try {
    await sharp(src)
      .webp({ quality: 82 })
      .toFile(dest)
    console.log(`[img:gen] → ${path.basename(dest)}`)
  } catch (err) {
    console.error(`[img:gen] Erreur sur ${file}:`, err?.message || err)
  }
}

async function main() {
  try {
    await fs.access(SRC_DIR)
  } catch {
    console.error(`[img:gen] Dossier introuvable: ${SRC_DIR}`)
    console.error('Créez-le puis ajoutez vos images PNG/JPG.')
    process.exit(1)
  }

  const sharp = await ensureSharp()
  if (!sharp) return

  const files = await listImages(SRC_DIR)
  if (files.length === 0) {
    console.log('[img:gen] Aucune image PNG/JPG trouvée dans public/screenshots/.')
    return
  }

  for (const f of files) {
    await toWebp(sharp, f)
  }
  console.log('\n[img:gen] Terminé.')
}

main().catch(err => {
  console.error('[img:gen] Erreur:', err)
  process.exit(1)
})

