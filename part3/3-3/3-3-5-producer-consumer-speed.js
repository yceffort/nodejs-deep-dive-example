/**
 * 예제 3.3.5 생산자-소비자 속도 불균형
 * 실행: node examples/part3/3-3/3-3-5-producer-consumer-speed.js
 */

import { createReadStream, createWriteStream, writeFileSync, unlinkSync } from 'node:fs';
import { Transform } from 'node:stream';

const inputUrl = new URL('./large-file.txt', import.meta.url);
const outputUrl = new URL('./output.txt', import.meta.url);

writeFileSync(inputUrl, Buffer.alloc(256 * 1024, 1));

// 느린 변환 작업을 시뮬레이션하는 Transform 스트림
const slowTransform = new Transform({
  async transform(chunk, encoding, callback) {
    // 100ms 지연으로 느린 처리 시뮬레이션
    await new Promise(resolve => setTimeout(resolve, 100));
    callback(null, chunk);
  }
});

// 빠른 읽기 + 느린 쓰기
const reader = createReadStream(inputUrl, { highWaterMark: 64 * 1024 }); // 64KB 청크
const writer = createWriteStream(outputUrl);

reader.pipe(slowTransform).pipe(writer);

// slowTransform의 내부 버퍼 모니터링
const monitorId = setInterval(() => {
  console.log(`Transform buffer: ${slowTransform.readableLength} bytes`);
}, 500);

writer.on('finish', () => {
  clearInterval(monitorId);
  unlinkSync(inputUrl);
  unlinkSync(outputUrl);
});
