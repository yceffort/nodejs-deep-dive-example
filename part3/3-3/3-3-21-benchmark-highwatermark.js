/**
 * 예제 3.3.21 highWaterMark 벤치마크
 * 실행: node examples/part3/3-3/3-3-21-benchmark-highwatermark.js
 */

import { createReadStream, createWriteStream, writeFileSync, unlinkSync } from 'node:fs';
import { performance } from 'node:perf_hooks';

const inputUrl = new URL('./large-file.txt', import.meta.url);
const outputUrl = new URL('./output.txt', import.meta.url);

writeFileSync(inputUrl, Buffer.alloc(512 * 1024, 2));

// 다양한 highWaterMark로 성능 측정
async function benchmarkHighWaterMark(inputFile, outputFile, hwm) {
  const start = performance.now();
  const startMem = process.memoryUsage().rss;

  const reader = createReadStream(inputFile, { highWaterMark: hwm });
  const writer = createWriteStream(outputFile, { highWaterMark: hwm });

  await new Promise((resolve, reject) => {
    reader.pipe(writer)
      .on('finish', resolve)
      .on('error', reject);
  });

  const duration = performance.now() - start;
  const rssDelta = process.memoryUsage().rss - startMem;

  return {
    hwm,
    duration: duration.toFixed(2),
    rssIncrease: (rssDelta / 1024 / 1024).toFixed(2)
  };
}

// 벤치마크 실행
async function runBenchmarks() {
  const testSizes = [
    4 * 1024,      // 4KB
    16 * 1024,     // 16KB (Writable 기본값)
    64 * 1024,     // 64KB (Readable 기본값)
    256 * 1024,    // 256KB
    1024 * 1024    // 1MB
  ];

  console.log('highWaterMark | Duration (ms) | RSS 증가량 (MB)');
  console.log('--------------|---------------|---------------');

  for (const hwm of testSizes) {
    const result = await benchmarkHighWaterMark(inputUrl, outputUrl, hwm);
    console.log(`${(result.hwm / 1024).toString().padEnd(13)} | ${result.duration.padStart(13)} | ${result.rssIncrease.padStart(13)}`);
  }
}

runBenchmarks().finally(() => {
  try {
    unlinkSync(inputUrl);
  } catch {}
  try {
    unlinkSync(outputUrl);
  } catch {}
});
