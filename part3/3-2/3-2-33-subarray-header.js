/**
 * 예제 3.33 subarray로 파일 헤더 확인
 * 실행: node examples/part3/3-2/3-2-33-subarray-header.js
 */

const fs = require('fs');
const path = require('path');

// PNG 파일 시그니처 확인 (처음 8바이트)
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);

function isPng(buffer) {
  const header = buffer.subarray(0, 8); // 복사 없이 앞 8바이트 참조
  return header.equals(PNG_SIGNATURE);
}

// 10MB 파일에서 시그니처만 확인
const filePath = path.join(__dirname, 'image.png');
const dummy = Buffer.concat([PNG_SIGNATURE, Buffer.alloc(1024, 0)]);
fs.writeFileSync(filePath, dummy);

const file = fs.readFileSync(filePath);
console.log('PNG 파일인가?', isPng(file)); // true
fs.unlinkSync(filePath);
