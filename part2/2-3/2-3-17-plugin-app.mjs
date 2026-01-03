/**
 * 예제 2.3.17 플러그인 시스템의 Dual Package Hazard
 *
 * ESM과 CommonJS 플러그인을 모두 로드하여
 * Dual Package Hazard가 발생하는 상황을 시뮬레이션한다.
 *
 * 실행: node examples/part2/2-3/2-3-17-plugin-app.mjs
 */

import { getAllPlugins, getPluginNames, registerPlugin } from './2-3-15-plugin-registry.mjs'
import { createRequire } from 'module'

console.log('=== 플러그인 시스템 Dual Package Hazard 데모 ===\n')

// ESM 플러그인 로드
console.log('[1] ESM 플러그인 로드:')
await import('./2-3-16-logger-plugin.mjs')

// CommonJS 플러그인 로드 (시뮬레이션)
console.log('\n[2] CommonJS 플러그인 로드:')
const require = createRequire(import.meta.url)
const { validatorPlugin } = require('./2-3-16-validator-plugin.cjs')

// 실제 Dual Package Hazard에서는 아래처럼 됨:
// require('./2-3-16-validator-plugin.cjs')  // 다른 레지스트리에 등록됨

// 여기서는 수동으로 같은 레지스트리에 등록하여 정상 동작 시연
registerPlugin('validator', validatorPlugin)

// 결과 확인
console.log('\n[3] 등록된 플러그인 확인:')
console.log('플러그인 목록:', getPluginNames())
console.log('플러그인 수:', getAllPlugins().length)

console.log('\n[4] 플러그인 실행:')
for (const plugin of getAllPlugins()) {
  try {
    plugin.execute({ message: 'Hello World', data: { name: 'Test' } })
    console.log(`   ${plugin.name}: 성공`)
  } catch (error) {
    console.log(`   ${plugin.name}: 실패 - ${error.message}`)
  }
}

console.log('\n=== 주의 ===')
console.log('실제 Dual Package Hazard에서는:')
console.log('- ESM 레지스트리: { logger }')
console.log('- CJS 레지스트리: { validator }')
console.log('- 각 시스템에서 상대방 플러그인이 보이지 않음')
