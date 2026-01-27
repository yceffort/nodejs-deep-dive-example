/**
 * 예제 1.4.31 불완전한 nextTick 폴리필
 * 실행: node examples/part1/1-4/1-4-4-nexttick-polyfill.js
 */
// examples/part1/1-4/1-4-4-nexttick-polyfill.js
// 브라우저용 폴리필 (완벽하지 않음)
if (typeof process === 'undefined' || !process.nextTick) {
  globalThis.process = {
    nextTick: (fn, ...args) => {
      queueMicrotask(() => fn(...args))
    }
  }
}
