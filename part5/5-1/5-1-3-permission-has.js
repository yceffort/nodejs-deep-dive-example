/**
 * 예제 5.3 process.permission.has()를 활용한 graceful degradation
 * 실행: node --permission --allow-fs-read=./examples/part5/5-1/data examples/part5/5-1/5-1-3-permission-has.js
 */

const fs = require('node:fs');
const path = require('node:path');

// 캐시 디렉토리 경로
const cacheDir = path.resolve('./cache');
const dataDir = path.join(__dirname, 'data');

function loadConfig() {
  // 파일 읽기 권한 확인
  if (process.permission.has('fs.read', dataDir)) {
    const configPath = path.join(dataDir, 'config.json');
    try {
      return JSON.parse(fs.readFileSync(configPath, 'utf-8'));
    } catch {
      return { status: 'default' };
    }
  }
  console.log('[경고] 설정 파일 읽기 권한 없음 — 기본값 사용');
  return { status: 'default' };
}

function saveCache(data) {
  // 쓰기 권한 확인
  if (process.permission.has('fs.write', cacheDir)) {
    fs.mkdirSync(cacheDir, { recursive: true });
    fs.writeFileSync(path.join(cacheDir, 'data.json'), JSON.stringify(data));
    console.log('[캐시] 디스크에 저장 완료');
    return;
  }
  console.log('[캐시] 쓰기 권한 없음 — 인메모리 캐시로 대체');
}

function checkPermissions() {
  console.log('=== 권한 상태 확인 ===');
  console.log(`fs.read (전체):    ${process.permission.has('fs.read')}`);
  console.log(`fs.read (data):    ${process.permission.has('fs.read', dataDir)}`);
  console.log(`fs.write (전체):   ${process.permission.has('fs.write')}`);
  console.log(`child (프로세스):  ${process.permission.has('child')}`);
  console.log(`worker (스레드):   ${process.permission.has('worker')}`);
  console.log('');
}

checkPermissions();

const config = loadConfig();
console.log(`설정 로드 결과: ${JSON.stringify(config)}`);

saveCache(config);
