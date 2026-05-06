/**
 * 예제 7.3.1 워커 수명 주기 이벤트 로깅
 *
 * cluster 워커의 fork, online, listening, disconnect, exit
 * 이벤트 흐름을 콘솔에 출력한다.
 *
 * 실행: node examples/part7/7-3/7-3-1-worker-lifecycle-events.js
 */

import cluster from 'node:cluster'
import http from 'node:http'

if (cluster.isPrimary) {
  cluster.on('fork', (worker) => {
    console.log(`[fork] 워커 ${worker.id} 생성됨`)
  })

  cluster.on('online', (worker) => {
    console.log(`[online] 워커 ${worker.id} 준비 완료`)
  })

  cluster.on('listening', (worker, address) => {
    console.log(`[listening] 워커 ${worker.id}: ${address.port}번 포트`)
  })

  cluster.on('disconnect', (worker) => {
    console.log(`[disconnect] 워커 ${worker.id} IPC 종료`)
  })

  cluster.on('exit', (worker, code, signal) => {
    console.log(`[exit] 워커 ${worker.id} 종료 (code: ${code}, signal: ${signal})`)
  })

  const worker = cluster.fork()

  // 3초 후 정상 종료
  setTimeout(() => worker.disconnect(), 3000)
} else {
  http
    .createServer((req, res) => {
      res.end(`워커 ${cluster.worker.id} 응답\n`)
    })
    .listen(3000)
}
