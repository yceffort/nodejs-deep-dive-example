/**
 * 3.3.1.2 highWaterMark와 내부 버퍼 개념 - 배압 발생 시점
 *
 * highWaterMark를 초과하면 write()가 false를 반환
 *
 * 실행 방법:
 * node examples/part3/3-3/3-3-3-highwatermark-backpressure.js
 */

import { Writable } from 'node:stream';

const writable = new Writable({
  highWaterMark: 16 * 1024, // 16KB
  write(chunk, encoding, callback) {
    console.log(`Buffer length: ${this.writableLength} bytes`);
    setTimeout(callback, 100); // 느린 I/O 시뮬레이션
  }
});

// 빠르게 데이터 쓰기 시도
for (let i = 0; i < 5; i++) {
  const canContinue = writable.write(Buffer.alloc(8 * 1024)); // 8KB
  console.log(`Write ${i}: ${canContinue ? 'continue' : 'backpressure!'}`);
}

// 출력 예시:
// Write 0: continue
// Write 1: backpressure!  <- 16KB 도달, highWaterMark 초과
// Write 2: backpressure!
