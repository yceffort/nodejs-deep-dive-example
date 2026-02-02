/**
 * 예제 3.3.23 동시 스트림 메모리 계산
 * 실행: node examples/part3/3-3/3-3-23-concurrent-streams-memory.js
 */

import { createReadStream, writeFileSync, unlinkSync } from 'node:fs';

// 동시에 10개 파일 처리
const concurrentStreams = 10;
const totalMemoryBudget = 100 * 1024 * 1024; // 100MB
const hwmPerStream = Math.floor(totalMemoryBudget / concurrentStreams / 2); // 양방향 고려

console.log(`각 스트림의 highWaterMark: ${(hwmPerStream / 1024).toFixed(0)}KB`);

const fileUrls = Array.from({ length: concurrentStreams }, (_, i) =>
  new URL(`./file${i}.txt`, import.meta.url)
);

fileUrls.forEach((url, i) => {
  writeFileSync(url, Buffer.alloc(64 * 1024, i));
});

const streams = fileUrls.map((url) =>
  createReadStream(url, { highWaterMark: hwmPerStream })
);

let closed = 0;
streams.forEach((stream) => {
  stream.on('data', () => {});
  stream.on('close', () => {
    closed += 1;
    if (closed === streams.length) {
      fileUrls.forEach((url) => unlinkSync(url));
    }
  });
  stream.on('error', (err) => {
    console.error('스트림 오류:', err.message);
  });
});
