/**
 * 예제 2.1.41~44 require.resolve() 사용법
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-41-require-resolve.js
 */

const path = require('path')

console.log('=== require.resolve() 기본 사용 ===\n')

// 코어 모듈 경로
console.log('require.resolve("fs"):', require.resolve('fs'))
console.log('require.resolve("path"):', require.resolve('path'))

// 상대 경로
console.log('\nrequire.resolve("./2-1-2-require-main"):')
console.log(' ', require.resolve('./2-1-2-require-main'))

console.log('\n=== require.resolve.paths() ===')
console.log('탐색 경로 확인:')
const searchPaths = require.resolve.paths('lodash')
if (searchPaths) {
  searchPaths.slice(0, 3).forEach((p, i) => {
    console.log(`  ${i + 1}. ${p}`)
  })
  console.log('  ...')
} else {
  console.log('  코어 모듈은 paths가 null')
}

console.log('\n=== 패키지 존재 여부 확인 ===')
function isPackageInstalled(name) {
  try {
    require.resolve(name)
    return true
  } catch {
    return false
  }
}

console.log('fs 설치됨?', isPackageInstalled('fs'))
console.log('nonexistent-package 설치됨?', isPackageInstalled('nonexistent-package'))

console.log('\n=== 패키지 디렉토리 경로 얻기 ===')
// 코어 모듈은 실제 경로가 없으므로 path 모듈 예시
const pathDir = path.dirname(require.resolve('path'))
console.log('path 모듈 위치:', pathDir || '(내장 모듈)')
