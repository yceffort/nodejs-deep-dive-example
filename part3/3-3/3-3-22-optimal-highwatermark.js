/**
 * 파일 크기에 따라 동적 조정
 *
 * 실행: node 3-3-22-optimal-highwatermark.js
 */
import { stat } from 'node:fs/promises';
import { createReadStream } from 'node:fs';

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
const hwm = await getOptimalHighWaterMark('input.txt');
console.log(`Optimal highWaterMark: ${(hwm / 1024).toFixed(0)}KB`);

const reader = createReadStream('input.txt', { highWaterMark: hwm });
