/**
 * 예제 2.1.19 exports와 module.exports의 초기화
 * 실행: node examples/part2/2-1/2-1-19-exports-init.js
 */
// examples/part2/2-1/2-1-19-exports-init.js
// Node.js 내부에서 일어나는 일 (개념적 설명)
function Module(filename, parent) {
  this.filename = filename
  this.parent = parent
  this.exports = {}
}

const filename = 'mock.js'
const parent = null
const wrapper = () => {}
const module = new Module(filename, parent);
module.exports = {};           // 빈 객체 생성
const exports = module.exports; // exports는 같은 객체를 참조

// 래퍼 함수 호출
wrapper(exports, require, module, __filename, __dirname);
