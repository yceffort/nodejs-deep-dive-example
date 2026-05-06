/**
 * 사설 CA를 특정 HTTPS 요청에만 적용한다.
 *
 * 실행:
 *   node examples/part4/4-3/4-3-7-custom-ca-per-request.js
 */
import https from 'node:https'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import os from 'node:os'

const tmpDir = mkdtempSync(join(os.tmpdir(), 'custom-ca-'))

function runOpenSsl(args) {
  execFileSync('openssl', args, { stdio: 'ignore' })
}

runOpenSsl([
  'req',
  '-x509',
  '-newkey',
  'rsa:2048',
  '-keyout',
  join(tmpDir, 'ca-key.pem'),
  '-out',
  join(tmpDir, 'ca-cert.pem'),
  '-days',
  '1',
  '-nodes',
  '-subj',
  '/CN=CompanyCA',
  '-addext',
  'basicConstraints=critical,CA:TRUE',
  '-addext',
  'keyUsage=critical,keyCertSign,cRLSign',
])

runOpenSsl([
  'req',
  '-newkey',
  'rsa:2048',
  '-nodes',
  '-keyout',
  join(tmpDir, 'server-key.pem'),
  '-out',
  join(tmpDir, 'server-csr.pem'),
  '-subj',
  '/CN=localhost',
  '-addext',
  'subjectAltName=DNS:localhost,IP:127.0.0.1',
])
runOpenSsl([
  'x509',
  '-req',
  '-in',
  join(tmpDir, 'server-csr.pem'),
  '-CA',
  join(tmpDir, 'ca-cert.pem'),
  '-CAkey',
  join(tmpDir, 'ca-key.pem'),
  '-CAcreateserial',
  '-out',
  join(tmpDir, 'server-cert.pem'),
  '-days',
  '1',
  '-copy_extensions',
  'copy',
])

const ca = readFileSync(join(tmpDir, 'ca-cert.pem'))
const server = https.createServer(
  {
    key: readFileSync(join(tmpDir, 'server-key.pem')),
    cert: readFileSync(join(tmpDir, 'server-cert.pem')),
  },
  (req, res) => {
    res.end('private CA ok\n')
  },
)

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address()

  https.get({ hostname: '127.0.0.1', port, servername: 'localhost', ca: [ca] }, (res) => {
    res.on('data', (chunk) => process.stdout.write(chunk))
    res.on('end', () => server.close())
  })
})
