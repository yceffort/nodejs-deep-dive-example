/**
 * error-first 콜백 패턴의 기본 구조
 * 실행: node examples/part7/7-1/7-1-1-error-first-basic.js
 */
import fs from 'node:fs';

// 존재하지 않는 파일 읽기: err에 Error 객체가 전달된다
fs.readFile('/no/such/file.txt', 'utf8', (err, data) => {
  if (err) {
    console.error(`에러 타입: ${err.constructor.name}`);  // Error
    console.error(`에러 코드: ${err.code}`);              // ENOENT
    console.error(`에러 메시지: ${err.message}`);
    return;
  }
  console.log(data);
});

// 존재하는 파일 읽기: err는 null, data에 내용이 전달된다
fs.readFile(new URL(import.meta.url), 'utf8', (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  console.log(`파일 크기: ${data.length}바이트`);
});
