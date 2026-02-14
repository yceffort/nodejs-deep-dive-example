/**
 * 예제 5.2 --allow-fs-read로 특정 경로만 허용
 * 실행: node --permission --allow-fs-read=./examples/part5/5-1/data examples/part5/5-1/5-1-2-allow-fs-read.js
 *
 * 실행 전 data 디렉토리 준비:
 *   mkdir -p examples/part5/5-1/data
 *   echo '{"status":"ok"}' > examples/part5/5-1/data/config.json
 */

const fs = require('node:fs');
const path = require('node:path');

const dataDir = path.join(__dirname, 'data');

// 1) 허용된 경로: ./data/config.json 읽기
try {
  const content = fs.readFileSync(path.join(dataDir, 'config.json'), 'utf-8');
  console.log(`허용된 경로 읽기 성공: ${content.trim()}`);
} catch (err) {
  console.log(`허용된 경로 읽기 실패: ${err.code}`);
}

// 2) 허용되지 않은 경로: /etc/passwd 읽기
try {
  fs.readFileSync('/etc/passwd', 'utf-8');
  console.log('허용되지 않은 경로 읽기 성공');
} catch (err) {
  console.log(`허용되지 않은 경로 차단: ${err.code}`);
  console.log(`  resource: ${err.resource}`);
}

// 3) 쓰기 권한은 부여하지 않았으므로 차단
try {
  fs.writeFileSync(path.join(dataDir, 'output.txt'), 'test');
  console.log('쓰기 성공');
} catch (err) {
  console.log(`쓰기 차단 (--allow-fs-write 미지정): ${err.code}`);
}
