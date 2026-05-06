/**
 * 예제 7.3.3 disconnect 후 타임아웃으로 강제 종료하는 패턴
 *
 * worker.disconnect()로 정상 종료를 시도하고,
 * 5초 내에 종료되지 않으면 worker.kill()로 강제 종료한다.
 *
 * 실행: node examples/part7/7-3/7-3-3-graceful-disconnect.js
 *
 * 주석 처리된 setInterval을 활성화하면 disconnect() 후에도
 * 프로세스가 종료되지 않는 것을 확인할 수 있다.
 */

import cluster from 'node:cluster'
import http from 'node:http'

if (cluster.isPrimary) {
  const worker = cluster.fork()

  setTimeout(() => {
    console.log('워커 정상 종료 시작')
    const timeout = setTimeout(() => {
      console.error('타임아웃: 워커 강제 종료')
      worker.kill()
    }, 5000)

    worker.on('exit', () => clearTimeout(timeout))
    worker.disconnect()
  }, 3000)
} else {
  http
    .createServer((req, res) => {
      res.end('hello\n')
    })
    .listen(3000)

  // 아래 주석을 해제하면 disconnect() 후에도 프로세스가 종료되지 않는다.
  // 타이머가 이벤트 루프를 활성 상태로 유지하기 때문이다.
  // setInterval(() => console.log('tick'), 1000)
}
