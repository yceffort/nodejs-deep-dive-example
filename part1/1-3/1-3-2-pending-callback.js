/**
 * pending callbacks phase에서 TCP 에러 처리 확인 예제
 *
 * 실행: node examples/part1/1-3/1-3-2-pending-callback.js
 */
// examples/part1/1-3/1-3-2-pending-callback.js
const net = require('net')

const client = net.connect({ port: 59999 }, () => {
  console.log('연결됨')
})

client.on('error', (err) => {
  console.log('에러 발생 (pending callbacks phase에서 실행):', err.code)
})

console.log('소켓 생성 완료')
