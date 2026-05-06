/**
 * mTLS로 서버와 클라이언트가 서로의 인증서를 검증한다.
 *
 * 실행:
 *   node examples/part4/4-3/4-3-6-mtls-server-client.js
 */
import tls from 'node:tls'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import os from 'node:os'

const tmpDir = mkdtempSync(join(os.tmpdir(), 'mtls-'))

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
  '/CN=TestCA',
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
  '-addext',
  'extendedKeyUsage=serverAuth',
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

runOpenSsl([
  'req',
  '-newkey',
  'rsa:2048',
  '-nodes',
  '-keyout',
  join(tmpDir, 'client-key.pem'),
  '-out',
  join(tmpDir, 'client-csr.pem'),
  '-subj',
  '/CN=service-a',
  '-addext',
  'extendedKeyUsage=clientAuth',
])
runOpenSsl([
  'x509',
  '-req',
  '-in',
  join(tmpDir, 'client-csr.pem'),
  '-CA',
  join(tmpDir, 'ca-cert.pem'),
  '-CAkey',
  join(tmpDir, 'ca-key.pem'),
  '-CAcreateserial',
  '-out',
  join(tmpDir, 'client-cert.pem'),
  '-days',
  '1',
  '-copy_extensions',
  'copy',
])

const ca = readFileSync(join(tmpDir, 'ca-cert.pem'))

const server = tls.createServer(
  {
    key: readFileSync(join(tmpDir, 'server-key.pem')),
    cert: readFileSync(join(tmpDir, 'server-cert.pem')),
    ca: [ca],
    requestCert: true,
    rejectUnauthorized: true,
  },
  (socket) => {
    const clientCert = socket.getPeerCertificate()
    console.log(`클라이언트 인증 완료: ${clientCert.subject.CN}`)
    socket.end('인증 성공\n')
  },
)

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address()

  const socket = tls.connect(
    {
      host: '127.0.0.1',
      port,
      servername: 'localhost',
      key: readFileSync(join(tmpDir, 'client-key.pem')),
      cert: readFileSync(join(tmpDir, 'client-cert.pem')),
      ca: [ca],
    },
    () => {
      console.log(`서버 인증 완료: ${socket.authorized}`)
      socket.on('data', (data) => console.log(data.toString().trim()))
      socket.on('end', () => server.close())
    },
  )
})
