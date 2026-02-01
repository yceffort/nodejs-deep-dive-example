/**
 * 예제 2.3.12 싱글톤 중복 진단 코드
 * 실행: node examples/part2/2-3/2-3-12-singleton-duplicate-diagnostic.mjs
 */
// 진단을 위한 싱글톤 구현
let instance = null
const instanceId = `singleton-${Date.now()}-${Math.random().toString(36).slice(2)}`

export function getInstance() {
  if (!instance) {
    instance = { id: instanceId }
    console.warn(`[SINGLETON] 새 인스턴스 생성: ${instanceId}`)
    console.trace()  // 호출 스택 출력
  }
  return instance
}

export function getInstanceId() {
  return instanceId
}