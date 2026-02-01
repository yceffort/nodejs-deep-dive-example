/**
 * 예제 2.3.52 레거시 호환 API 제공
 * 실행: node examples/part2/2-3/2-3-52-my-singleton.mjs
 */
// my-singleton.mjs
let defaultInstance = null

export function createInstance(options = {}) {
  return {
    id: Math.random(),
    options,
    // ...
  }
}

// 레거시 호환용 - 단, Dual Package Hazard 주의 필요
export function getInstance(options = {}) {
  console.warn('getInstance()는 deprecated입니다. createInstance()를 사용하세요.')
  if (!defaultInstance) {
    defaultInstance = createInstance(options)
  }
  return defaultInstance
}