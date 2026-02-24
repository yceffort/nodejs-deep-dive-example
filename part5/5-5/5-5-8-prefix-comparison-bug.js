/**
 * CVE-2014-6394에서 발견된 접두사 비교 버그의 원리를 보여주는 예제
 *
 * 실행: node examples/part5/5-5/5-5-8-prefix-comparison-bug.js
 */
import path from 'node:path';

const root = '/app/public';

// 취약한 검증: root 끝에 구분자가 없다
function vulnerableCheck(filePath) {
  const normalized = path.normalize(filePath);
  const normalizedRoot = path.normalize(root);

  if (!normalized.startsWith(normalizedRoot)) {
    return '차단';
  }
  return '허용: ' + normalized;
}

// 안전한 검증: root 끝에 구분자를 추가한다
function safeCheck(filePath) {
  const normalized = path.normalize(filePath);
  const normalizedRoot = path.normalize(root + path.sep);

  if (!normalized.startsWith(normalizedRoot) && normalized !== path.normalize(root)) {
    return '차단';
  }
  return '허용: ' + normalized;
}

// 정상 경로
console.log('[정상 경로]');
console.log('  취약:', vulnerableCheck('/app/public/images/logo.png'));
console.log('  안전:', safeCheck('/app/public/images/logo.png'));

// 공격 경로: /app/public-secret/credentials.json
// /app/public 과 /app/public-secret 은 접두사가 같다
console.log('\n[접두사 겹침 공격]');
console.log('  취약:', vulnerableCheck('/app/public-secret/credentials.json'));
// 허용 — /app/public 으로 시작하므로 통과
console.log('  안전:', safeCheck('/app/public-secret/credentials.json'));
// 차단 — /app/public/ 로 시작하지 않으므로 차단
