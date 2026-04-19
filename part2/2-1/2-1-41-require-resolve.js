/**
 * 예제 2.1.41 require.resolve() 기본 사용 (main)
 * 실행: node examples/part2/2-1/2-1-41-require-resolve.js
 */
// examples/part2/2-1/2-1-41-require-resolve.js
// 모듈의 실제 경로 확인
console.log(require.resolve('fs'))

// 상대 경로도 가능
console.log(require.resolve('./2-1-41-utils'))

// 존재하지 않는 모듈은 MODULE_NOT_FOUND 에러를 던진다.
try {
  require.resolve('nonexistent-module')
} catch (err) {
  console.log('에러 코드:', err.code)       // 'MODULE_NOT_FOUND'
  console.log('에러 메시지:', err.message)  // "Cannot find module 'nonexistent-module'"
}
