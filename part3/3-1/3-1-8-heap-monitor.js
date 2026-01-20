/**
 * 예제 3.8 힙 사용량 모니터링
 * 실행: node examples/part3/3-1/3-1-8-heap-monitor.js
 */

const v8 = require('v8');

let intervalCount = 0;
const maxIntervals = 3;

const intervalId = setInterval(() => {
  const stats = v8.getHeapStatistics();
  const usedMB = Math.round(stats.used_heap_size / 1024 / 1024);
  const limitMB = Math.round(stats.heap_size_limit / 1024 / 1024);
  const percent = Math.round((stats.used_heap_size / stats.heap_size_limit) * 100);

  console.log(`힙 사용량: ${usedMB}MB / ${limitMB}MB (${percent}%)`);

  if (percent > 90) {
    console.warn(`⚠️ 힙 사용량 경고: ${usedMB}MB / ${limitMB}MB (${percent}%)`);
  }

  intervalCount++;
  if (intervalCount >= maxIntervals) {
    clearInterval(intervalId);
    console.log('모니터링 종료');
  }
}, 10000);

console.log('힙 모니터링 시작 (10초 간격, 3회)');
