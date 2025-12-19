const net = require('node:net')

function status(server) {
  return `listening: ${server.listening}, _handle: ${server._handle ? '활성' : 'null'}`
}

const server = net.createServer()
console.log('1. 생성 직후:', status(server))

server.listen(8080, () => {
  console.log('2. listen 후:', status(server))
  server.close(() => {
    console.log('3. close 후:', status(server))
  })
})
