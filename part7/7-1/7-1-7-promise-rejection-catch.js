/**
 * Promise 거부의 전파 경로: .catch()와 async/await의 try...catch
 * 실행: node examples/part7/7-1/7-1-7-promise-rejection-catch.js
 */
import fs from 'node:fs/promises';

// 1. .catch()로 거부를 잡는 체인 방식
fs.readFile('/no/such/file.txt', 'utf8')
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(`[.catch()] 코드=${err.code}, ${err.message}`);
  });

// 2. 거부는 .catch()를 만날 때까지 체인을 따라 전파된다
Promise.reject(new Error('원본 에러'))
  .then(() => console.log('이 핸들러는 건너뛴다'))
  .then(() => console.log('이 핸들러도 건너뛴다'))
  .catch((err) => {
    console.log(`[체인 전파] ${err.message}`);
    return '복구됨';
  })
  .then((val) => {
    console.log(`[복구 후] ${val}`);
  });

// 3. async/await + try...catch: 동기 코드와 동일한 구조로 거부를 잡는다
async function readConfig() {
  try {
    const data = await fs.readFile('/no/such/config.json', 'utf8');
    return JSON.parse(data);
  } catch (err) {
    console.log(`[try...catch] 코드=${err.code}, ${err.message}`);
    return null;
  }
}

readConfig();
