/**
 * 예제 3.3.23 동시 스트림 메모리 계산
 * 실행: node examples/part3/3-3/3-3-23-concurrent-streams-memory.js
 */

import { createReadStream } from 'node:fs';

// 동시에 10개 파일 처리
const concurrentStreams = 10;
const totalMemoryBudget = 100 * 1024 * 1024; // 100MB
const hwmPerStream = Math.floor(totalMemoryBudget / concurrentStreams / 2); // 양방향 고려

console.log(`각 스트림의 highWaterMark: ${(hwmPerStream / 1024).toFixed(0)}KB`);

const streams = Array.from({ length: concurrentStreams }, (_, i) =>
  createReadStream(`file${i}.txt`, { highWaterMark: hwmPerStream })
);
