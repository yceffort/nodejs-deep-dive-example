/**
 * 예제 3.26 파일 읽기와 Buffer 조합
 * 실행: node examples/part3/3-2/3-2-26-file-io-buffer.js
 */

const fs = require('fs');
const path = require('path');

// 테스트용 파일 생성
const testFile = path.join(__dirname, 'test-large-file.bin');
fs.writeFileSync(testFile, Buffer.alloc(1024 * 100)); // 100KB 테스트 파일

// 작은 파일: 동기 읽기
const small = fs.readFileSync(testFile);
console.log('small instanceof Buffer:', small instanceof Buffer); // true

// 대용량 파일: 스트림 읽기
const chunks = [];
const stream = fs.createReadStream(testFile);

stream.on('data', (chunk) => {
  chunks.push(chunk); // 각 chunk는 Buffer
});

stream.on('end', () => {
  const complete = Buffer.concat(chunks);
  console.log('전체 크기:', complete.length);

  // 테스트 파일 정리
  fs.unlinkSync(testFile);
});
