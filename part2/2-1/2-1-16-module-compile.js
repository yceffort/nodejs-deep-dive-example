/**
 * 예제 2.1.16 module._compile()의 핵심 로직 (단순화)
 * 실행: node examples/part2/2-1/2-1-16-module-compile.js
 */
// examples/part2/2-1/2-1-16-module-compile.js
const vm = require('vm')
const path = require('path')
const Module = function() { this.exports = {} }
const makeRequireFunction = () => () => {}

Module.prototype._compile = function(content, filename) {
  // 1. V8에게 컴파일 요청
  // vm.compileFunction()은 래퍼 함수를 직접 생성한다
  // 두 번째 인자로 매개변수 이름을 전달하면 해당 매개변수를 받는 함수가 만들어진다
  const compiledWrapper = vm.compileFunction(
    content,
    ['exports', 'require', 'module', '__filename', '__dirname'],
    { filename }
  );

  // 2. 컴파일된 함수 실행
  const dirname = path.dirname(filename);
  const require = makeRequireFunction(this);

  compiledWrapper.call(
    this.exports,      // this 바인딩
    this.exports,      // exports
    require,           // require
    this,              // module
    filename,          // __filename
    dirname            // __dirname
  );
};
