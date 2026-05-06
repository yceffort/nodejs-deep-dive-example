/**
 * 인증서 파일 변경을 감지해 HTTPS 서버의 SecureContext를 교체한다.
 *
 * 실행:
 *   CERT_DIR=/etc/letsencrypt/live/example.com PORT=443 node examples/part4/4-3/4-3-4-hot-reload-certificate.js
 */
import https from 'node:https'
import fs from 'node:fs'
import path from 'node:path'

const CERT_DIR = process.env.CERT_DIR ?? '/etc/letsencrypt/live/example.com'
const PORT = Number(process.env.PORT ?? 443)
const keyPath = path.join(CERT_DIR, 'privkey.pem')
const certPath = path.join(CERT_DIR, 'fullchain.pem')

function loadCert() {
  return {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath),
  }
}

const server = https.createServer(loadCert(), (req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('OK\n')
})

fs.watch(CERT_DIR, (eventType, filename) => {
  if (filename === 'fullchain.pem' || filename === 'privkey.pem') {
    try {
      server.setSecureContext(loadCert())
      console.log(`[${new Date().toISOString()}] 인증서 교체 완료`)
    } catch (err) {
      console.error('인증서 교체 실패:', err.message)
    }
  }
})

server.listen(PORT, () => {
  console.log(`HTTPS 서버 실행 중: ${PORT}`)
})
