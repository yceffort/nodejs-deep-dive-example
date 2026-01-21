/**
 * 예제 3.10 힙과 외부 메모리를 함께 모니터링하는 코드
 * 실행: node examples/part3/3-2/3-2-10-memory-monitor.js
 */

setInterval(() => {
  const mem = process.memoryUsage();
  const heapUsed = Math.round(mem.heapUsed / 1024 / 1024);
  const external = Math.round(mem.external / 1024 / 1024);
  const rss = Math.round(mem.rss / 1024 / 1024);

  console.log(`힙: ${heapUsed}MB | 외부: ${external}MB | RSS: ${rss}MB`);

  // RSS와 힙+외부 메모리의 차이가 크면 다른 네이티브 할당이 있을 수 있다
  const unaccounted = rss - heapUsed - external;
  if (unaccounted > 100) {
    console.warn(`⚠️ 추적되지 않는 메모리: ${unaccounted}MB`);
  }
}, 5000);

// 테스트를 위해 일부 Buffer 할당
const buffers = [];
let count = 0;

const allocInterval = setInterval(() => {
  buffers.push(Buffer.alloc(10 * 1024 * 1024)); // 10MB씩 추가
  count++;
  console.log(`Buffer ${count}개 할당됨`);

  if (count >= 5) {
    clearInterval(allocInterval);
    console.log('할당 완료. 모니터링 계속...');
  }
}, 2000);
