/**
 * 예제 6.3.7: JSON과 advanced 직렬화 비교
 *
 * 같은 데이터를 JSON 직렬화와 V8 advanced 직렬화로 전송하여
 * 수신 측에서 타입이 어떻게 보존되는지 비교한다.
 *
 * 실행: node 6-3-3-serialization.js
 */
import { fork } from 'node:child_process'
import { join } from 'node:path'

const childPath = join(import.meta.dirname, '6-3-3-serial-child.js')
const data = {
  date: new Date('2025-01-01'),
  map: new Map([['key', 'value']]),
  set: new Set([1, 2, 3]),
}

// JSON 직렬화 (기본)
const c1 = fork(childPath)
c1.send({ mode: 'json', data })
c1.on('exit', () => {
  // advanced 직렬화
  const c2 = fork(childPath, [], { serialization: 'advanced' })
  c2.send({ mode: 'advanced', data })
})
