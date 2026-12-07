/**
 * 예제 8.3.4: JSON 직렬화 병목 시나리오
 *
 * 50,000개의 히스토리 항목을 매 요청마다 JSON.stringify()로 직렬화하는 HTTP 서버.
 * --cpu-prof로 프로파일링하면 JSON.stringify가 병목으로 드러난다.
 *
 * 실행: node --cpu-prof --cpu-prof-dir=./profiles examples/ch08/8-3/8-3-4-json-bottleneck.js
 */

import { createServer } from 'node:http'

function buildResponse(userId) {
  const userData = {
    id: userId,
    history: Array.from({ length: 50_000 }, (_, i) => ({
      action: `action-${i}`,
      timestamp: Date.now() - i * 1000,
      metadata: { source: 'api', version: 2, tags: ['a', 'b', 'c'] },
    })),
  }

  return JSON.stringify(userData)
}

const server = createServer((req, res) => {
  const userId = req.url.slice(1) || 'default' // 프로파일링 시나리오용 단순화
  const body = buildResponse(userId)
  res.writeHead(200, { 'Content-Type': 'application/json' })
  res.end(body)
})

server.listen(3000, () => console.log('listening on :3000'))

// --cpu-prof는 프로세스가 정상 종료할 때 프로파일을 기록한다
process.on('SIGINT', () => process.exit(0))
