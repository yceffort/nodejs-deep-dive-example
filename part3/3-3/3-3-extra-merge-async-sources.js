/**
 * 예제 3.3.19 비동기 소스 병합
 * 실행: node examples/part3/3-3/3-3-extra-merge-async-sources.js
 */

import { Readable, PassThrough } from 'node:stream';
import { pipeline } from 'node:stream/promises';

// 여러 비동기 소스를 병합
async function mergeAsyncSources(sources) {
  const output = new PassThrough({ objectMode: true });

  // 모든 소스를 병렬로 처리
  const promises = sources.map(async (source) => {
    for await (const item of source) {
      if (!output.write(item)) {
        // 배압 존중
        await new Promise(resolve => output.once('drain', resolve));
      }
    }
  });

  // 모든 소스가 완료되면 스트림 종료
  Promise.all(promises).then(() => output.end());

  return output;
}

// 사용 예제
async function* source1() {
  for (let i = 0; i < 5; i++) {
    await new Promise(resolve => setTimeout(resolve, 100));
    yield { source: 1, value: i };
  }
}

async function* source2() {
  for (let i = 0; i < 5; i++) {
    await new Promise(resolve => setTimeout(resolve, 150));
    yield { source: 2, value: i };
  }
}

const merged = await mergeAsyncSources([source1(), source2()]);

merged.on('data', (item) => {
  console.log('Received:', item);
});

merged.on('end', () => {
  console.log('All sources complete');
});
