/**
 * 예제 3.3.15 비동기 제너레이터 스트림화
 * 실행: node examples/part3/3-3/3-3-15-promise-stream-db.js
 */

import { Readable, Writable, Transform } from 'node:stream';
import { createWriteStream, unlinkSync } from 'node:fs';

// Promise 기반 데이터 소스
async function* fetchDataFromDB() {
  // 실제로는 데이터베이스 쿼리
  for (let i = 0; i < 100; i++) {
    await new Promise(resolve => setTimeout(resolve, 10));
    yield { id: i, value: Math.random() };
  }
}

// 비동기 제너레이터를 Readable로 변환
const dbStream = Readable.from(fetchDataFromDB(), { objectMode: true });

const jsonLinesTransform = new Transform({
  objectMode: true,
  transform(obj, encoding, callback) {
    callback(null, JSON.stringify(obj) + '\n');
  }
});

// 파일로 저장
const outputUrl = new URL('./output.jsonl', import.meta.url);
const fileWriter = createWriteStream(outputUrl);

// 파이프라인 구성
dbStream
  .pipe(jsonLinesTransform)
  .pipe(fileWriter);

fileWriter.on('finish', () => {
  console.log('Database export complete');
  unlinkSync(outputUrl);
});
