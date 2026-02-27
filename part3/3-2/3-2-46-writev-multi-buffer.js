/**
 * 예제 3.46 writev를 사용한 다중 버퍼 쓰기
 * 실행: node examples/part3/3-2/3-2-46-writev-multi-buffer.js
 */

import fs from 'fs';
import path from 'path';

// writev로 여러 버퍼를 복사 없이 쓰기
const outputPath = path.join(import.meta.dirname, 'output.bin');
const fd = fs.openSync(outputPath, 'w');
const buffers = [
  Buffer.from('Header: '),
  Buffer.from('value\n'),
  Buffer.from('Body content here')
];

// 세 버퍼를 하나로 합치지 않고 순차적으로 기록
fs.writevSync(fd, buffers);
fs.closeSync(fd);
fs.unlinkSync(outputPath);
