/**
 * SNI로 도메인별 TLS 인증서를 선택한다.
 *
 * 실행:
 *   node examples/part4/4-3/4-3-5-sni-multi-domain.js
 */
import tls from 'node:tls'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import os from 'node:os'

const tmpDir = mkdtempSync(join(os.tmpdir(), 'sni-'))

function createCert(cn) {
  const keyPath = join(tmpDir, `${cn}-key.pem`)
  const certPath = join(tmpDir, `${cn}-cert.pem`)
  execFileSync(
    'openssl',
    [
      'req',
      '-x509',
      '-newkey',
      'rsa:2048',
      '-keyout',
      keyPath,
      '-out',
      certPath,
      '-days',
      '1',
      '-nodes',
      '-subj',
      `/CN=${cn}`,
      '-addext',
      `subjectAltName=DNS:${cn}`,
    ],
    { stdio: 'ignore' },
  )
  return {
    key: readFileSync(keyPath),
    cert: readFileSync(certPath),
  }
}

const certs = {
  'api.example.com': createCert('api.example.com'),
  'web.example.com': createCert('web.example.com'),
}

const defaultCert = createCert('localhost')
const secureContexts = new Map(
  Object.entries(certs).map(([servername, credentials]) => [
    servername,
    tls.createSecureContext(credentials),
  ]),
)
const defaultContext = tls.createSecureContext(defaultCert)

const server = tls.createServer(
  {
    ...defaultCert,
    SNICallback: (servername, cb) => {
      cb(null, secureContexts.get(servername) ?? defaultContext)
    },
  },
  (socket) => {
    socket.end(`도메인: ${socket.servername}\n`)
  },
)

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address()

  const socket = tls.connect(
    {
      host: '127.0.0.1',
      port,
      servername: 'api.example.com',
      ca: [certs['api.example.com'].cert],
    },
    () => {
      console.log(`협상된 서버: ${socket.servername}`)
      socket.on('data', (data) => console.log(data.toString().trim()))
      socket.on('end', () => server.close())
    },
  )
})
