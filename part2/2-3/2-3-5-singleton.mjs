/**
 * 예제 2.3.5 모듈 스코프를 활용한 싱글톤 구현
 *
 * 모듈 스코프의 변수는 모듈이 한 번만 로드되므로 자연스럽게 싱글톤이 된다.
 * 단, 이는 하나의 모듈 시스템 내에서만 보장된다.
 *
 * 실행: node examples/part2/2-3/2-3-5-singleton.mjs
 */

let instance = null

export function getInstance() {
  if (!instance) {
    instance = {
      id: Math.random(),
      createdAt: new Date()
    }
    console.log('새 인스턴스 생성:', instance.id)
  }
  return instance
}

// 테스트
if (import.meta.url === `file://${process.argv[1]}`) {
  const a = getInstance()
  const b = getInstance()
  console.log('a === b:', a === b) // true
  console.log('같은 id:', a.id === b.id) // true
}
