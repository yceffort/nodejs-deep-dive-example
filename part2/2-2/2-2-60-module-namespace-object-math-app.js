/**
 * 예제 2.2.60 모듈 네임스페이스 객체 구조
 * 실행: node examples/part2/2-2/2-2-60-module-namespace-object-math-app.js
 */
// examples/part2/2-2/2-2-60-module-namespace-object-math-app.js
// 2-2-60-module-namespace-object-math-app.js
const math = await import('./2-2-60-module-namespace-object-math-app.mjs')

console.log(math.PI)           // 3.14159
console.log(math.add(1, 2))    // 3
console.log(math.default(2, 3)) // 6 - default export는 default 속성

// 구조 분해 할당으로 추출
const { PI, add, default: multiply } = await import('./2-2-60-module-namespace-object-math-app.mjs')
