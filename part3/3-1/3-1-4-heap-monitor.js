/**
 * 예제 3.4 힙 사용량 모니터링
 * 실행: node examples/part3/3-1/3-1-4-heap-monitor.js
 */

const v8 = require('v8');

let intervalCount = 0;
const maxIntervals = 3;

const intervalId = setInterval(() => {
  const stats = v8.getHeapStatistics();
  const usedMB = Math.round(stats.used_heap_size / 1024 / 1024);
  const totalMB = Math.round(stats.heap_size_limit / 1024 / 1024);
  const percent = Math.round((stats.used_heap_size / stats.heap_size_limit) * 100);

  console.log(`힙 사용량: ${usedMB}MB / ${totalMB}MB (${percent}%)`);

  if (percent > 80) {
    console.warn('⚠️ 힙 사용량이 80%를 초과했습니다.');
  }

  intervalCount++;
  if (intervalCount >= maxIntervals) {
    clearInterval(intervalId);
    console.log('모니터링 종료');
  }
}, 1000);
