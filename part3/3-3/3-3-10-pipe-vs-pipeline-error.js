/**
 * 3.3.3.2 pipeline()의 에러 처리와 정리(cleanup)
 *
 * pipe() vs pipeline() 에러 처리 비교
 *
 * 실행 방법:
 * node examples/part3/3-3/3-3-10-pipe-vs-pipeline-error.js
 *
 * 주의: input.txt 파일이 필요합니다.
 */

import { pipeline } from 'node:stream';
import { createReadStream, createWriteStream } from 'node:fs';
import { Transform } from 'node:stream';

// 에러를 발생시키는 Transform 팩토리 함수
function createFailingTransform() {
  return new Transform({
    transform(chunk, encoding, callback) {
      if (chunk.length > 1024) {
        callback(new Error('Chunk too large'));
      } else {
        callback(null, chunk);
      }
    }
  });
}

// pipe()로 연결한 경우
const reader1 = createReadStream('input.txt');
const writer1 = createWriteStream('output1.txt');
const transform1 = createFailingTransform();

reader1.pipe(transform1).pipe(writer1);

transform1.on('error', (err) => {
  console.error('Transform error:', err.message);
  // reader1과 writer1은 여전히 열려 있음
  console.log('Reader destroyed:', reader1.destroyed); // false
  console.log('Writer destroyed:', writer1.destroyed); // false
});

// pipeline()으로 연결한 경우
const reader2 = createReadStream('input.txt');
const writer2 = createWriteStream('output2.txt');
const transform2 = createFailingTransform();

pipeline(reader2, transform2, writer2, (err) => {
  if (err) {
    console.error('Pipeline error:', err.message);
    // 모든 스트림이 자동으로 정리됨
    console.log('Reader destroyed:', reader2.destroyed); // true
    console.log('Writer destroyed:', writer2.destroyed); // true
  }
});
