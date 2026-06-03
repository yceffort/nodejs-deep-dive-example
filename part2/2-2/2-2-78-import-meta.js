/**
 * 예제 2.2.78 import.meta의 주요 프로퍼티
 * 실행: node examples/part2/2-2/2-2-78-import-meta.js
 */
// examples/part2/2-2/2-2-78-import-meta.js
// Node.js에서 제공되는 추가 프로퍼티
console.log(import.meta.url)      // 'file:///...'
console.log(import.meta.filename) // '/...'
console.log(import.meta.dirname)  // '/...'
console.log(import.meta.resolve)  // [Function: resolve]

// 사용자 정의 로더를 통해 확장 가능
// 예: import.meta.env (Vite), import.meta.hot (HMR)
