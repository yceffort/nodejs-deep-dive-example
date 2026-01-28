/**
 * 예제 2.2.4 ESM의 동적 import()
 * 실행: node examples/part2/2-2/2-2-4-esm-import.js
 */
// examples/part2/2-2/2-2-4-esm-import.js
// ESM - 동적 import (Promise 반환)
async function loadPlugin(name) {
  const plugin = await import(`./plugins/${name}.js`)
  return plugin.default
}

// 조건부 로딩
if (process.env.NODE_ENV === 'production') {
  const { default: prodLogger } = await import('./2-2-4-esm-import-prod-logger.mjs')
  prodLogger.init()
}
