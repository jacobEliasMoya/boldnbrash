import { realpathSync } from 'node:fs'

// Next and Turbopack need the same workspace path when launched through a Windows junction.
process.chdir(realpathSync(process.cwd()))

await import('next/dist/bin/next')
