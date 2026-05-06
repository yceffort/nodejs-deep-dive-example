/**
 * 예제 7.2.7 unhandledRejection과 rejectionHandled의 쌍
 *
 * 미처리 거부가 발생한 후 나중에 핸들러를 추가하면,
 * rejectionHandled 이벤트가 발생한다.
 *
 * 실행: node examples/part7/7-2/7-2-7-rejection-handled.js
 */

const unhandled = new Map();

process.on('unhandledRejection', (reason, promise) => {
  console.log(`[unhandledRejection] ${reason.message}`);
  unhandled.set(promise, reason);
});

process.on('rejectionHandled', (promise) => {
  console.log(`[rejectionHandled] ${unhandled.get(promise).message}`);
  unhandled.delete(promise);
});

// 핸들러 없이 거부
const p = Promise.reject(new Error('지연 처리'));

// 1초 후 핸들러 추가
setTimeout(() => {
  p.catch((err) => console.log(`[catch] ${err.message}`));
}, 1000);

setTimeout(() => {
  console.log(`미처리 거부 수: ${unhandled.size}`);
}, 2000);
