/**
 * 예제 3.3.17 파일 크기 기반 highWaterMark
 * 실행: node examples/part3/3-3/3-3-17-optimal-highwatermark.js
 */

import { createReadStream, writeFileSync, unlinkSync } from 'node:fs';
import { stat } from 'node:fs/promises';

const inputUrl = new URL('./input.txt', import.meta.url);
writeFileSync(inputUrl, Buffer.alloc(32 * 1024, 1));

async function getOptimalHighWaterMark(filePath) {
  const stats = await stat(filePath);
  const fileSizeMB = stats.size / 1024 / 1024;

  // 파일 크기에 따라 동적 조정
  if (fileSizeMB < 10) {
    return 16 * 1024;      // 10MB 미만: 16KB
  } else if (fileSizeMB < 100) {
    return 64 * 1024;      // 100MB 미만: 64KB
  } else if (fileSizeMB < 1000) {
    return 256 * 1024;     // 1GB 미만: 256KB
  } else {
    return 1024 * 1024;    // 1GB 이상: 1MB
  }
}

// 사용 예제
const hwm = await getOptimalHighWaterMark(inputUrl);
const reader = createReadStream(inputUrl, { highWaterMark: hwm });

reader.on('data', () => {});
reader.on('end', () => {
  console.log(`선택된 highWaterMark: ${(hwm / 1024).toFixed(0)}KB`);
  unlinkSync(inputUrl);
});
