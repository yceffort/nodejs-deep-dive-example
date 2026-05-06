/**
 * 예제 7.3.5 SIGUSR2 시그널로 워커를 순차 교체하는 패턴
 *
 * 새 워커가 listening 상태가 된 뒤 기존 워커를 disconnect()한다.
 * listening은 포트 준비만 뜻하므로 애플리케이션 준비 상태 검증은 별도로 필요하다.
 *
 * 실행: node examples/part7/7-3/7-3-5-rolling-restart.js
 * 교체: kill -USR2 <primary-pid>
 */

import cluster from 'node:cluster'
import http from 'node:http'
import { availableParallelism } from 'node:os'

if (cluster.isPrimary) {
  const workerCount = availableParallelism()
  for (let i = 0; i < workerCount; i++) cluster.fork()

  let restarting = false

  async function rollingRestart() {
    if (restarting) return
    restarting = true

    const workers = Object.values(cluster.workers)
    try {
      for (const worker of workers) {
        const newWorker = cluster.fork()
        await new Promise((resolve) => newWorker.once('listening', resolve))

        worker.disconnect()
        const timeout = setTimeout(() => worker.kill(), 5000)
        await new Promise((resolve) => worker.once('exit', resolve))
        clearTimeout(timeout)
        console.log(`워커 ${worker.id} -> ${newWorker.id} 교체 완료`)
      }
    } finally {
      restarting = false
    }
  }

  process.on('SIGUSR2', () => {
    console.log('순차 워커 교체 시작')
    rollingRestart().catch(console.error)
  })

  cluster.on('exit', (worker) => {
    if (!worker.exitedAfterDisconnect) cluster.fork()
  })
} else {
  http
    .createServer((req, res) => {
      res.end(`워커 ${process.pid}\n`)
    })
    .listen(3000)
}
