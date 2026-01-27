/**
 * beforeExit와 exit 이벤트 흐름 확인 예제
 *
 * 실행: node examples/part1/1-3/1-3-4-lifecycle.js
 */
// examples/part1/1-3/1-3-4-lifecycle.js
console.log('1. 스크립트 시작')

process.on('exit', (code) => {
  console.log(`5. exit 이벤트 (code: ${code})`)
})

process.on('beforeExit', (code) => {
  console.log(`4. beforeExit 이벤트 (code: ${code})`)
  // 여기서 새 비동기 작업을 예약하면 프로세스가 계속됨
})

setTimeout(() => {
  console.log('3. 타이머 콜백')
}, 100)

console.log('2. 타이머 예약 완료')
