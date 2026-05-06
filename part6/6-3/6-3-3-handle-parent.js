/**
 * 예제 6.3.6: 서버 핸들 전송으로 포트 공유
 *
 * 부모가 TCP 서버를 생성한 뒤, 서버 핸들을 자식 프로세스에게 전달한다.
 * 자식이 핸들을 이어받아 해당 포트에서 연결을 수락한다.
 * 이 패턴이 cluster 모듈의 primary와 worker 사이에서 쓰이는 내부 동작이다.
 *
 * 실행: node 6-3-3-handle-parent.js
 * 테스트: nc localhost <출력된 포트>
 */
import { fork } from 'node:child_process'
import { createServer } from 'node:net'
import { join } from 'node:path'

const server = createServer()
server.listen(0, () => {
  const { port } = server.address()
  const child = fork(join(import.meta.dirname, '6-3-3-handle-child.js'))
  child.send({ port }, server) // 두 번째 인자로 서버 핸들 전송
  server.close()
  console.log(`부모(PID ${process.pid}): 포트 ${port}의 서버 핸들을 자식에게 전달`)
})
