/**
 * 예제 2.1.29 같은 패키지의 다른 버전이 공존 (main)
 * 실행: node examples/part2/2-1/2-1-29-main.js
 */
// examples/part2/2-1/2-1-29-main.js
const a = require('./2-1-29-package-a')
const b = require('./2-1-29-package-b')

console.log(a.lodash === b.lodash)  // false - 서로 다른 인스턴스!
