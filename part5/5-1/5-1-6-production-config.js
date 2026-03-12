/**
 * 예제 5.1.6 프로덕션 환경 최소 권한 실행 예시
 * 실행:
 *   node --permission \
 *     --allow-fs-read=./examples/part5/5-1/config \
 *     --allow-fs-read=./examples/part5/5-1/public \
 *     --allow-fs-write=./examples/part5/5-1/logs \
 *     examples/part5/5-1/5-1-6-production-config.js
 *
 * 실행 전 디렉토리 준비:
 *   mkdir -p examples/part5/5-1/config examples/part5/5-1/public examples/part5/5-1/logs
 *   echo '{"port":3000}' > examples/part5/5-1/config/app.json
 *   echo '<h1>Hello</h1>' > examples/part5/5-1/public/index.html
 */

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const BASE = import.meta.dirname;

// 1) 설정 파일 읽기 — 허용됨
try {
  const config = JSON.parse(
    fs.readFileSync(path.join(BASE, 'config', 'app.json'), 'utf-8'),
  );
  console.log(`[설정] 포트: ${config.port}`);
} catch (err) {
  console.log(`[설정] 읽기 실패: ${err.code}`);
}

// 2) 정적 파일 읽기 — 허용됨
try {
  const html = fs.readFileSync(
    path.join(BASE, 'public', 'index.html'),
    'utf-8',
  );
  console.log(`[정적] index.html 로드 (${html.trim().length}자)`);
} catch (err) {
  console.log(`[정적] 읽기 실패: ${err.code}`);
}

// 3) 로그 기록 — 허용됨
try {
  const logLine = `[${new Date().toISOString()}] 서버 시작\n`;
  fs.appendFileSync(path.join(BASE, 'logs', 'app.log'), logLine);
  console.log('[로그] 기록 완료');
} catch (err) {
  console.log(`[로그] 쓰기 실패: ${err.code}`);
}

// 4) 허용되지 않은 경로 접근 시도
try {
  fs.readFileSync('/etc/shadow');
} catch (err) {
  console.log(`[보안] /etc/shadow 접근 차단: ${err.code}`);
}

// 5) 자식 프로세스 생성 시도 — 차단됨
try {
  execSync('whoami');
} catch (err) {
  console.log(`[보안] child_process 차단: ${err.code}`);
}

console.log('\n최소 권한 원칙이 적용된 상태로 실행 중');
