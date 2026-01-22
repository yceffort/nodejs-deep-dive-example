/**
 * 예제 3.28 스트리밍 처리로 concat 회피
 * 실행: node examples/part3/3-2/3-2-28-streaming-hash.js
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

// 테스트용 파일 생성
const testFile = path.join(__dirname, 'test-hash-file.bin');
const testData = Buffer.alloc(1024 * 1024, 'x'); // 1MB
fs.writeFileSync(testFile, testData);

console.log('=== 나쁜 예: 전체를 메모리에 올린 후 해시 계산 ===');
const chunks = [];
const badStream = fs.createReadStream(testFile);

badStream.on('data', (chunk) => chunks.push(chunk));
badStream.on('end', () => {
  const complete = Buffer.concat(chunks); // 불필요한 복사
  const hash = crypto.createHash('sha256').update(complete).digest('hex');
  console.log('해시 (concat 사용):', hash);

  // 좋은 예 실행
  runGoodExample();
});

function runGoodExample() {
  console.log('\n=== 좋은 예: 스트리밍으로 해시 계산 ===');
  const hash = crypto.createHash('sha256');
  const goodStream = fs.createReadStream(testFile);

  goodStream.on('data', (chunk) => hash.update(chunk)); // 조각마다 업데이트
  goodStream.on('end', () => {
    console.log('해시 (스트리밍):', hash.digest('hex'));

    // 테스트 파일 정리
    fs.unlinkSync(testFile);
  });
}
