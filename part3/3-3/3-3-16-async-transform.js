/**
 * 예제 3.3.16 비동기 Transform
 * 실행: node examples/part3/3-3/3-3-16-async-transform.js
 */

import { Transform } from 'node:stream';
import { createReadStream, createWriteStream, writeFileSync, unlinkSync } from 'node:fs';

const inputUrl = new URL('./input.txt', import.meta.url);
const outputUrl = new URL('./output.txt', import.meta.url);

writeFileSync(inputUrl, 'async\ntransform\nexample\n');

// 비동기 작업을 포함하는 Transform
class AsyncTransform extends Transform {
  constructor(options) {
    super(options);
  }

  async _transform(chunk, encoding, callback) {
    try {
      // 비동기 작업 수행
      const processed = await this.processAsync(chunk);

      // 변환된 데이터를 푸시
      this.push(processed);

      // 콜백 호출로 다음 청크 허용
      callback();
    } catch (err) {
      callback(err);
    }
  }

  async processAsync(chunk) {
    // 예: 외부 API 호출, 암호화, 압축 등
    await new Promise(resolve => setTimeout(resolve, 50));
    return chunk.toString().toUpperCase();
  }
}

// 사용 예제
const transform = new AsyncTransform();
const reader = createReadStream(inputUrl);
const writer = createWriteStream(outputUrl);

reader.pipe(transform).pipe(writer);

writer.on('finish', () => {
  console.log('Async transformation complete');
  unlinkSync(inputUrl);
  unlinkSync(outputUrl);
});
