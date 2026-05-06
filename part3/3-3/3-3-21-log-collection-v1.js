/**
 * 예제 3.3.21 로그 수집 V1(문제 있는 구현)
 * 실행: node examples/part3/3-3/3-3-21-log-collection-v1.js
 */

import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import { Transform } from 'node:stream';

// 문제가 있는 초기 구현
async function collectLogsV1(logFiles, outputFile) {
  const merge = new Transform({
    objectMode: true,
    transform(chunk, encoding, callback) {
      callback(null, chunk);
    }
  });

  // 여러 파일을 병렬로 읽기
  for (const file of logFiles) {
    const reader = createReadStream(file);
    reader.on('data', (chunk) => {
      merge.write(chunk); // 배압 무시!
    });
  }

  const gzip = createGzip();
  const writer = createWriteStream(outputFile);

  await pipeline(merge, gzip, writer);
}
