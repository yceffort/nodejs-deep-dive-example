/**
 * 예제 6.3.11: exit과 close 이벤트의 발생 순서와 데이터 수집 차이
 *
 * 대량의 출력을 생성하는 자식 프로세스에서
 * exit 시점과 close 시점의 데이터 수집량 차이를 보여준다.
 *
 * 실행: node 6-3-5-exit-vs-close.js
 */
import { spawn } from 'node:child_process'

// 대량의 출력을 생성하는 자식 프로세스
const child = spawn(process.execPath, ['-e', `
  for (let i = 0; i < 10000; i++) console.log('line-' + i)
`])

let lines = 0
child.stdout.on('data', (chunk) => {
  lines += chunk.toString().split('\n').filter(Boolean).length
})

// exit: 프로세스는 종료됐지만, 파이프에 아직 데이터가 남아있을 수 있다
child.on('exit', (code) => {
  console.log(`[exit]  code: ${code}, 수집된 줄: ${lines}`)
})

// close: stdio 스트림이 모두 닫힘. 모든 데이터 수신 완료가 보장된다
child.on('close', (code) => {
  console.log(`[close] code: ${code}, 수집된 줄: ${lines}`)
})
