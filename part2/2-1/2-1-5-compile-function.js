/**
 * 예제 2.1.5 vm.compileFunction() 호출 예시
 * 실행: node examples/part2/2-1/2-1-5-compile-function.js
 */
// examples/part2/2-1/2-1-5-compile-function.js
const { compileFunction } = require('vm')
const content = 'return 1'
const filename = 'sample.js'

const compiledWrapper = compileFunction(
  content,                              // 모듈 소스 코드
  ['exports', 'require', 'module', '__filename', '__dirname'],
  { filename }                          // 파일 경로
)
