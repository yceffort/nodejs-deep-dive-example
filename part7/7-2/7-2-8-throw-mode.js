/**
 * 예제 7.2.8 --unhandled-rejections=throw 모드에서의 전환
 *
 * unhandledRejection 리스너가 없으면, throw 모드(기본값)에서
 * 미처리 Promise 거부가 uncaughtException으로 전환된다.
 * 이때 origin은 'unhandledRejection'이다.
 *
 * 실행: node examples/part7/7-2/7-2-8-throw-mode.js
 */

// unhandledRejection 리스너 없음. 의도적
process.on('uncaughtException', (err, origin) => {
  console.error(`[uncaughtException] origin=${origin}, message=${err.message}`);
});

Promise.reject(new Error('throw 모드 테스트'));
