/**
 * 예제 3.44 청크 크기에 따른 성능 비교
 * 실행: node examples/part3/3-2/3-2-44-chunk-size-benchmark.js
 */

const fs = require('fs');
const { performance } = require('perf_hooks');

async function measureChunkSize(filename, highWaterMark) {
  return new Promise((resolve) => {
    const start = performance.now();
    let chunks = 0;
    let bytes = 0;

    const stream = fs.createReadStream(filename, { highWaterMark });

    stream.on('data', (chunk) => {
      chunks++;
      bytes += chunk.length;
    });

    stream.on('end', () => {
      const elapsed = performance.now() - start;
      resolve({ highWaterMark, chunks, bytes, elapsed: elapsed.toFixed(2) });
    });
  });
}

async function compareChunkSizes(filename) {
  const sizes = [16 * 1024, 64 * 1024, 256 * 1024, 1024 * 1024];

  for (const size of sizes) {
    const result = await measureChunkSize(filename, size);
    console.log(`${size / 1024}KB 청크: ${result.chunks}개, ${result.elapsed}ms`);
  }
}

// 대용량 파일로 테스트
// compareChunkSizes('large-file.bin');
