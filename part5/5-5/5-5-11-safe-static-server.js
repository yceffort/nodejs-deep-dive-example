/**
 * 예제 5.5.11 base directory 검증이 적용된 안전한 정적 파일 서버
 *
 * safePath() 함수와 WHATWG URL 파싱을 결합한 안전한 정적 파일 서버.
 *
 * 실행: node examples/part5/5-5/5-5-11-safe-static-server.js
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_DIR = path.resolve(import.meta.dirname, 'public');

function safePath(baseDir, reqUrl) {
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

  if (!resolved.startsWith(base) && resolved !== path.resolve(baseDir)) {
    return null;
  }
  return resolved;
}

const server = http.createServer((req, res) => {
  // URL에서 쿼리스트링과 해시를 제거하고 pathname만 추출
  let pathname;
  try {
    pathname = new URL(req.url, 'http://localhost').pathname;
  } catch {
    res.writeHead(400);
    return res.end('Bad Request');
  }

  const filePath = safePath(PUBLIC_DIR, pathname);
  if (filePath === null) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      return res.end('Not Found');
    }
    res.writeHead(200);
    res.end(data);
  });
});

server.listen(3000);
