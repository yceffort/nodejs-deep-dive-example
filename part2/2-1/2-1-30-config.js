/**
 * 예제 2.1.30 자식 모듈이 캐시에 남는 문제 (config)
 * 실행: node examples/part2/2-1/2-1-30-main.js
 */
// examples/part2/2-1/2-1-30-config.js
const db = require('./2-1-30-db')  // db.js를 require
module.exports = { db, setting: 'value' }
