/**
 * 예제 2.1.20 exports와 module.exports의 초기화
 * 실행: node examples/part2/2-1/2-1-20-exports-init.js
 */
// examples/part2/2-1/2-1-20-exports-init.js
// Node.js 내부에서 일어나는 일 (개념적 설명)
// 주의: CJS 래퍼가 자동으로 주입하는 module/exports와의 충돌을 피하기 위해
// 로컬 변수에는 myModule/myExports 이름을 사용한다.
function MockModule(filename, parent) {
  this.filename = filename
  this.parent = parent
  this.exports = {}
}

const mockFilename = 'mock.js'
const mockParent = null
const wrapper = (exports, require, module) => {
  exports.greeting = 'hello'
}
const myModule = new MockModule(mockFilename, mockParent)
myModule.exports = {}                  // 빈 객체 생성
const myExports = myModule.exports     // myExports는 같은 객체를 참조

// 래퍼 함수 호출 (실제 CJS 래퍼와 동일한 시그니처)
wrapper(myExports, require, myModule, __filename, __dirname)

console.log('myModule.exports:', myModule.exports)
console.log('myExports === myModule.exports:', myExports === myModule.exports)
