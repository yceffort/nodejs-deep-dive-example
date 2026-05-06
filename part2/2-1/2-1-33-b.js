/**
 * 예제 2.1.33 다른 모듈의 참조가 남아 있는 문제 (b)
 * 실행: node examples/part2/2-1/2-1-33-b.js
 */
// examples/part2/2-1/2-1-33-b.js
const config = require('./2-1-33-config')  // 예전 버전을 계속 참조
console.log('b.js config value:', config.value)
