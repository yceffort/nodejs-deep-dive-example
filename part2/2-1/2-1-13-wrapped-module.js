/**
 * 예제 2.1.13 래퍼 함수로 감싸진 모듈 코드
 * 실행: node examples/part2/2-1/2-1-13-wrapped-module.js
 */
// examples/part2/2-1/2-1-13-wrapped-module.js
(function (exports, require, module, __filename, __dirname) {
  const message = 'Hello';
  module.exports = function greet(name) {
    return `${message}, ${name}!`;
  };
});
