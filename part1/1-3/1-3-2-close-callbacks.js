// examples/part1/1-3/1-3-2-close-callbacks.js
const net = require('net')

const server = net.createServer((socket) => {
  console.log('클라이언트 연결됨')

  socket.on('close', () => {
    console.log('close 이벤트 발생 (close callbacks phase)')
  })

  // 연결 후 즉시 강제 종료
  socket.destroy()
})

server.listen(3000, () => {
  // 테스트를 위해 자체 연결
  const client = net.connect({ port: 3000 })
  client.on('error', () => {}) // 에러 무시

  setTimeout(() => {
    server.close()
  }, 100)
})
