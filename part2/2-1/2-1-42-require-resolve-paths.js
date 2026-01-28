/**
 * 예제 2.1.42 require.resolve()의 paths 옵션
 * 실행: node examples/part2/2-1/2-1-42-require-resolve-paths.js
 */
// examples/part2/2-1/2-1-42-require-resolve-paths.js
// 특정 경로에서만 모듈 찾기
const customPath = require.resolve('fs', {
  paths: [__dirname]
})

// 현재 모듈의 탐색 경로 확인
console.log(customPath)
console.log(require.resolve.paths('fs'))
// module.paths와 동일한 배열
