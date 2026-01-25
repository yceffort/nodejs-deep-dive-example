/**
 * 3.3.2.1 생산자-소비자 속도 불균형
 *
 * 빠른 생산자와 느린 소비자의 배압 발생
 *
 * 실행 방법:
 * node examples/part3/3-3/3-3-5-producer-consumer-speed.js
 *
 * 주의: large-file.txt 파일이 필요합니다.
 * 테스트용 파일 생성: dd if=/dev/zero of=large-file.txt bs=1m count=10
 */

import { createReadStream, createWriteStream } from 'node:fs';
import { Transform } from 'node:stream';

// 느린 변환 작업을 시뮬레이션하는 Transform 스트림
const slowTransform = new Transform({
  async transform(chunk, encoding, callback) {
    // 100ms 지연으로 느린 처리 시뮬레이션
    await new Promise(resolve => setTimeout(resolve, 100));
    callback(null, chunk);
  }
});

// 빠른 읽기 + 느린 쓰기
const reader = createReadStream('large-file.txt', { highWaterMark: 64 * 1024 }); // 64KB 청크
const writer = createWriteStream('output.txt');

reader.pipe(slowTransform).pipe(writer);

// slowTransform의 내부 버퍼 모니터링
const monitor = setInterval(() => {
  console.log(`Transform buffer: ${slowTransform.readableLength} bytes`);
}, 500);

writer.on('finish', () => {
  clearInterval(monitor);
  console.log('Transfer complete');
});
