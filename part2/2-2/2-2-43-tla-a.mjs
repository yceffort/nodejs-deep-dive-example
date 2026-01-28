/**
 * 예제 2.2.43 형제 모듈의 병렬 TLA 평가
 * 실행: node examples/part2/2-2/2-2-43-tla-app.mjs
 */
// examples/part2/2-2/2-2-43-tla-a.mjs
// 2-2-43-tla-a.mjs
console.log('a.js 시작')
await new Promise(r => setTimeout(r, 1000))
console.log('a.js 완료')
export const a = 'A'
