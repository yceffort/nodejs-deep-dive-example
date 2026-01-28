/**
 * 예제 2.1.24 module.exports로 클래스 내보내기 (logger)
 * 실행: node examples/part2/2-1/2-1-24-main.js
 */
// examples/part2/2-1/2-1-24-logger.js
class Logger {
  log(message) {
    console.log(`[LOG] ${message}`);
  }
}

module.exports = Logger;
