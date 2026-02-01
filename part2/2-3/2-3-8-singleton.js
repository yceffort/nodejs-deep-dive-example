/**
 * 예제 2.3.8 모듈 스코프를 활용한 싱글톤 구현
 * 실행: node examples/part2/2-3/2-3-8-singleton.js
 */
// singleton.js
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