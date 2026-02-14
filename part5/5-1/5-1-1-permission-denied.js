/**
 * 예제 5.1 --permission 플래그로 리소스 접근 차단
 * 실행: node --permission examples/part5/5-1/5-1-1-permission-denied.js
 */

const fs = require('node:fs');
const { execSync } = require('node:child_process');

// 1) 파일 시스템 읽기 시도
try {
  fs.readFileSync('/etc/hostname');
  console.log('fs.readFileSync: 허용됨');
} catch (err) {
  console.log(`fs.readFileSync: 차단됨 (${err.code})`);
  console.log(`  permission: ${err.permission}`);
  console.log(`  resource:   ${err.resource}`);
}

// 2) 파일 시스템 쓰기 시도
try {
  fs.writeFileSync('/tmp/test.txt', 'hello');
  console.log('fs.writeFileSync: 허용됨');
} catch (err) {
  console.log(`fs.writeFileSync: 차단됨 (${err.code})`);
}

// 3) 자식 프로세스 생성 시도
try {
  execSync('echo hello');
  console.log('execSync: 허용됨');
} catch (err) {
  console.log(`execSync: 차단됨 (${err.code})`);
}
