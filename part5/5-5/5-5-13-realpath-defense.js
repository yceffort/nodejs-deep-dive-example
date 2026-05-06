/**
 * 예제 5.5.13 fs.realpath()를 사용한 심볼릭 링크 방어
 *
 * fs.realpath()로 심볼릭 링크를 해석한 뒤 base directory 검증을 재수행한다.
 *
 * 실행: node examples/part5/5-5/5-5-13-realpath-defense.js
 */
import fs from 'node:fs/promises';
import path from 'node:path';

async function safePathWithSymlinkCheck(baseDir, reqUrl) {
  let decoded;
  try {
    decoded = decodeURIComponent(reqUrl);
  } catch {
    return null;
  }
  if (decoded.includes('\0') || decoded.includes('\\')) return null;

  const joined = path.join(baseDir, decoded);
  const resolved = path.resolve(joined);
  const base = path.resolve(baseDir) + path.sep;

  // 1차 검증: 문자열 수준: 명백한 경로 순회를 빠르게 차단
  if (!resolved.startsWith(base) && resolved !== path.resolve(baseDir)) {
    return null;
  }

  // 2차 검증: 심볼릭 링크 해석 후 재검증
  let realPath;
  try {
    realPath = await fs.realpath(resolved);
  } catch {
    return null; // 파일이 존재하지 않으면 차단
  }

  const realBase = await fs.realpath(baseDir);
  const realBaseSep = realBase + path.sep;

  if (!realPath.startsWith(realBaseSep) && realPath !== realBase) {
    return null; // 심볼릭 링크가 기준 디렉토리 밖을 가리킨다
  }

  return realPath;
}

// 사용 예시
const PUBLIC_DIR = path.resolve(import.meta.dirname, 'public');

const safe = await safePathWithSymlinkCheck(PUBLIC_DIR, '/images/logo.png');
console.log('정상 경로:', safe);

const attack = await safePathWithSymlinkCheck(PUBLIC_DIR, '/../../../etc/passwd');
console.log('경로 순회:', attack); // null
