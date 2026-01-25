/**
 * 3.3.3.2 pipeline()의 에러 처리와 정리(cleanup)
 *
 * pipeline()으로 파일 압축하기
 *
 * 실행 방법:
 * node examples/part3/3-3/3-3-9-pipeline-compression.js
 *
 * 주의: large-file.txt 파일이 필요합니다.
 */

import { pipeline } from 'node:stream/promises';
import { createReadStream, createWriteStream } from 'node:fs';
import { createGzip } from 'node:zlib';

// pipeline()은 에러 발생 시 모든 스트림을 정리한다
async function compressFile(input, output) {
  try {
    await pipeline(
      createReadStream(input),
      createGzip(),
      createWriteStream(output)
    );
    console.log('Compression complete');
  } catch (err) {
    console.error('Pipeline failed:', err.message);
    // 에러 발생 시 모든 스트림이 자동으로 destroy됨
  }
}

compressFile('large-file.txt', 'large-file.txt.gz');
