/**
 * 예제 7.5.4.1 / 7.5.4.2 Cluster 환경의 Graceful Shutdown
 * 실행: node examples/part7/7-5/7-5-5-cluster-shutdown.js
 *
 * primary가 SIGTERM을 수신하면 모든 워커에 disconnect()를 호출하고,
 * 각 워커는 'disconnect' 이벤트에서 리소스를 정리한 뒤 자연 종료된다.
 * 유예 시간 내에 종료되지 않는 워커는 SIGKILL로 강제 종료한다.
 */

import cluster from 'node:cluster'
import http from 'node:http'
import { availableParallelism } from 'node:os'

if (cluster.isPrimary) {
  const WORKER_GRACE_MS = 8_000
  const workerCount = Math.min(availableParallelism(), 2) // 데모용: 2개로 제한

  for (let i = 0; i < workerCount; i++) cluster.fork()

  cluster.on('listening', (worker, address) => {
    console.log(`[primary] 워커 ${worker.process.pid} 시작: :${address.port}`)
  })

  let isShuttingDown = false

  function shutdownAll() {
    if (isShuttingDown) return
    isShuttingDown = true

    console.log('[primary] 모든 워커 종료 시작')
    let exited = 0

    for (const id in cluster.workers) {
      const worker = cluster.workers[id]
      worker.disconnect()

      // 워커별 강제 종료 타이머
      const timer = setTimeout(() => {
        console.log(`[primary] 워커 ${worker.process.pid} 강제 종료`)
        worker.kill('SIGKILL')
      }, WORKER_GRACE_MS)
      timer.unref()

      worker.on('exit', (code, signal) => {
        clearTimeout(timer)
        exited++
        console.log(
          `[primary] 워커 ${worker.process.pid} 종료 ` +
          `(code=${code}, signal=${signal}) [${exited}/${workerCount}]`
        )
        if (exited === workerCount) {
          console.log('[primary] 모든 워커 종료: primary 종료')
          process.exit(0)
        }
      })
    }
  }

  process.on('SIGTERM', shutdownAll)
  process.on('SIGINT', shutdownAll)
} else {
  // 워커
  // 외부 리소스 (실제 환경에서는 pg.Pool, ioredis 등)
  const pool = {
    end() {
      return Promise.resolve()
    },
  }
  const redis = {
    quit() {
      return Promise.resolve()
    },
  }

  const server = http.createServer((req, res) => {
    if (req.url === '/slow') {
      setTimeout(() => res.end('완료\n'), 10_000)
      return
    }
    res.end(`OK from ${process.pid}\n`)
  })

  server.listen(3000)

  process.on('disconnect', async () => {
    // disconnect 시점에 서버 핸들은 이미 닫혀 있다
    console.log(`[워커 ${process.pid}] 리소스 정리 시작`)
    await Promise.allSettled([pool.end(), redis.quit()])
    console.log(`[워커 ${process.pid}] 정리 완료`)
    // 모든 ref된 핸들이 해제되면 이벤트 루프가 자연 종료된다
  })
}
