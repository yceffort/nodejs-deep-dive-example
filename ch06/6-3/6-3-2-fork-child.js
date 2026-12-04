/**
 * 6-3-2-fork-ipc.js의 자식 프로세스
 *
 * 부모로부터 메시지를 수신하여 처리한 뒤 결과를 돌려보낸다.
 * IPC 채널이 닫히면 이벤트 루프에 활성 핸들이 없으므로 자연스럽게 종료된다.
 */
process.on('message', (msg) => {
  if (msg.type === 'sum') {
    const result = msg.numbers.reduce((a, b) => a + b, 0)
    process.send({ result })
  }
})
