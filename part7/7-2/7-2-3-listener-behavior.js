/**
 * 예제 7.2.3 uncaughtException 리스너 유무에 따른 동작 차이
 *
 * --with-listener 인자 없이 실행하면 프로세스가 종료되고,
 * --with-listener와 함께 실행하면 프로세스가 계속 살아 있다.
 *
 * 실행:
 *   node examples/part7/7-2/7-2-3-listener-behavior.js
 *   node examples/part7/7-2/7-2-3-listener-behavior.js --with-listener
 */

const hasListener = process.argv[2] === '--with-listener';

if (hasListener) {
  process.on('uncaughtException', (err) => {
    console.error(`[리스너] ${err.message}`);
    // 리스너가 있으므로 프로세스가 계속 실행된다
  });
}

setTimeout(() => {
  throw new Error('미처리 예외');
}, 100);

setTimeout(() => {
  console.log('이 메시지가 출력되면 프로세스가 살아 있는 것이다');
}, 200);
