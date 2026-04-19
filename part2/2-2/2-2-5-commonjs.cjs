/**
 * 예제 2.2.5 CommonJS의 동기 로딩
 * 실행: node examples/part2/2-2/2-2-5-commonjs.cjs
 */
// examples/part2/2-2/2-2-5-commonjs.cjs
// CommonJS - 동기 로딩
console.log('1. before require')
const fs = require('fs')  // 여기서 블로킹
console.log('2. after require')
// 출력: 1, 2 (순서 보장)
