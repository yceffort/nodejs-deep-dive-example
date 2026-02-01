/**
 * 예제 3.3.15 외부 API enrichment
 * 실행: node examples/part3/3-3/3-3-15-for-await-api-enrichment.js
 */

import { Readable, Writable } from 'node:stream';

// 외부 API 호출을 시뮬레이션하는 함수
async function enrichData(data) {
  // 실제로는 fetch()나 데이터베이스 쿼리
  await new Promise(resolve => setTimeout(resolve, 100));
  return { original: data, timestamp: Date.now() };
}

async function processStreamWithAPI() {
  const source = Readable.from([
    'user:1', 'user:2', 'user:3', 'user:4', 'user:5'
  ]);

  const destination = new Writable({
    objectMode: true,
    write(obj, encoding, callback) {
      console.log('Writing:', obj);
      callback();
    }
  });

  // 각 항목을 API로 enrichment
  for await (const item of source) {
    const enriched = await enrichData(item);

    if (!destination.write(enriched)) {
      // 배압 존중
      await new Promise(resolve => destination.once('drain', resolve));
    }
  }

  destination.end();
}

processStreamWithAPI();
