import { constants, copyFileSync } from 'node:fs'

const seed = new URL('./seed.json', import.meta.url)
const database = new URL('./db.json', import.meta.url)


try {
  copyFileSync(seed, database, constants.COPYFILE_EXCL)
} catch (error) {
  if (!(error instanceof Error && 'code' in error && error.code === 'EEXIST')) throw error
}
