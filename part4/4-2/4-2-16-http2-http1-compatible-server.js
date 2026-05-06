/**
 * 예제 4.2.16 HTTP/2 + HTTP/1.1 호환 서버
 * 실행: node examples/part4/4-2/4-2-16-http2-http1-compatible-server.js
 */

import http2 from 'node:http2'
import https from 'node:https'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import os from 'node:os'

const tmpDir = mkdtempSync(join(os.tmpdir(), 'h2-'))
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
    'subjectAltName=IP:127.0.0.1,DNS:localhost',
  ],
  { stdio: 'ignore' },
)

const key = readFileSync(join(tmpDir, 'key.pem'))
const cert = readFileSync(join(tmpDir, 'cert.pem'))

const server = http2.createSecureServer({ key, cert, allowHTTP1: true }, (req, res) => {
  const version = req.httpVersion.startsWith('2') ? 'h2' : 'http/1.1'
  res.writeHead(200, { 'content-type': 'text/plain' })
  res.end(`프로토콜: ${version}\n`)
})

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address()

  const client = http2.connect(`https://127.0.0.1:${port}`, { ca: [cert] })
  const req = client.request({ ':path': '/' })
  let data = ''
  req.on('data', (chunk) => {
    data += chunk
  })
  req.on('end', () => {
    console.log('HTTP/2:', data.trim())
    client.close()

    https.get({ hostname: '127.0.0.1', port, path: '/', ca: [cert] }, (res) => {
      let body = ''
      res.on('data', (chunk) => {
        body += chunk
      })
      res.on('end', () => {
        console.log('HTTP/1.1:', body.trim())
        server.close()
      })
    })
  })
  req.end()
})
