/**
 * 3.3.2.2 Writable.write()의 반환값과 drain 이벤트 - 올바른 패턴
 *
 * 배압을 존중하는 올바른 쓰기 패턴
 *
 * 실행 방법:
 * node examples/part3/3-3/3-3-6-write-backpressure-pattern.js
 */

import { Writable } from 'node:stream';

const slowWriter = new Writable({
  highWaterMark: 16 * 1024, // 16KB
  write(chunk, encoding, callback) {
    // 느린 I/O 시뮬레이션 (100ms)
    setTimeout(() => {
      console.log(`Wrote ${chunk.length} bytes`);
      callback();
    }, 100);
  }
});

// 배압을 존중하는 올바른 쓰기 패턴
function writeWithBackpressure(stream, data) {
  let i = 0;

  function write() {
    let ok = true;
    while (i < data.length && ok) {
      const chunk = data[i];
      i++;

      if (i === data.length) {
        // 마지막 청크
        stream.write(chunk);
      } else {
        // write()의 반환값 확인
        ok = stream.write(chunk);
      }
    }

    if (i < data.length) {
      // 배압 발생: drain 이벤트 대기
      console.log('Backpressure detected, waiting for drain...');
      stream.once('drain', write);
    }
  }

  write();
}

// 잘못된 패턴: 배압 무시
function writeWithoutBackpressure(stream, data) {
  for (const chunk of data) {
    stream.write(chunk); // 반환값 무시
  }
}

// 8KB 청크 10개 생성
const chunks = Array.from({ length: 10 }, () => Buffer.alloc(8 * 1024));
writeWithBackpressure(slowWriter, chunks);

// 참고용: 배압을 무시하는 잘못된 패턴
// writeWithoutBackpressure(slowWriter, chunks);

slowWriter.on('finish', () => {
  console.log('All chunks written');
});

// 모든 쓰기가 끝나면 종료
setTimeout(() => {
  slowWriter.end();
}, 5000);
