// examples/part8/8-6/8-6-2-session-basic.js
import { Session } from 'node:inspector/promises'

const session = new Session()

// 같은 프로세스의 Inspector 백엔드에 연결
session.connect()

// CDP 메시지 전송: Runtime.evaluate로 표현식 평가
const { result } = await session.post('Runtime.evaluate', {
  expression: '1 + 2',
  returnByValue: true,
})
console.log('결과:', result.result.value) // 결과: 3

// 알림(notification) 수신
session.on('Debugger.scriptParsed', (params) => {
  console.log('스크립트 파싱:', params.url)
})
await session.post('Debugger.enable')

session.disconnect()
