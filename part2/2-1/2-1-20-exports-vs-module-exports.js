/**
 * 예제 2.1.20~2.1.22 exports vs module.exports 비교
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-20-exports-vs-module-exports.js
 */

console.log('=== 1. 초기 상태 ===')
console.log('exports === module.exports:', exports === module.exports)  // true

console.log('\n=== 2. exports에 속성 추가 ===')
exports.foo = 'bar'
console.log('exports.foo:', exports.foo)  // 'bar'
console.log('module.exports.foo:', module.exports.foo)  // 'bar'
console.log('exports === module.exports:', exports === module.exports)  // true (여전히 같은 객체)

console.log('\n=== 3. exports 재할당 (잘못된 방법) ===')
exports = { newProp: 'value' }
console.log('exports:', exports)  // { newProp: 'value' }
console.log('module.exports:', module.exports)  // { foo: 'bar' } - 변하지 않음!
console.log('exports === module.exports:', exports === module.exports)  // false

console.log('\n=== 4. 참조 동작 설명 ===')
function test(obj) {
  obj = { new: 'object' }  // 매개변수 재할당
}

const original = { old: 'object' }
test(original)
console.log('original 객체:', original)  // { old: 'object' } - 변하지 않음

console.log('\n=== 결론 ===')
console.log('exports를 재할당하면 module.exports와의 연결이 끊어집니다.')
console.log('require()가 반환하는 것은 항상 module.exports입니다.')
