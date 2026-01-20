/**
 * 예제 3.1 GC로 인한 이벤트 루프 정지 관찰
 * 실행: node --expose-gc examples/part3/3-1/3-1-1-gc-pause.js
 */

const startTime = Date.now();

function logElapsed(label) {
  console.log(`[${Date.now() - startTime}ms] ${label}`);
}

function fillHeap() {
  const arr = [];
  for (let i = 0; i < 1000000; i++) {
    arr.push({ index: i, data: new Array(100).fill(i) });
  }
  return arr;
}

logElapsed('객체 생성 시작');
const data = fillHeap();
logElapsed('객체 생성 완료');

data.length = 0;

logElapsed('GC 호출 직전');
const gcStart = Date.now();
gc();
const gcDuration = Date.now() - gcStart;
logElapsed(`GC 완료 (소요 시간: ${gcDuration}ms)`);

setTimeout(() => {
  logElapsed('타이머 콜백 실행');
}, 0);
