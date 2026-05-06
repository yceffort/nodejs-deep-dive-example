/**
 * 예제 3.3.11 for await...of 배압 존중
 * 실행: node examples/part3/3-3/3-3-11-for-await-backpressure.js
 */

import { createReadStream, createWriteStream, writeFileSync, unlinkSync } from 'node:fs';

const inputUrl = new URL('./input.txt', import.meta.url);
const outputUrl = new URL('./output.txt', import.meta.url);

writeFileSync(inputUrl, 'hello\nworld\n');

async function copyFileWithProcessing(input, output) {
  const reader = createReadStream(input);
  const writer = createWriteStream(output);

  // for await...of는 자동으로 배압을 존중한다
  for await (const chunk of reader) {
    // 각 청크를 처리
    const processed = chunk.toString().toUpperCase();

    // 배압을 존중하며 쓰기
    if (!writer.write(processed)) {
      // 배압 발생: drain 이벤트 대기
      await new Promise(resolve => writer.once('drain', resolve));
    }
  }

  // 모든 데이터 처리 완료
  writer.end();
  await new Promise(resolve => writer.once('finish', resolve));
  console.log('File copied and processed');

  unlinkSync(input);
  unlinkSync(output);
}

copyFileWithProcessing(inputUrl, outputUrl);
