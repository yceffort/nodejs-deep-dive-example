/**
 * 예제 2.2.29 모듈의 바인딩들
 * 실행: node examples/part2/2-2/2-2-29-module-bindings-counter.mjs
 */
// examples/part2/2-2/2-2-29-module-bindings-counter.mjs
// 2-2-29-module-bindings-counter.mjs
export let count = 0
export function increment() {
  count++
}

const SECRET = 'internal'  // 내보내지 않음
