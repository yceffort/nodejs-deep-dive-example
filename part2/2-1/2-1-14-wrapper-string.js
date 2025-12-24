/**
 * 예제 2.1.14 래퍼 문자열 직접 확인
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-14-wrapper-string.js
 */

console.log('=== CommonJS 래퍼 문자열 ===\n')
console.log('module.constructor.wrapper:')
console.log(module.constructor.wrapper)

console.log('\n=== 각 부분 설명 ===')
console.log('앞부분 (함수 선언):', JSON.stringify(module.constructor.wrapper[0]))
console.log('뒷부분 (함수 종료):', JSON.stringify(module.constructor.wrapper[1]))
