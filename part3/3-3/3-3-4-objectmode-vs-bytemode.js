/**
 * 3.3.1.2 highWaterMark와 내부 버퍼 개념 - objectMode vs 바이트 모드
 *
 * objectMode에서는 객체 개수로 highWaterMark 계산
 *
 * 실행 방법:
 * node examples/part3/3-3/3-3-4-objectmode-vs-bytemode.js
 */

import { Writable } from 'node:stream';

// 바이트 모드: 16KB가 임계값
const byteStream = new Writable({
  highWaterMark: 16 * 1024,
  write(chunk, encoding, callback) { callback(); }
});

// 객체 모드: 16개 객체가 임계값
const objectStream = new Writable({
  objectMode: true,
  highWaterMark: 16,
  write(obj, encoding, callback) { callback(); }
});

// 객체 모드에서는 객체 크기와 무관하게 개수만 센다
objectStream.write({ data: Buffer.alloc(1024 * 1024) }); // 1MB 객체도 1개로 카운트
console.log('ObjectMode write completed');
