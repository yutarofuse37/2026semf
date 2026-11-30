import { parseSync } from '@slidev/parser'
import { execFileSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const project = new URL('../', import.meta.url)
const source = new URL('slides.md', project)
const markdown = readFileSync(source, 'utf8')
const { slides } = parseSync(markdown, fileURLToPath(source))
const appendix = slides.find(slide => slide.frontmatter.routeAlias === 'ac-details')
if (!appendix || appendix.index === 0)
  throw new Error('The appendix must follow the main slides.')

// With a page range, Slidev also tries to bookmark the omitted slides.
const entry = new URL(`.seminar-pdf-${randomUUID()}.md`, project)
const main = markdown.split(/\r?\n/).slice(0, appendix.start).join('\n')
const cli = new URL('./bin/slidev.mjs', import.meta.resolve('@slidev/cli/package.json'))
writeFileSync(entry, main, { flag: 'wx' })

try {
  execFileSync(process.execPath, [
    fileURLToPath(cli), 'export', fileURLToPath(entry),
    '--output', 'public/seminar.pdf', '--with-toc', '--timeout', '60000',
    '--wait', '1000', '--scale', '1', ...process.argv.slice(2),
  ], { cwd: project, stdio: 'inherit' })
}
finally {
  rmSync(entry)
}
