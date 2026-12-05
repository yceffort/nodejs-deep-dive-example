/**
 * 예제 2.2.36 의존 파일
 * 실행: node examples/ch02/2-2/2-2-36-commonjs-app.cjs
 */
// examples/ch02/2-2/2-2-36-commonjs-app-helper.cjs
console.log('helper.js 평가')
const api = {
  format: function() { return 'format' },
  init: function() {},
}
module.exports = api
