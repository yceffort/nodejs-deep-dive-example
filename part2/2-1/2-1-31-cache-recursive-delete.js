/**
 * 예제 2.1.31 재귀적 캐시 삭제
 * 실행: node examples/part2/2-1/2-1-31-cache-recursive-delete.js
 */
// examples/part2/2-1/2-1-31-cache-recursive-delete.js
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
