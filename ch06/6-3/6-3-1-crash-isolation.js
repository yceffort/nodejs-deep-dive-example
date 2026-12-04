/**
 * 예제 6.3.2: 자식 프로세스의 장애 격리
 *
 * 자식 프로세스가 크래시하더라도 부모 프로세스에는 영향이 없음을 보여준다.
 * 자식 프로세스에서 처리되지 않은 에러가 발생하면 자식만 종료되고,
 * 부모는 exit 이벤트를 수신하여 정상적으로 실행을 계속한다.
 *
 * 실행: node 6-3-1-crash-isolation.js
 */
import { fork } from 'node:child_process'
import { join } from 'node:path'

console.log(`부모 PID: ${process.pid}`)

const child = fork(join(import.meta.dirname, '6-3-1-crash-child.js'))

child.on('exit', (code, signal) => {
  console.log(`자식 프로세스 종료: code: ${code}, signal: ${signal}`)
  console.log('부모 프로세스는 정상 동작 중')
})
