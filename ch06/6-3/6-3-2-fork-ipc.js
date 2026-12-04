/**
 * 예제 6.3.5: fork()의 IPC 통신
 *
 * fork()는 새로운 Node.js 프로세스를 생성하고 자동으로 IPC 채널을 연다.
 * parent.send()와 child.on('message')로 양방향 메시지를 주고받을 수 있다.
 * execArgv로 자식 프로세스의 V8 옵션을 독립적으로 설정할 수 있다.
 *
 * 실행: node 6-3-2-fork-ipc.js
 */
import { fork } from 'node:child_process'
import { join } from 'node:path'

const child = fork(join(import.meta.dirname, '6-3-2-fork-child.js'), [], {
  execArgv: ['--max-old-space-size=128']
})

child.send({ type: 'sum', numbers: [1, 2, 3, 4, 5] })

child.on('message', (msg) => {
  console.log(`결과: ${msg.result}`) // 결과: 15
  child.disconnect() // IPC 채널 종료
})
