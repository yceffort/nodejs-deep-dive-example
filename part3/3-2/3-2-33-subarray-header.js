/**
 * 예제 3.33 subarray로 파일 헤더 확인
 * 실행: node examples/part3/3-2/3-2-33-subarray-header.js
 */

const fs = require('fs');
const path = require('path');

// PNG 파일 시그니처 (처음 8바이트)
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);

// JPEG 파일 시그니처 (처음 2바이트)
const JPEG_SIGNATURE = Buffer.from([0xFF, 0xD8]);

// GIF 파일 시그니처 (처음 6바이트)
const GIF_SIGNATURE = Buffer.from([0x47, 0x49, 0x46, 0x38]); // "GIF8"

function detectImageType(buffer) {
  // subarray로 복사 없이 앞부분만 참조
  const header8 = buffer.subarray(0, 8);
  const header2 = buffer.subarray(0, 2);
  const header4 = buffer.subarray(0, 4);

  if (header8.equals(PNG_SIGNATURE)) {
    return 'PNG';
  }
  if (header2.equals(JPEG_SIGNATURE)) {
    return 'JPEG';
  }
  if (header4.equals(GIF_SIGNATURE)) {
    return 'GIF';
  }
  return 'UNKNOWN';
}

// 테스트용 가짜 이미지 파일 생성
const fakePng = Buffer.concat([
  PNG_SIGNATURE,
  Buffer.alloc(1024 * 1024) // 1MB 더미 데이터
]);

const fakeJpeg = Buffer.concat([
  JPEG_SIGNATURE,
  Buffer.alloc(1024 * 1024)
]);

const fakeGif = Buffer.concat([
  GIF_SIGNATURE,
  Buffer.from('9a'), // GIF89a
  Buffer.alloc(1024 * 1024)
]);

console.log('PNG 감지:', detectImageType(fakePng));   // PNG
console.log('JPEG 감지:', detectImageType(fakeJpeg)); // JPEG
console.log('GIF 감지:', detectImageType(fakeGif));   // GIF

console.log('\n파일 크기:', fakePng.length, 'bytes');
console.log('subarray는 복사 없이 참조만 생성');
