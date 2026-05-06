/**
 * 예제 3.3.7 pipeline()으로 파일 압축
 * 실행: node examples/part3/3-3/3-3-7-pipeline-compression.js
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
