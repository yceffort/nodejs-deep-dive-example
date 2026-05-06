/**
 * 예제 2.1.28 Module 인스턴스의 속성
 * 실행: node examples/part2/2-1/2-1-28-module-instance-props.js
 */
// examples/part2/2-1/2-1-28-module-instance-props.js
// 실제로 로드된 모듈 하나를 require.cache에서 꺼내 Module 인스턴스의 속성을 살펴본다.
// 여기서는 Node.js 내장 모듈을 대신 사용할 수 없으므로(내장 모듈은 require.cache에 저장되지 않는다)
// 로컬 파일을 하나 require한 뒤 해당 경로를 조회한다.
require('./2-1-42-utils')

const cacheKeys = Object.keys(require.cache)
const someModule = require.cache[cacheKeys[0]]

console.log('id:', someModule.id)              // 절대 경로 문자열
console.log('filename:', someModule.filename)  // 절대 경로 문자열
console.log('loaded:', someModule.loaded)      // true
console.log('parent:', someModule.parent)      // 이 모듈을 처음 require한 모듈 (deprecated)
console.log('children:', someModule.children)  // 이 모듈이 require한 다른 모듈들
console.log('exports:', someModule.exports)    // 모듈이 내보낸 값
console.log('paths:', someModule.paths)        // node_modules 탐색 경로 배열
