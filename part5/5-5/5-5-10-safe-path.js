/**
 * 예제 5.5.10 완전한 base directory 검증 패턴
 *
 * 디코딩 → 정규화 → 검증 순서를 준수하는 경로 순회 방어 함수.
 *
 * 실행: node examples/part5/5-5/5-5-10-safe-path.js
 */
import path from 'node:path';

const PUBLIC_DIR = '/app/public';

function safePath(baseDir, reqUrl) {
  // 1단계: 디코딩: 가장 먼저, 정확히 한 번
  let decoded;
  try {
    decoded = decodeURIComponent(reqUrl);
  } catch {
    return null;
  }
  if (decoded.includes('\0') || decoded.includes('\\')) return null;

  // 2단계: 정규화: join으로 결합 후 resolve로 절대 경로 도출
  const joined = path.join(baseDir, decoded);
  const resolved = path.resolve(joined);

  // 3단계: 검증: 디렉토리 구분자를 포함한 접두사 비교
  const base = path.resolve(baseDir) + path.sep;
  if (!resolved.startsWith(base) && resolved !== path.resolve(baseDir)) {
    return null; // 기준 디렉토리 밖: 차단
  }

  return resolved;
}

// 정상 요청
console.log(safePath(PUBLIC_DIR, '/images/logo.png'));
// /app/public/images/logo.png

// 평문 경로 순회: 차단
console.log(safePath(PUBLIC_DIR, '/../../../etc/passwd'));
// null

// URL 인코딩 경로 순회: 차단
console.log(safePath(PUBLIC_DIR, '/%2e%2e/%2e%2e/etc/passwd'));
// null

// 형제 디렉토리 접근: 차단
console.log(safePath(PUBLIC_DIR, '/../public-secret/credentials.json'));
// null

// 기준 디렉토리 자체: 허용
console.log(safePath(PUBLIC_DIR, '/'));
// /app/public
