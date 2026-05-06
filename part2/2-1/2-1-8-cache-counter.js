/**
 * 예제 2.1.8 모듈 캐싱 동작 확인 - counter 모듈
 *
 * 이 파일은 2-1-3-cache-main.js에서 require됩니다.
 */

console.log('counter.js 로드됨')

let count = 0

module.exports = {
  increment: () => ++count,
  getCount: () => count
}
