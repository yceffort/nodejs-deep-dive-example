/**
 * 예제 2.1.19 require 함수 래핑
 * 실행: node examples/part2/2-1/2-1-19-require-wrapper.js
 */
// examples/part2/2-1/2-1-19-require-wrapper.js
const originalRequire = require;

require = function(id) {
  console.log(`모듈 로드: ${id}`);
  return originalRequire(id);
};

const fs = require('fs');  // "모듈 로드: fs" 출력
