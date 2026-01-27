/**
 * close 이벤트 처리 단계 확인 예제
 *
 * 실행: node examples/part1/1-3/1-3-2-close-callbacks.js
 */
// examples/part1/1-3/1-3-2-close-callbacks.js
const net = require('net')

const server = net.createServer((socket) => {
  console.log('클라이언트 연결됨')

  socket.on('close', () => {
    // 이 콜백은 close callbacks phase가 아닌
    // poll phase에서 실행된다
    console.log('close 이벤트 발생')
  })

  socket.destroy()
})

server.listen(3000, () => {
  const client = net.connect({ port: 3000 })
  client.on('error', () => {})

  setTimeout(() => {
    server.close()
  }, 100)
})
