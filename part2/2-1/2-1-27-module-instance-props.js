/**
 * 예제 2.1.27 Module 인스턴스의 속성
 * 실행: node examples/part2/2-1/2-1-27-module-instance-props.js
 */
// examples/part2/2-1/2-1-27-module-instance-props.js
const someModule = require.cache['/Users/dev/project/utils.js']

console.log(someModule.id)        // '/Users/dev/project/utils.js'
console.log(someModule.filename)  // '/Users/dev/project/utils.js'
console.log(someModule.loaded)    // true
console.log(someModule.parent)    // 이 모듈을 처음 require한 모듈 (deprecated)
console.log(someModule.children)  // 이 모듈이 require한 다른 모듈들
console.log(someModule.exports)   // 모듈이 내보낸 값
console.log(someModule.paths)     // node_modules 탐색 경로 배열
