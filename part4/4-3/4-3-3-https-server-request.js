/**
 * 자체 서명 인증서를 신뢰 목록에 등록하여 HTTPS 요청을 보낸다.
 *
 * 실행:
 *   node examples/part4/4-3/4-3-3-https-server-request.js
 */
import https from 'node:https'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import os from 'node:os'

const tmpDir = mkdtempSync(join(os.tmpdir(), 'tls-'))
execFileSync(
  'openssl',
  [
    'req',
    '-x509',
    '-newkey',
    'rsa:2048',
    '-keyout',
    join(tmpDir, 'key.pem'),
    '-out',
    join(tmpDir, 'cert.pem'),
    '-days',
    '1',
    '-nodes',
    '-subj',
    '/CN=localhost',
    '-addext',
    'subjectAltName=DNS:localhost,IP:127.0.0.1',
  ],
  { stdio: 'ignore' },
)

const key = readFileSync(join(tmpDir, 'key.pem'))
const cert = readFileSync(join(tmpDir, 'cert.pem'))

const server = https.createServer({ key, cert }, (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('HTTPS 응답\n')
})

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address()
  console.log(`HTTPS 서버 실행 중: https://127.0.0.1:${port}`)

  https.get({ hostname: '127.0.0.1', port, path: '/', servername: 'localhost', ca: [cert] }, (res) => {
    res.on('data', (chunk) => process.stdout.write(chunk))
    res.on('end', () => server.close())
  })
})
