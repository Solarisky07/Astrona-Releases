// Publish existing drafts only. No private artifact URLs or upload credentials in git.
const { execFileSync } = require('node:child_process')
const { createHash } = require('node:crypto')
const fs = require('node:fs')
const path = require('node:path')
const os = require('node:os')
const assert = require('node:assert/strict')
const repo = 'Solarisky07/Astrona-Releases'
const api = 'repos/' + repo + '/releases'
const gh = (...args) => execFileSync('gh', args, { encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 })
const digest = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex')
function certificate(file) {
  const output = execFileSync('apksigner', ['verify', '--print-certs', file], { encoding: 'utf8' })
  return fingerprint(output)
}
function fingerprint(output) {
  const fingerprints = [...output.matchAll(/^Signer #\d+ certificate SHA-256 digest: ([a-fA-F0-9]{64})\s*$/gm)]
  assert.equal(fingerprints.length, 1, 'Expected a single verified signer')
  return fingerprints[0][1].toLowerCase()
}
function verifySigner(file, folder) {
  const previous = path.join(folder, 'reference.apk')
  execFileSync('curl', ['-fsSL', '--proto', '=https', '--max-time', '180', '-o', previous,
    'https://github.com/' + repo + '/releases/download/android-v0.2.3/Astrona-0.2.3-android.apk'])
  assert.equal(digest(previous), '986e60fdac28c31c0804c856773a9a6c18263272078e6f734d4339808f84cf2d')
  assert.equal(certificate(file), certificate(previous), 'Android signing certificate changed')
}
function plan(tag, releases) {
  const match = /^(android-)?v(\d+\.\d+\.\d+)$/.exec(tag)
  assert.ok(match, 'Invalid release tag')
  const found = releases.filter(item => item.tag_name === tag)
  assert.equal(found.length, 1, 'Expected exactly one release or draft for ' + tag)
  const release = found[0]
  assert.equal(release.prerelease, false)
  const prefix = 'Astrona-' + match[2]
  const binaries = match[1] ? [prefix + '-android.apk'] : [prefix + '-Setup.exe', prefix + '-win-x64-portable.zip']
  const files = binaries.flatMap(file => [file, file + '.sha256'])
  assert.deepEqual(release.assets.map(a => a.name).sort(), files.sort())
  const signature = release.assets.map(a => {
    assert.ok(a.size > 0 && a.state === 'uploaded' && /^sha256:[0-9a-f]{64}$/.test(a.digest))
    return [a.name, a.id, a.digest, a.size]
  }).sort()
  return { tag, id: release.id, draft: release.draft, binaries, signature }
}
function verify(plan, folder) {
  fs.mkdirSync(folder)
  for (const [name, id, hash, size] of plan.signature) {
    const file = path.join(folder, name)
    const fd = fs.openSync(file, 'wx')
    try {
      execFileSync('gh', ['api', api + '/assets/' + id, '-H', 'Accept: application/octet-stream'],
        { stdio: ['ignore', fd, 'inherit'] })
    } finally { fs.closeSync(fd) }
    assert.equal(fs.statSync(file).size, size)
    assert.equal('sha256:' + digest(file), hash)
  }
  for (const name of plan.binaries) {
    const file = path.join(folder, name)
    const checksum = fs.readFileSync(file + '.sha256', 'utf8').trim().split(/\s+/)
    assert.equal(checksum.length, 2)
    assert.equal(checksum[0].toLowerCase(), digest(file))
    assert.equal(checksum[1].replace(/^\*/, ''), name)
    if (name.endsWith('.apk')) verifySigner(file, folder)
  }
}
function main() {
  const tags = [...new Set((process.env.RELEASE_TAGS || '').split(/[\s,]+/).filter(Boolean))]
  assert.ok(tags.length && tags.length <= 2)
  const releases = JSON.parse(gh('api', '--paginate', '--slurp', api + '?per_page=100')).flat()
  const plans = tags.map(tag => plan(tag, releases))
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'release-check-'))
  try {
    for (const item of plans) verify(item, path.join(root, item.tag))
    for (const item of plans) {
      const reload = () => plan(item.tag, [JSON.parse(gh('api', api + '/' + item.id))])
      assert.deepEqual(reload(), item, 'Draft changed during verification')
      if (item.draft) {
        gh('api', '--method', 'PATCH', api + '/' + item.id, '-F', 'draft=false',
          '-f', 'make_latest=' + (item.tag.startsWith('v') ? 'true' : 'false'))
      }
      assert.deepEqual(reload(), { ...item, draft: false })
      console.log('Verified', item.tag)
    }
  } finally { fs.rmSync(root, { recursive: true, force: true }) }
}
if (require.main === module) main()
module.exports = { plan, verify, certificate, fingerprint }
