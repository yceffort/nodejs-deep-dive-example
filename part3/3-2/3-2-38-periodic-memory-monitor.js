/**
 * 예제 3.38 메모리 사용량 주기적 모니터링
 * 실행: node examples/part3/3-2/3-2-38-periodic-memory-monitor.js
 */

function monitorMemory(intervalMs = 1000) {
  const startTime = Date.now();

  return setInterval(() => {
    const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
    const mem = process.memoryUsage();

    const stats = {
      time: `${elapsed}s`,
      heapUsed: `${Math.round(mem.heapUsed / 1024 / 1024)}MB`,
      external: `${Math.round(mem.external / 1024 / 1024)}MB`,
      arrayBuffers: `${Math.round(mem.arrayBuffers / 1024 / 1024)}MB`,
      rss: `${Math.round(mem.rss / 1024 / 1024)}MB`,
      // RSS에서 힙과 external 추정치를 뺀 "기타" 영역
      other: `${Math.round((mem.rss - mem.heapUsed - mem.external) / 1024 / 1024)}MB`
    };

    console.log(stats);
  }, intervalMs);
}

const monitor = monitorMemory(2000);

// 10초 후 모니터링 중단
setTimeout(() => clearInterval(monitor), 10000);
