/**
 * 예제 2.1.13 Module.wrap()의 실제 구현
 * 실행: node examples/part2/2-1/2-1-13-module-wrap.js
 */
// examples/part2/2-1/2-1-13-module-wrap.js
const Module = {}

const wrapper = [
  '(function (exports, require, module, __filename, __dirname) { ',
  '\n});'
];

Module.wrap = function(script) {
  return wrapper[0] + script + wrapper[1];
};
