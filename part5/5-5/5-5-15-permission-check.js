/**
 * 예제 5.5.15 서버 시작 시 Permission Model 설정 검증
 *
 * process.permission.has()로 Permission Model이 올바르게 설정되었는지 확인한다.
 *
 * 실행: node --permission --allow-fs-read=./examples/part5/5-5/public examples/part5/5-5/5-5-15-permission-check.js
 */
import path from 'node:path';

const PUBLIC_DIR = path.resolve(import.meta.dirname, 'public');

// 서버 시작 전 Permission Model 상태 확인
if (process.permission.has('fs.read')) {
  console.warn('경고: 파일 시스템 읽기가 제한되지 않았습니다.');
  console.warn('  --permission --allow-fs-read=./public 플래그로 실행하세요.');
  process.exit(1);
}

if (!process.permission.has('fs.read', PUBLIC_DIR)) {
  console.error(`오류: ${PUBLIC_DIR} 읽기 권한이 없습니다.`);
  process.exit(1);
}

console.log('Permission Model 설정 확인 완료');
console.log(`  읽기 허용: ${PUBLIC_DIR}`);
console.log(`  /etc/passwd 접근: ${process.permission.has('fs.read', '/etc/passwd')}`);
// false
