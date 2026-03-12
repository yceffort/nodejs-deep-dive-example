/**
 * 예제 7.4.2.1 시그널 핸들러 등록과 기본 동작 억제
 * 실행: node examples/part7/7-4/7-4-1-sigint-handler.js
 *
 * SIGINT 핸들러를 등록하면 Ctrl+C의 기본 동작(종료)이 억제된다.
 * SIGTERM 핸들러에서는 정리 후 명시적으로 process.exit()를 호출한다.
 */

console.log(`PID: ${process.pid}`);
console.log('Ctrl+C를 눌러도 프로세스가 종료되지 않는다');
console.log('다른 터미널에서 kill -TERM 또는 kill -9로 종료할 것\n');

// SIGINT 핸들러를 등록하면 기본 동작(종료)이 억제된다
process.on('SIGINT', () => {
  console.log('[SIGINT] Ctrl+C 수신 — 하지만 프로세스는 계속 실행된다');
});

// SIGTERM 핸들러에서는 정리 후 명시적으로 종료한다
process.on('SIGTERM', () => {
  console.log('[SIGTERM] 종료 요청 수신');
  console.log('[SIGTERM] 정리 작업 후 명시적으로 종료한다');
  process.exit(0);
});

setInterval(() => {
  console.log(`[${new Date().toISOString()}] 실행 중...`);
}, 3000);
