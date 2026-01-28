/**
 * 예제 2.1.25 module.exports와 exports 동기화
 * 실행: node examples/part2/2-1/2-1-25-exports-sync.js
 */
// examples/part2/2-1/2-1-25-exports-sync.js
// 새 객체로 재할당
module.exports = exports = {
  foo: 'bar'
};

// 이후 exports에 속성 추가 가능
exports.baz = 'qux';

console.log(module.exports);  // { foo: 'bar', baz: 'qux' }
