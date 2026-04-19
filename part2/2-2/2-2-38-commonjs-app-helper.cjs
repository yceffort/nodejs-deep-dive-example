/**
 * 예제 2.2.38 의존 파일
 * 실행: node examples/part2/2-2/2-2-38-commonjs-app.cjs
 */
// examples/part2/2-2/2-2-38-commonjs-app-helper.cjs
const api = {
  format: function() { return 'format' },
  init: function() {},
}
module.exports = api
