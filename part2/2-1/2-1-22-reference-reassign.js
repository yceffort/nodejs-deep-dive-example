/**
 * 예제 2.1.22 자바스크립트 참조와 재할당
 * 실행: node examples/part2/2-1/2-1-22-reference-reassign.js
 */
// examples/part2/2-1/2-1-22-reference-reassign.js
function test(obj) {
  obj = { new: 'object' };  // 매개변수 재할당
}

const original = { old: 'object' };
test(original);
console.log(original);  // { old: 'object' } - 변하지 않음
