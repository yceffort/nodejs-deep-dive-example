/**
 * 문제가 있는 로그 수집 구현
 *
 * 문제점:
 * 1. write() 반환값 무시 (배압 무시)
 * 2. 모든 파일을 동시에 읽기 (메모리 폭발)
 * 3. 에러 처리 없음
 * 4. merge 스트림을 end()하지 않아 파이프라인이 완료되지 않음
 *
 * 실행: node 3-3-26-log-collection-v1.js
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
