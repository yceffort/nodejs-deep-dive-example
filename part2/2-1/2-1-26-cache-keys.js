/**
 * 예제 2.1.26 require.cache의 키 확인
 * 실행: node examples/part2/2-1/2-1-26-cache-keys.js
 */
// examples/part2/2-1/2-1-26-cache-keys.js
// require.cache의 실제 모습
console.log(Object.keys(require.cache))
// [
//   '/Users/dev/project/node_modules/express/index.js',
//   '/Users/dev/project/node_modules/express/lib/express.js',
//   '/Users/dev/project/utils.js',
//   ...
// ]
