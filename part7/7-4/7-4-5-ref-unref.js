/**
 * 예제 7.4.3.3 unref()로 타이머가 프로세스 종료를 막지 않게 하기
 * 실행: node examples/part7/7-4/7-4-5-ref-unref.js
 *
 * unref()를 호출하면 해당 핸들이 이벤트 루프의 참조 카운트에서 제외된다.
 * unref된 핸들만 남으면 이벤트 루프가 종료되고 프로세스도 끝난다.
 */

// Case 1: ref된 타이머 — 프로세스가 종료되지 않는다
// const timer = setTimeout(() => console.log('타이머 실행'), 5000);
// console.log('5초 동안 프로세스가 유지된다');

// Case 2: unref된 타이머 — 다른 활성 핸들이 없으면 즉시 종료
const timer = setTimeout(() => {
  console.log('이 메시지는 출력되지 않는다');
}, 5000);
timer.unref();

console.log('unref() 호출 — 다른 활성 핸들이 없으므로 프로세스가 바로 종료된다');
