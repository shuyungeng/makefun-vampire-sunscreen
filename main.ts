const { mkdirSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')

const pitch = "Vampires, buy sunrise-proof sunscreen and cancel that gym membership in person before they charge you for a third century."
const outputDirectory = process.env.VAMPIRE_ENTRY_OUTPUT_DIR ?? '/output'

mkdirSync(outputDirectory, { recursive: true })
writeFileSync(join(outputDirectory, 'entry.txt'), pitch, 'utf8')
