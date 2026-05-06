/**
 * TLS 핸드셰이크 시간을 측정한다.
 *
 * 실행:
 *   node examples/part4/4-3/4-3-1-handshake-timing.js
 */
import tls from 'node:tls'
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

const server = tls.createServer({ key, cert }, (socket) => {
  socket.end('hello\n')
})

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address()
  const start = process.hrtime.bigint()

  const socket = tls.connect({ host: '127.0.0.1', port, servername: 'localhost', ca: [cert] }, () => {
    const elapsed = Number(process.hrtime.bigint() - start) / 1_000_000
    console.log(`핸드셰이크 시간: ${elapsed.toFixed(2)}ms`)
    console.log(`프로토콜: ${socket.getProtocol()}`)
    console.log(`암호화 스위트: ${socket.getCipher().standardName}`)
    console.log(`세션 재사용: ${socket.isSessionReused()}`)
    socket.destroy()
    server.close()
  })
})
