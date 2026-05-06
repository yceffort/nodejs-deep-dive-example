/**
 * 예제 7.3.4 인메모리 세션의 워커 간 격리 문제 재현
 *
 * 워커 2개가 각자의 Map에 세션을 저장하므로,
 * 로그인 후 다른 워커로 요청이 분배되면 세션을 찾을 수 없다.
 *
 * 실행: node examples/part7/7-3/7-3-4-session-isolation.js
 *
 * 테스트:
 *   curl localhost:3000/login
 *   # Set-Cookie 헤더의 sid 값을 복사
 *   curl -b "sid=<복사한 값>" localhost:3000/profile
 *   # 여러 번 호출하면 워커에 따라 401이 발생한다
 */

import cluster from 'node:cluster'
import http from 'node:http'
import { randomUUID } from 'node:crypto'

const sessions = new Map()

if (cluster.isPrimary) {
  cluster.fork()
  cluster.fork()
} else {
  http
    .createServer((req, res) => {
      if (req.url === '/login') {
        const sid = randomUUID()
        sessions.set(sid, { user: 'kim', worker: cluster.worker.id })
        res.setHeader('Set-Cookie', `sid=${sid}`)
        res.end(`로그인 성공 (워커 ${cluster.worker.id})\n`)
      } else if (req.url === '/profile') {
        const sid = req.headers.cookie?.split('=')[1]
        const session = sessions.get(sid)
        if (session) {
          res.end(`세션 발견: ${JSON.stringify(session)} (워커 ${cluster.worker.id})\n`)
        } else {
          res.statusCode = 401
          res.end(`세션 없음 (워커 ${cluster.worker.id})\n`)
        }
      }
    })
    .listen(3000)
}
