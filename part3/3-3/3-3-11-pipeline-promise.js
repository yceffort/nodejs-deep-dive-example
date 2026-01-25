/**
 * Promise 기반 pipeline()으로 순차 처리
 *
 * 실행: node 3-3-11-pipeline-promise.js
 */
import { pipeline } from 'node:stream/promises';
import { createReadStream, createWriteStream } from 'node:fs';

async function processFiles() {
  try {
    await pipeline(
      createReadStream('input1.txt'),
      createWriteStream('output1.txt')
    );
    console.log('First file done');

    await pipeline(
      createReadStream('input2.txt'),
      createWriteStream('output2.txt')
    );
    console.log('Second file done');

    console.log('All files processed');
  } catch (err) {
    console.error('Failed:', err);
  }
}

processFiles();
