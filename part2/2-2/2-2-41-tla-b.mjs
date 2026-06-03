/**
 * 예제 2.2.41 형제 모듈의 병렬 TLA 평가
 * 실행: node examples/part2/2-2/2-2-41-tla-app.mjs
 */
// examples/part2/2-2/2-2-41-tla-b.mjs
// 2-2-41-tla-b.mjs
console.log('b.js 시작')
await new Promise(r => setTimeout(r, 1000))
console.log('b.js 완료')
export const b = 'B'
