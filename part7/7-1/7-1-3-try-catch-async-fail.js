/**
 * try...catch가 비동기 콜백의 에러를 잡지 못하는 이유
 * 실행: node examples/part7/7-1/7-1-3-try-catch-async-fail.js
 */
import fs from 'node:fs';

// try...catch는 이 에러를 잡지 못한다
try {
  fs.readFile('/no/such/file.txt', 'utf8', (err, data) => {
    if (err) {
      throw err;  // 새로운 콜 스택에서 던져진다
    }
    console.log(data);
  });
} catch (e) {
  // 이 블록은 절대 실행되지 않는다
  console.log('catch에서 잡힘:', e.message);
}

console.log('try...catch 블록을 정상적으로 통과했다');
// 이후 콜백에서 던진 에러는 uncaughtException으로 프로세스를 종료시킨다
