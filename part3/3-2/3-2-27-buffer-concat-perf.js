/**
 * 예제 3.27 Buffer.concat() 성능 측정
 * 실행: node examples/part3/3-2/3-2-27-buffer-concat-perf.js
 */

const { performance } = require('perf_hooks');

function measureConcat(chunkCount, chunkSize) {
  const chunks = [];
  for (let i = 0; i < chunkCount; i++) {
    chunks.push(Buffer.allocUnsafe(chunkSize));
  }

  const start = performance.now();
  const result = Buffer.concat(chunks);
  const end = performance.now();

  console.log(`${chunkCount} x ${chunkSize}B = ${result.length}B, ${(end - start).toFixed(2)}ms`);
}

measureConcat(1000, 1024);      // 1000 x 1KB
measureConcat(10000, 1024);     // 10000 x 1KB
measureConcat(1000, 65536);     // 1000 x 64KB
