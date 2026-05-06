/**
 * 예제 2.1.10 module.load()의 핵심 로직 (단순화)
 * 실행: node examples/part2/2-1/2-1-10-module-load-method.js
 */
// examples/part2/2-1/2-1-10-module-load-method.js
const path = require('path')
const Module = function() {}
Module._nodeModulePaths = () => []
Module._extensions = {
  '.js': () => {},
  '.json': () => {},
  '.node': () => {}
}
const findLongestRegisteredExtension = () => '.js'

Module.prototype.load = function(filename) {
  this.filename = filename;
  this.paths = Module._nodeModulePaths(path.dirname(filename));

  // 확장자 추출: '.js', '.json', '.node' 등
  const extension = findLongestRegisteredExtension(filename);

  // 확장자별 로더 호출
  Module._extensions[extension](this, filename);

  this.loaded = true;
};
