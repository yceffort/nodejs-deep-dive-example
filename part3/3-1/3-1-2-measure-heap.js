/**
 * 예제 3.2 힙 메모리 톱니 패턴 측정
 * 실행: node examples/part3/3-1/3-1-2-measure-heap.js
 */

const v8 = require('v8');

const measurements = [];
const startTime = Date.now();

function getHeapUsedMB() {
  const stats = v8.getHeapStatistics();
  return Math.round(stats.used_heap_size / 1024 / 1024);
}

function createGarbage() {
  const arr = [];
  for (let i = 0; i < 100000; i++) {
    arr.push({ index: i, data: new Array(50).fill(i) });
  }
  return arr;
}

let data = null;
let cycle = 0;

function runCycle() {
  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  const heapMB = getHeapUsedMB();
  measurements.push({ time: parseFloat(elapsed), heap: heapMB });

  if (cycle % 3 === 0) {
    data = createGarbage();
  } else if (cycle % 3 === 2) {
    data = null;
  }

  cycle++;

  if (cycle <= 30) {
    setTimeout(runCycle, 200);
  } else {
    console.log(JSON.stringify(measurements));
  }
}

runCycle();
