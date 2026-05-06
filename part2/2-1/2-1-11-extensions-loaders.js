/**
 * 예제 2.1.11 확장자별 로더 구현 (단순화)
 * 실행: node examples/part2/2-1/2-1-11-extensions-loaders.js
 */
// examples/part2/2-1/2-1-11-extensions-loaders.js
const fs = { readFileSync: () => '{}' }
const Module = { _extensions: {} }
const mockModule = { _compile: () => {} }

// .js 파일 로더
Module._extensions['.js'] = function(module, filename) {
  const content = fs.readFileSync(filename, 'utf8');
  module._compile(content, filename);
};

// .json 파일 로더
Module._extensions['.json'] = function(module, filename) {
  const content = fs.readFileSync(filename, 'utf8');
  module.exports = JSON.parse(content);
};

// .node 파일 로더 (네이티브 애드온)
Module._extensions['.node'] = function(module, filename) {
  return process.dlopen(module, filename);
};

Module._extensions['.js'](mockModule, 'sample.js')
