/**
 * TLS 연결에서 상대방 인증서 정보를 확인한다.
 *
 * 실행:
 *   node examples/part4/4-3/4-3-2-certificate-info.js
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
  socket.end()
})

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address()

  const socket = tls.connect({ host: '127.0.0.1', port, servername: 'localhost', ca: [cert] }, () => {
    const peerCert = socket.getPeerCertificate()
    console.log('주체(Subject):', peerCert.subject)
    console.log('발급자(Issuer):', peerCert.issuer)
    console.log('유효 기간:', peerCert.valid_from, '~', peerCert.valid_to)
    console.log('인증 여부:', socket.authorized)
    console.log('인증 에러:', socket.authorizationError || '없음')
    socket.destroy()
    server.close()
  })
})
