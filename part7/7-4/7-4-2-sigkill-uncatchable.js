/**
 * 예제 7.4.2.2 SIGKILL 핸들러가 호출되지 않는 것을 확인하는 코드
 * 실행: node examples/part7/7-4/7-4-2-sigkill-uncatchable.js
 *
 * SIGKILL은 커널이 직접 처리하므로 핸들러 등록이 불가능하다.
 * 다른 터미널에서 kill -9 <PID>를 실행하면 프로세스가 즉시 종료된다.
 */

process.on('SIGKILL', () => {
  // 이 코드는 절대 실행되지 않는다
  console.log('SIGKILL 수신 — 이 메시지는 출력되지 않는다');
});

process.on('exit', (code) => {
  // SIGKILL로 종료되면 이 콜백도 실행되지 않는다
  console.log(`exit 이벤트: code=${code}`);
});

console.log(`PID: ${process.pid}`);
console.log('다른 터미널에서 kill -9 명령을 실행하라\n');

setInterval(() => {
  console.log(`[${new Date().toISOString()}] 실행 중...`);
}, 2000);
