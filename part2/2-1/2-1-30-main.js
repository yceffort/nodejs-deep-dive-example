/**
 * 예제 2.1.30 자식 모듈이 캐시에 남는 문제 (main)
 * 실행: node examples/part2/2-1/2-1-30-main.js
 */
// examples/part2/2-1/2-1-30-main.js
delete require.cache[require.resolve('./2-1-30-config')]
const config = require('./2-1-30-config')  // config.js는 새로 로드

// 하지만 db.js는 캐시에서 삭제되지 않았으므로
// config.js 안에서 require('./2-1-30-db')는 캐시된 버전을 반환한다
