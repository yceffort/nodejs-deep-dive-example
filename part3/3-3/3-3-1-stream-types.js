/**
 * 3.3.1.1 스트림 종류와 모드 정리 - 스트림 타입 예제
 *
 * Readable, Writable, Transform의 기본 사용법
 *
 * 실행 방법:
 * node examples/part3/3-3/3-3-1-stream-types.js
 */

import { Readable, Writable, Transform } from 'node:stream';

// Readable: 데이터 생산
const readable = Readable.from(['hello', 'world']);

// Writable: 데이터 소비
const writable = new Writable({
  write(chunk, encoding, callback) {
    console.log(chunk.toString());
    callback();
  }
});

// Transform: 데이터 변환
const transform = new Transform({
  transform(chunk, encoding, callback) {
    callback(null, chunk.toString().toUpperCase());
  }
});

// 파이프라인 구성
readable.pipe(transform).pipe(writable);
