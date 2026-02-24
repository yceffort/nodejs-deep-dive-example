/**
 * 경로 순회에 취약한 최소한의 정적 파일 서버
 *
 * 실행: node examples/part5/5-5/5-5-2-vulnerable-server.js
 * 테스트: curl http://localhost:3000/../../../etc/passwd
 *
 * ⚠️ 이 코드는 취약점 시연용이며 프로덕션에서 절대 사용하지 말 것
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_DIR = path.join(import.meta.dirname, 'public');

const server = http.createServer((req, res) => {
  // req.url을 검증 없이 path.join에 전달한다
  const filePath = path.join(PUBLIC_DIR, req.url);

  console.log(`요청: ${req.url}`);
  console.log(`변환된 경로: ${filePath}`);
  console.log(`기준 디렉토리 내부: ${filePath.startsWith(PUBLIC_DIR)}`);

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not Found');
      return;
    }
    res.writeHead(200);
    res.end(data);
  });
});

server.listen(3000, () => {
  console.log('서버 시작: http://localhost:3000');
  console.log(`기준 디렉토리: ${PUBLIC_DIR}`);
});
