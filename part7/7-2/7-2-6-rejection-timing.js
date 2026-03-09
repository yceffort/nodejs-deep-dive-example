/**
 * 예제 7.38 unhandledRejection의 발생 조건과 타이밍
 *
 * 동기적으로 .catch()를 추가하면 unhandledRejection이 발생하지 않고,
 * 핸들러 없이 방치하면 동기 코드 완료 후 이벤트가 발생한다.
 *
 * 실행: node examples/part7/7-2/7-2-6-rejection-timing.js
 */

process.on('unhandledRejection', (reason) => {
  console.log(`[unhandledRejection] ${reason.message}`);
});

// 경우 1: 동기적으로 .catch() 추가 → unhandledRejection 발생하지 않음
const p1 = Promise.reject(new Error('즉시 처리'));
p1.catch((err) => console.log(`[catch] ${err.message}`));

// 경우 2: .catch() 없음 → unhandledRejection 발생
Promise.reject(new Error('미처리 거부'));

console.log('[동기 코드 끝]');
