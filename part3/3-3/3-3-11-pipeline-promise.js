/**
 * 예제 3.3.11 Promise 기반 pipeline() 순차 처리
 * 실행: node examples/part3/3-3/3-3-11-pipeline-promise.js
 */

import { pipeline } from 'node:stream/promises';
import { createReadStream, createWriteStream, writeFileSync, unlinkSync } from 'node:fs';

const input1Url = new URL('./input1.txt', import.meta.url);
const input2Url = new URL('./input2.txt', import.meta.url);
const output1Url = new URL('./output1.txt', import.meta.url);
const output2Url = new URL('./output2.txt', import.meta.url);

writeFileSync(input1Url, 'first file');
writeFileSync(input2Url, 'second file');

async function processFiles() {
  try {
    await pipeline(
      createReadStream(input1Url),
      createWriteStream(output1Url)
    );
    console.log('First file done');

    await pipeline(
      createReadStream(input2Url),
      createWriteStream(output2Url)
    );
    console.log('Second file done');

    console.log('All files processed');
  } catch (err) {
    console.error('Failed:', err);
  } finally {
    [input1Url, input2Url, output1Url, output2Url].forEach((url) => {
      try {
        unlinkSync(url);
      } catch {}
    });
  }
}

processFiles();
