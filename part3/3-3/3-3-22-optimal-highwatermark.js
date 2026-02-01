/**
 * 예제 3.3.22 파일 크기 기반 highWaterMark
 * 실행: node examples/part3/3-3/3-3-22-optimal-highwatermark.js
 */

import { stat } from 'node:fs/promises';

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
const reader = createReadStream('input.txt', { highWaterMark: hwm });
