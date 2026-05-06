/**
 * 예제 7.1.30, 7.1.31, 7.1.32: 패턴 혼합 시 에러 누락 문제
 * 실행: node examples/part7/7-1/7-1-15-pattern-mixing-error-leak.js
 *
 * 주의: 예제 7.1.30은 의도적으로 에러 리스너를 누락시킨 코드로,
 * 실행하면 프로세스가 비정상 종료될 수 있다.
 * 이 파일은 예제 7.1.31(수정된 버전)만 실행한다.
 */
import { createWriteStream } from 'node:fs';
import { once, EventEmitter } from 'node:events';

// 예제 7.1.31: 수정된 Promise 래퍼. 'error' 이벤트를 reject에 연결
function writeToFileSafe(path, data) {
  return new Promise((resolve, reject) => {
    const stream = createWriteStream(path);
    stream.write(data);
    stream.end();
    stream.on('finish', resolve);
    stream.on('error', reject);  // 에러 이벤트를 reject에 연결
  });
}

try {
  await writeToFileSafe('/read-only/path/file.txt', 'hello');
} catch (err) {
  console.log(`[writeToFileSafe] catch에서 잡힘: ${err.code}`);
}
