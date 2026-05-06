/**
 * 예제 3.3.20 재시도 가능한 Transform
 * 실행: node examples/part3/3-3/3-3-extra-resilient-transform.js
 */

import { Readable, Transform } from 'node:stream';

// 에러 복구 기능이 있는 Transform
class ResilientTransform extends Transform {
  constructor(options) {
    super({ ...options, objectMode: true });
    this.maxRetries = options.maxRetries || 3;
  }

  async _transform(item, encoding, callback) {
    let retries = 0;

    while (retries < this.maxRetries) {
      try {
        const result = await this.process(item);
        this.push(result);
        return callback();
      } catch (err) {
        retries++;
        console.warn(`Retry ${retries}/${this.maxRetries} for item:`, item);

        if (retries >= this.maxRetries) {
          // 최대 재시도 초과: 에러 전파
          return callback(err);
        }

        // 지수 백오프
        await new Promise(resolve =>
          setTimeout(resolve, Math.pow(2, retries) * 100)
        );
      }
    }
  }

  async process(item) {
    // 실패할 수 있는 비동기 작업
    if (Math.random() < 0.3) {
      throw new Error('Random failure');
    }
    return { ...item, processed: true };
  }
}

// 사용
const resilient = new ResilientTransform({ maxRetries: 3 });

const source = Readable.from(
  Array.from({ length: 10 }, (_, i) => ({ id: i }))
);

source.pipe(resilient).on('data', (item) => {
  console.log('Success:', item);
}).on('error', (err) => {
  console.error('Failed after retries:', err.message);
});
