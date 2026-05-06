/**
 * 예제 2.1.25 module.exports로 클래스 내보내기 (main)
 * 실행: node examples/part2/2-1/2-1-25-main.js
 */
// examples/part2/2-1/2-1-25-main.js
const Logger = require('./2-1-25-logger');
const logger = new Logger();
logger.log('Hello');  // [LOG] Hello
