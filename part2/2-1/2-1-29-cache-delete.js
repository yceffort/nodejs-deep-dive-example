/**
 * 예제 2.1.29 캐시 수동 삭제 (main)
 * 실행: node examples/part2/2-1/2-1-29-cache-delete.js
 */
// examples/part2/2-1/2-1-29-cache-delete.js
// 캐시에서 모듈 삭제
delete require.cache[require.resolve('./2-1-29-config')]

// 다시 require하면 파일을 새로 읽어서 로드
const config = require('./2-1-29-config')
console.log(config.version)
