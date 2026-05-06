/**
 * 예제 7.2.10 에러를 삼키는 리스너 안티패턴
 *
 * 두 이벤트의 리스너가 에러를 로깅만 하고 프로세스를 종료하지 않으면,
 * 오염된 상태에서 후속 에러가 계속 발생한다.
 *
 * 실행: node examples/part7/7-2/7-2-10-swallowing-errors.js
 */

process.on('uncaughtException', (err) => {
  console.error(`[삼킨 에러] ${err.message}`);
  // process.exit() 없음. 프로세스를 살려둔다
});

process.on('unhandledRejection', (reason) => {
  console.error(`[삼킨 거부] ${reason.message}`);
  // 아무 조치 없음
});

// 첫 번째: 동기 예외
setTimeout(() => {
  throw new Error('첫 번째 에러');
}, 100);

// 두 번째: 또 다른 동기 예외. 프로세스가 살아있으므로 계속 발생
setTimeout(() => {
  throw new Error('두 번째 에러');
}, 200);

// 세 번째: Promise 거부
setTimeout(() => {
  Promise.reject(new Error('세 번째 거부'));
}, 300);

setTimeout(() => {
  console.log('모든 에러를 삼키고 프로세스가 살아 있다');
}, 400);
