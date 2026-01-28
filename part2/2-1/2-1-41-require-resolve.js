/**
 * 예제 2.1.41 require.resolve() 기본 사용 (main)
 * 실행: node examples/part2/2-1/2-1-41-require-resolve.js
 */
// examples/part2/2-1/2-1-41-require-resolve.js
// 모듈의 실제 경로 확인
console.log(require.resolve('fs'))

// 상대 경로도 가능
console.log(require.resolve('./2-1-41-utils'))

// 존재하지 않는 모듈은 에러
require.resolve('nonexistent-module')
