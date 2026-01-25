/**
 * 3.3.1.1 스트림 종류와 모드 정리 - flowing/paused 모드
 *
 * flowing 모드와 paused 모드의 차이
 *
 * 실행 방법:
 * node examples/part3/3-3/3-3-2-flowing-paused-modes.js
 */

import { Readable } from 'node:stream';

const source = Readable.from([1, 2, 3, 4, 5]);

// flowing 모드: data 이벤트로 자동 흐름
source.on('data', (chunk) => {
  console.log('Flowing:', chunk);
});

// paused 모드: 명시적 read() 호출
const paused = Readable.from([1, 2, 3, 4, 5]);
paused.on('readable', () => {
  let chunk;
  while ((chunk = paused.read()) !== null) {
    console.log('Paused:', chunk);
  }
});
