/**
 * 3.3.3.1 pipe()가 내부적으로 pause/resume을 호출하는 방식
 *
 * pipe()의 내부 동작을 재현한 간단한 구현
 *
 * 실행 방법:
 * node examples/part3/3-3/3-3-8-simple-pipe-implementation.js
 */

import { Readable, Writable } from 'node:stream';

// pipe()의 내부 동작을 재현한 간단한 구현
function simplePipe(source, destination) {
  source.on('data', (chunk) => {
    const canContinue = destination.write(chunk);

    if (!canContinue) {
      // 배압 발생: 읽기 일시 정지
      console.log('Backpressure detected, pausing source');
      source.pause();
    }
  });

  destination.on('drain', () => {
    // 버퍼가 비워짐: 읽기 재개
    console.log('Drain event, resuming source');
    source.resume();
  });

  source.on('end', () => {
    // 읽기 완료: 쓰기 스트림 종료
    destination.end();
  });

  return destination;
}

// 실제 동작 확인
const slowReader = new Readable({
  read() {
    // 1KB 청크를 빠르게 생성
    this.push(Buffer.alloc(1024));
  }
});

const slowWriter = new Writable({
  highWaterMark: 4 * 1024, // 4KB
  write(chunk, encoding, callback) {
    console.log(`Writing ${chunk.length} bytes`);
    // 느린 쓰기 시뮬레이션
    setTimeout(callback, 100);
  }
});

simplePipe(slowReader, slowWriter);

// 10개 청크 후 종료
setTimeout(() => slowReader.push(null), 1000);
