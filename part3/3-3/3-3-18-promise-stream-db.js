/**
 * 예제 3.3.18 비동기 제너레이터 스트림화
 * 실행: node examples/part3/3-3/3-3-18-promise-stream-db.js
 */

import { Readable, Writable } from 'node:stream';
import { createWriteStream } from 'node:fs';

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

// JSON Lines 형식으로 변환하는 Transform
import { Transform } from 'node:stream';

const jsonLinesTransform = new Transform({
  objectMode: true,
  transform(obj, encoding, callback) {
    callback(null, JSON.stringify(obj) + '\n');
  }
});

// 파일로 저장
const fileWriter = createWriteStream('output.jsonl');

// 파이프라인 구성
dbStream
  .pipe(jsonLinesTransform)
  .pipe(fileWriter);

fileWriter.on('finish', () => {
  console.log('Database export complete');
});
