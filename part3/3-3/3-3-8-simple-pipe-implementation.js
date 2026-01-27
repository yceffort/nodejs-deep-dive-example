/**
 * 3.3.3.1 pipe()가 내부적으로 pause/resume을 호출하는 방식
 *
 * pipe()의 내부 동작을 재현한 간단한 구현
 * 실제 pipe() 파일 복사는 --fs 옵션으로 실행
 *
 * 실행 방법:
 * node examples/part3/3-3/3-3-8-simple-pipe-implementation.js
 * node examples/part3/3-3/3-3-8-simple-pipe-implementation.js --fs
 */

import { Readable, Writable } from 'node:stream';
import { createReadStream, createWriteStream } from 'node:fs';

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

// 실제 pipe() 사용 예제 (파일 기반)
function pipeWithFiles() {
  const reader = createReadStream('large-file.txt', { highWaterMark: 64 * 1024 });
  const writer = createWriteStream('output.txt', { highWaterMark: 16 * 1024 });

  // pipe()로 자동 배압 처리
  reader.pipe(writer);

  // 내부 상태 모니터링
  const monitor = setInterval(() => {
    console.log(`Reader paused: ${reader.isPaused()}, Writer buffer: ${writer.writableLength}`);
  }, 100);

  writer.on('finish', () => {
    clearInterval(monitor);
    console.log('Transfer complete');
  });
}

// large-file.txt가 있는 경우에만 실행
if (process.argv.includes('--fs')) {
  pipeWithFiles();
}
