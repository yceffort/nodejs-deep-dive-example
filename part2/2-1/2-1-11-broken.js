/**
 * 예제 2.1.11 로드 실패 시 캐시 정리의 중요성 (broken)
 * 실행: node examples/part2/2-1/2-1-11-main.js
 */
// examples/part2/2-1/2-1-11-broken.js
module.exports.working = true;
throw new Error('로드 중 에러 발생');
module.exports.complete = true;  // 이 줄은 실행되지 않음
