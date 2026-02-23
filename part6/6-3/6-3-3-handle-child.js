/**
 * 6-3-3-handle-parent.js의 자식 프로세스
 *
 * 부모로부터 TCP 서버 핸들을 수신하여 연결을 수락한다.
 * 첫 번째 연결 처리 후 서버를 닫고 종료한다.
 */
process.on('message', (msg, server) => {
  if (!server) return
  server.on('connection', (socket) => {
    socket.end(`자식(PID ${process.pid})이 응답\n`)
    server.close()
    process.disconnect()
  })
  console.log(`자식(PID ${process.pid}): 포트 ${msg.port}에서 리스닝 — nc localhost ${msg.port}로 테스트`)
})
