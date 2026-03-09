/**
 * 예제 5.5.12 심볼릭 링크를 통한 base directory 검증 우회
 *
 * path.resolve()는 순수 문자열 연산이므로 심볼릭 링크를 인식하지 못한다.
 * 기준 디렉토리 안의 심볼릭 링크가 외부 파일을 가리키면 검증을 우회할 수 있다.
 *
 * 실행: node examples/part5/5-5/5-5-12-symlink-bypass.js
 */
import path from 'node:path';

const PUBLIC_DIR = '/app/public';

function safePath(baseDir, reqUrl) {
  const decoded = decodeURIComponent(reqUrl);
  const joined = path.join(baseDir, decoded);
  const resolved = path.resolve(joined);
  const base = path.resolve(baseDir) + path.sep;

  if (!resolved.startsWith(base) && resolved !== path.resolve(baseDir)) {
    return null;
  }
  return resolved;
}

// 심볼릭 링크 경로 — safePath 검증을 통과한다
const result = safePath(PUBLIC_DIR, '/uploads/innocent.txt');
console.log(result);
// /app/public/uploads/innocent.txt — 기준 디렉토리 안이므로 허용

// 그러나 실제로 fs.readFile이 읽는 파일은 /etc/passwd다
// (ln -s /etc/passwd /app/public/uploads/innocent.txt 가 설정된 경우)
