/**
 * 예제 7.4.3.2 'beforeExit'와 'exit' 이벤트의 동작 차이
 * 실행: node examples/part7/7-4/7-4-4-before-exit-exit.js
 *
 * 'beforeExit'에서 비동기 작업을 예약하면 이벤트 루프가 다시 시작된다.
 * 'exit'에서는 동기 코드만 실행 가능하며, setTimeout은 무시된다.
 */

let beforeExitCount = 0;

process.on('beforeExit', (code) => {
  beforeExitCount++;
  console.log(`[beforeExit #${beforeExitCount}] code=${code}`);

  if (beforeExitCount < 3) {
    // 비동기 작업을 예약하면 이벤트 루프가 다시 시작된다
    setTimeout(() => {
      console.log(`[setTimeout] beforeExit #${beforeExitCount}에서 예약된 작업`);
    }, 100);
  }
  // beforeExitCount가 3 이상이면 아무것도 예약하지 않으므로 프로세스가 종료된다
});

process.on('exit', (code) => {
  console.log(`[exit] code=${code} — 동기 코드만 실행 가능`);
  // 여기서 setTimeout을 호출해도 실행되지 않는다
  setTimeout(() => console.log('이 메시지는 출력되지 않는다'), 0);
});

console.log('메인 코드 실행 완료 — 이벤트 루프가 비면 beforeExit 발생');
