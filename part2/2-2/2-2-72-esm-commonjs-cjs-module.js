/**
 * 예제 2.2.72 ESM에서 CommonJS 로드
 * 실행: node examples/part2/2-2/2-2-72-esm-commonjs-cjs-module.mjs
 */
// examples/part2/2-2/2-2-72-esm-commonjs-cjs-module.js
// 2-2-72-esm-commonjs-cjs-module.js
module.exports = {
  name: 'CommonJS Module',
  greet: function(name) {
    return `Hello, ${name}!`
  }
}
