/**
 * 예제 1.4.23 플랫폼별 분기 코드의 문제
 * 실행: node examples/ch01/1-4/1-4-4-platform-branching.js
 */
// examples/ch01/1-4/1-4-4-platform-branching.js
// 플랫폼별 분기가 필요한 코드
function deferMicrotask(fn) {
  if (typeof process !== 'undefined' && process.nextTick) {
    process.nextTick(fn)  // Node.js
  } else {
    Promise.resolve().then(fn)  // 브라우저
  }
}
