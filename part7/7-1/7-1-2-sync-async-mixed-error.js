/**
 * 동기 예외와 비동기 에러를 섞는 위험한 패턴
 * 실행: node examples/part7/7-1/7-1-2-sync-async-mixed-error.js
 */

// 잘못된 설계: 같은 함수에서 throw와 콜백 에러를 모두 사용
function readConfig(path, callback) {
  if (typeof path !== 'string') {
    throw new TypeError('path must be a string');   // 동기 예외
  }

  setTimeout(() => {
    if (path === '') {
      callback(new Error('path is empty'));          // 비동기 에러
      return;
    }
    callback(null, { host: 'localhost', port: 3000 });
  }, 10);
}

// 호출자는 try...catch와 콜백 에러 처리를 동시에 해야 한다
try {
  readConfig('', (err, config) => {
    if (err) {
      console.error(`콜백 에러: ${err.message}`);
      return;
    }
    console.log(config);
  });
} catch (e) {
  console.error(`동기 예외: ${e.message}`);
}

// 올바른 설계: 에러 전달 경로를 하나로 통일
function readConfigSafe(path, callback) {
  if (typeof path !== 'string') {
    process.nextTick(callback, new TypeError('path must be a string'));
    return;
  }

  setTimeout(() => {
    if (path === '') {
      callback(new Error('path is empty'));
      return;
    }
    callback(null, { host: 'localhost', port: 3000 });
  }, 10);
}

readConfigSafe(42, (err, config) => {
  if (err) {
    console.error(`통일된 에러 경로: ${err.message}`);
    return;
  }
  console.log(config);
});
