/**
 * 예제 2.1.33 다른 모듈의 참조가 남아 있는 문제 (a)
 * 실행: node examples/part2/2-1/2-1-33-a.js
 */
// examples/part2/2-1/2-1-33-a.js
let config = require('./2-1-33-config')
function reload() {
  delete require.cache[require.resolve('./2-1-33-config')]
  config = require('./2-1-33-config')  // 새 버전
}

reload()
