/**
 * 예제 2.2.43 모듈 평가 캐싱
 * 실행: node examples/part2/2-2/2-2-43-evaluation-cache-app.mjs
 */
// examples/part2/2-2/2-2-43-evaluation-cache-counter.mjs
// 2-2-43-evaluation-cache-counter.mjs
console.log('counter.js 평가됨')
export let count = 0
export function increment() { count++ }
