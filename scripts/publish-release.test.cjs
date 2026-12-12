const test = require('node:test')
const assert = require('node:assert/strict')
const { plan } = require('./publish-release.cjs')
const tag = 'android-v1.2.3'
const apk = 'Astrona-1.2.3-android.apk'
const assets = [apk, apk + '.sha256'].map((name, i) => ({
  name, size: 2, state: 'uploaded', id: i + 10, digest: 'sha256:' + 'a'.repeat(64)
}))
const draft = { tag_name: tag, id: 1, prerelease: false, draft: true, assets }

test('draft and published retry use the same asset identities', () => {
  const published = { ...draft, draft: false }
  assert.deepEqual(plan(tag, [published]), { ...plan(tag, [draft]), draft: false })
  assert.throws(() => plan(tag, [draft, published]))
})
test('reject invalid tags, missing checksums, wrong filenames and incomplete assets', () => {
  assert.throws(() => plan(tag + '-beta', [draft]))
  for (const bad of [[], assets.slice(0, 1), [...assets, assets[0]],
    [{ ...assets[0], name: 'debug.apk' }, assets[1]],
    [{ ...assets[0], state: 'new' }, assets[1]],
    [{ ...assets[0], digest: null }, assets[1]]]) {
    assert.throws(() => plan(tag, [{ ...draft, assets: bad }]))
  }
})
test('Windows requires both installer and portable archive', () => {
  const tag_name = 'v1.2.3'
  const files = ['Setup.exe', 'win-x64-portable.zip'].flatMap(suffix =>
    assets.map(a => ({ ...a, name: a.name.replace(apk, 'Astrona-1.2.3-' + suffix) })))
  assert.equal(plan(tag_name, [{ ...draft, tag_name, assets: files }]).binaries.length, 2)
  assert.throws(() => plan(tag_name, [{ ...draft, tag_name, assets: files.slice(2) }]))
})

test('reject unsigned, ambiguous or unexpected Android signers', () => {
  const { fingerprint } = require('./publish-release.cjs')
  const cert = 'Signer #1 certificate SHA-256 digest: ' + 'a'.repeat(64)
  assert.equal(fingerprint(cert), 'a'.repeat(64))
  assert.throws(() => fingerprint('DOES NOT VERIFY'))
  assert.throws(() => fingerprint(cert + '\n' + cert))
  assert.notEqual(fingerprint(cert), fingerprint(cert.replace(/a{64}/, 'b'.repeat(64))))
})
