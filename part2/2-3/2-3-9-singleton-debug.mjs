/**
 * 예제 2.3.9 싱글톤 중복 진단 코드
 *
 * 싱글톤이 중복 생성되는 문제를 진단하기 위해
 * 인스턴스 생성 시 고유 ID와 호출 스택을 출력한다.
 *
 * 실행: node examples/part2/2-3/2-3-9-singleton-debug.mjs
 */

let instance = null
const instanceId = `singleton-${Date.now()}-${Math.random().toString(36).slice(2)}`

export function getInstance() {
  if (!instance) {
    instance = { id: instanceId }
    console.warn(`[SINGLETON] 새 인스턴스 생성: ${instanceId}`)
    console.trace() // 호출 스택 출력
  }
  return instance
}

export function getInstanceId() {
  return instanceId
}

// 테스트
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('=== 첫 번째 호출 ===')
  const a = getInstance()

  console.log('\n=== 두 번째 호출 ===')
  const b = getInstance()

  console.log('\n=== 결과 ===')
  console.log('인스턴스 ID:', getInstanceId())
  console.log('a === b:', a === b)
}
