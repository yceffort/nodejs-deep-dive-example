/**
 * 예제 3.26 파일 읽기와 Buffer 조합
 * 실행: node examples/part3/3-2/3-2-26-file-io-buffer.js
 */

import fs from 'fs';
import path from 'path';

const configPath = path.join(import.meta.dirname, 'config.json');
const largeFilePath = path.join(import.meta.dirname, 'large-file.bin');

fs.writeFileSync(configPath, JSON.stringify({ env: 'dev', version: 1 }, null, 2));
fs.writeFileSync(largeFilePath, Buffer.alloc(512 * 1024, 1));

// 작은 파일: 동기 읽기
const small = fs.readFileSync(configPath);
console.log(small instanceof Buffer); // true

// 대용량 파일: 스트림 읽기
const chunks = [];
const stream = fs.createReadStream(largeFilePath);

stream.on('data', (chunk) => {
  chunks.push(chunk); // 각 chunk는 Buffer
});

stream.on('end', () => {
  const complete = Buffer.concat(chunks);
  console.log('전체 크기:', complete.length);
  fs.unlinkSync(configPath);
  fs.unlinkSync(largeFilePath);
});

stream.on('error', (err) => {
  console.error('스트림 오류:', err.message);
  fs.unlinkSync(configPath);
  fs.unlinkSync(largeFilePath);
});
