/**
 * 예제 7.3.2 비정상 종료 시 워커 자동 재시작 패턴
 *
 * worker.exitedAfterDisconnect를 확인하여 의도된 종료와
 * 비정상 종료를 구분하고, 비정상 종료 시에만 새 워커를 생성한다.
 *
 * 실행: node examples/part7/7-3/7-3-2-auto-restart.js
 */

import cluster from 'node:cluster'
import http from 'node:http'
import { availableParallelism } from 'node:os'

if (cluster.isPrimary) {
  const workerCount = availableParallelism()
  console.log(`Primary ${process.pid}: 워커 ${workerCount}개 시작`)

  for (let i = 0; i < workerCount; i++) {
    cluster.fork()
  }

  cluster.on('exit', (worker, code, signal) => {
    if (worker.exitedAfterDisconnect) {
      console.log(`워커 ${worker.id}: 정상 종료`)
      return // 의도된 종료: 재시작하지 않음
    }

    console.error(`워커 ${worker.id}: 비정상 종료 (code: ${code}, signal: ${signal})`)
    console.log('새 워커를 생성합니다')
    cluster.fork()
  })
} else {
  http
    .createServer((req, res) => {
      res.end(`워커 ${process.pid} 응답\n`)
    })
    .listen(3000)
}
