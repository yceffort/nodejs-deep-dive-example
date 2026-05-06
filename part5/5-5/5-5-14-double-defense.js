/**
 * 예제 5.5.14 애플리케이션 검증과 Permission Model의 이중 방어
 *
 * safePath()로 1차 방어, Permission Model로 2차 방어를 수행하는 서버.
 *
 * 실행: node --permission --allow-fs-read=./public --allow-fs-read=./node_modules --allow-fs-read=./src examples/part5/5-5/5-5-14-double-defense.js
 */
import http from 'node:http';
import fs from 'node:fs/promises';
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

const server = http.createServer(async (req, res) => {
  let pathname;
  try {
    pathname = new URL(req.url, 'http://localhost').pathname;
  } catch {
    res.writeHead(400);
    return res.end('Bad Request');
  }

  // 1차 방어: 애플리케이션 수준 경로 검증
  const filePath = safePath(PUBLIC_DIR, pathname);
  if (filePath === null) {
    res.writeHead(403);
    return res.end('Forbidden');
  }

  try {
    // 2차 방어: Permission Model이 fs.readFile 호출을 감시
    const data = await fs.readFile(filePath);
    res.writeHead(200);
    res.end(data);
  } catch (err) {
    if (err.code === 'ERR_ACCESS_DENIED') {
      // Permission Model이 차단: 검증 로직에 미발견 버그가 있을 수 있다
      console.error(`[Permission Model 차단] ${err.permission}: ${err.resource}`);
      res.writeHead(403);
      return res.end('Forbidden');
    }
    res.writeHead(404);
    res.end('Not Found');
  }
});

server.listen(3000);
