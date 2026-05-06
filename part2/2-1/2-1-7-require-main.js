/**
 * 예제 2.1.7 require.main을 활용한 진입점 판별
 * 실행: node examples/part2/2-1/2-1-7-require-main.js
 */
// examples/part2/2-1/2-1-7-require-main.js
function doSomething() {
  console.log('유틸리티 함수 실행')
}

if (require.main === module) {
  // node 2-1-7-require-main.js로 직접 실행했을 때만 이 블록이 실행된다
  console.log('직접 실행됨 - 테스트 모드')
  doSomething()
}

module.exports = { doSomething }
