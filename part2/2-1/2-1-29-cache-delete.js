/**
 * 예제 2.1.29~31 캐시 삭제 데모
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-29-cache-delete.js
 */

console.log('=== 캐시 삭제 데모 ===\n')

// 임시 모듈 생성 (실제로는 파일이 필요)
// 여기서는 개념 설명용 코드

console.log('1. 기본 캐시 삭제 방법:')
console.log(`   delete require.cache[require.resolve('./config')]`)
console.log('   → 해당 모듈만 삭제됨\n')

console.log('2. 재귀적 캐시 삭제 함수:')
console.log(`
function clearModuleCache(modulePath) {
  const resolvedPath = require.resolve(modulePath)
  const module = require.cache[resolvedPath]

  if (module) {
    // 자식 모듈들도 재귀적으로 삭제
    module.children.forEach(child => {
      clearModuleCache(child.filename)
    })
    delete require.cache[resolvedPath]
  }
}
`)

console.log('=== 캐시 삭제의 함정 ===')
console.log('1. 자식 모듈은 캐시에 남아 있다')
console.log('2. 다른 모듈이 이미 참조를 보유하고 있다')
console.log('3. 네이티브 모듈(.node)은 다시 로드할 수 없다')
console.log('\n→ 프로덕션에서는 캐시 삭제 대신 프로세스 재시작 권장')
