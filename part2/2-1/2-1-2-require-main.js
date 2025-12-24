/**
 * 예제 2.1.2 require.main을 활용한 진입점 판별
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-2-require-main.js  # 직접 실행
 *   node -e "require('./examples/part2/2-1/2-1-2-require-main')"  # require로 로드
 */

function doSomething() {
  console.log('유틸리티 함수 실행')
}

if (require.main === module) {
  // node 2-1-2-require-main.js로 직접 실행했을 때만 이 블록이 실행된다
  console.log('직접 실행됨 - 테스트 모드')
  doSomething()
} else {
  console.log('다른 모듈에서 require됨')
}

module.exports = { doSomething }
