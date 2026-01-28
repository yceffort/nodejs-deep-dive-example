/**
 * 예제 2.1.11 로드 실패 시 캐시 정리의 중요성 (main)
 * 실행: node examples/part2/2-1/2-1-11-main.js
 */
// examples/part2/2-1/2-1-11-main.js
try {
  require('./2-1-11-broken');
} catch (e) {
  console.log('첫 번째 시도 실패');
}

// 에러 수정 후 다시 시도하면?
try {
  const broken = require('./2-1-11-broken');
  console.log(broken.complete);  // 파일이 수정되었다면 정상 동작해야 함
} catch (e) {
  console.log('두 번째 시도도 실패');
}
