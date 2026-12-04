/**
 * TLS 세션 티켓을 저장했다가 다음 연결에서 재사용한다.
 *
 * 실행:
 *   node examples/ch04/4-3/4-3-8-session-resumption.js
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
  // 서버가 바로 끊으면 종료 알림이 세션 티켓보다 먼저 전송되어 클라이언트가 티켓을 받지 못한다
  // 연결은 클라이언트가 끊는다
  socket.resume()
})

server.listen(0, '127.0.0.1', () => {
  const { port } = server.address()
  let savedSession

  const start1 = process.hrtime.bigint()
  const socket1 = tls.connect({ host: '127.0.0.1', port, servername: 'localhost', ca: [cert] }, () => {
    const elapsed1 = Number(process.hrtime.bigint() - start1) / 1_000_000
    console.log(`[1차 연결] 시간: ${elapsed1.toFixed(2)}ms`)
    console.log(`[1차 연결] 세션 재사용: ${socket1.isSessionReused()}`)
  })

  socket1.once('session', (session) => {
    savedSession = session
    socket1.destroy()

    const start2 = process.hrtime.bigint()
    const socket2 = tls.connect(
      { host: '127.0.0.1', port, servername: 'localhost', ca: [cert], session: savedSession },
      () => {
        const elapsed2 = Number(process.hrtime.bigint() - start2) / 1_000_000
        console.log(`[2차 연결] 시간: ${elapsed2.toFixed(2)}ms`)
        console.log(`[2차 연결] 세션 재사용: ${socket2.isSessionReused()}`)
        socket2.destroy()
        server.close()
      },
    )
  })
})
