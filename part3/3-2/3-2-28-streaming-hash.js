/**
 * 예제 3.28 스트리밍 처리로 concat 회피
 * 실행: node examples/part3/3-2/3-2-28-streaming-hash.js
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'large-file.bin');
fs.writeFileSync(filePath, Buffer.alloc(1024 * 1024, 7));

let finished = 0;
function finalize() {
  finished += 1;
  if (finished === 2) {
    fs.unlinkSync(filePath);
  }
}

// 나쁜 예: 전체를 메모리에 올린 후 해시 계산
const chunks = [];
fs.createReadStream(filePath)
  .on('data', (chunk) => chunks.push(chunk))
  .on('end', () => {
    const complete = Buffer.concat(chunks); // 불필요한 복사
    const hash = crypto.createHash('sha256').update(complete).digest('hex');
    console.log(hash);
    finalize();
  })
  .on('error', (err) => {
    console.error('스트림 오류:', err.message);
    finalize();
  });

// 좋은 예: 스트리밍으로 해시 계산
const hash = crypto.createHash('sha256');
fs.createReadStream(filePath)
  .on('data', (chunk) => hash.update(chunk)) // 조각마다 업데이트
  .on('end', () => {
    console.log(hash.digest('hex'));
    finalize();
  })
  .on('error', (err) => {
    console.error('스트림 오류:', err.message);
    finalize();
  });
