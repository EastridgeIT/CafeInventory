// Version and build numbering. build-info.json at the product root is the one source.
// Version: MAJOR.MINOR.PATCH.CORRECTION, stored in four parts, shown without trailing zeros (never fewer than
// MAJOR.MINOR). Build: YYMM + a sequence of `buildDigits` digits (default 4) that restarts each month; builds compare
// as plain numbers. Settings: canon.config.json, key "gateway" (versionParts, buildDigits, buildFile).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { DEFAULTS, loadConfig } from '../config.mjs'

export const LEVELS = ['major', 'minor', 'patch', 'correction']
const parts = (opts) => opts.versionParts ?? DEFAULTS.gateway.versionParts
const digits = (opts) => opts.buildDigits ?? DEFAULTS.gateway.buildDigits

/** A version as an array of `versionParts` integers; two or more parts may be given, the rest are zero. */
export function parseVersion(v, opts = {}) {
  const n = parts(opts)
  const p = String(v).split('.').map(Number)
  if (p.length < 2 || p.length > n || p.some((x, i) => !Number.isInteger(x) || x < 0 || String(v).split('.')[i] === ''))
    throw new Error(`bad version "${v}"`)
  while (p.length < n) p.push(0)
  return p
}
export const formatVersion = (p) => p.join('.')
/** The display form: trailing zeros dropped, never fewer than two parts (0.5.1.0 -> 0.5.1, 1.0.0.0 -> 1.0). */
export function showVersion(v, opts = {}) {
  const p = parseVersion(v, opts)
  while (p.length > 2 && p[p.length - 1] === 0) p.pop()
  return p.join('.')
}
export function compareVersions(a, b, opts = {}) {
  const x = parseVersion(a, opts)
  const y = parseVersion(b, opts)
  for (let i = 0; i < x.length; i++) if (x[i] !== y[i]) return x[i] - y[i]
  return 0
}
/** Raises one level and resets the levels below it to 0. */
export function bumpVersion(v, level, opts = {}) {
  const i = LEVELS.indexOf(level)
  if (i < 0 || i >= parts(opts)) throw new Error(`level must be one of ${LEVELS.slice(0, parts(opts)).join(', ')}`)
  const p = parseVersion(v, opts)
  p[i] += 1
  for (let j = i + 1; j < p.length; j++) p[j] = 0
  return formatVersion(p)
}
/** Splits a build into its month (YYMM) and sequence. */
export function parseBuild(b, opts = {}) {
  const d = digits(opts)
  const m = new RegExp(`^(\\d{2})(\\d{2})(\\d{${d}})$`).exec(String(b))
  if (!m || +m[2] < 1 || +m[2] > 12)
    throw new Error(`bad build "${b}" (want YYMM and ${d} digits, e.g. 2611${'0'.repeat(d - 1)}1)`)
  return { yymm: m[1] + m[2], seq: +m[3] }
}
/** The next build after `b` on `now`: seq + 1 within the same month, 1 when the month has moved on (never below `b`). */
export function nextBuild(b, now = new Date(), opts = {}) {
  const d = digits(opts)
  const cur = parseBuild(b, opts)
  const yymm = String(now.getUTCFullYear() % 100).padStart(2, '0') + String(now.getUTCMonth() + 1).padStart(2, '0')
  if (yymm > cur.yymm) return `${yymm}${'1'.padStart(d, '0')}`
  if (cur.seq >= 10 ** d - 1) throw new Error(`build ${b} is the last of its month`)
  return `${cur.yymm}${String(cur.seq + 1).padStart(d, '0')}`
}
export const compareBuilds = (a, b) => Number(a) - Number(b)
export const formatInfo = (info) => `${JSON.stringify({ version: info.version, build: info.build }, null, 2)}\n`
export const readInfo = (root, cfg) => JSON.parse(readFileSync(join(root, cfg.gateway.buildFile), 'utf8'))

// `node tools/canon/gateway/build-info.mjs version|build` prints one number of build-info.json (version in its shown form).
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const what = process.argv[2]
  if (what !== 'version' && what !== 'build') {
    console.error('usage: build-info.mjs version|build')
    process.exit(2)
  }
  const cfg = loadConfig(process.cwd())
  const info = readInfo(process.cwd(), cfg)
  console.log(what === 'version' ? showVersion(info.version, cfg.gateway) : info.build)
}
