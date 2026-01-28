/**
 * 예제 2.2.63 다양한 위치에서 동적 import 사용
 * 실행: node examples/part2/2-2/2-2-63-import.js
 */
// examples/part2/2-2/2-2-63-import.js
// 함수 내부에서
async function loadPlugin(name) {
  const plugin = await import(`./plugins/${name}.js`)
  return plugin.default
}

// 조건문 내부에서
if (process.env.NODE_ENV === 'development') {
  const devTools = await import('./2-2-63-import-dev-tools.mjs')
  devTools.enableDebugMode()
}

// try-catch 내부에서
try {
  const optional = await import('optional-dependency')
  optional.init()
} catch (e) {
  console.log('optional-dependency를 찾을 수 없음')
}
