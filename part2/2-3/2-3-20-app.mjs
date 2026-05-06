/**
 * 예제 2.3.20 플러그인 시스템의 Dual Package Hazard
 * 실행: node examples/part2/2-3/2-3-20-app.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 플러그인 시스템 Dual Package Hazard 시연 (외부 패키지 의존)
 */
// app.mjs
import { getAllPlugins } from 'my-plugin-system'

// 플러그인 로드
import './plugins/logger.mjs'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
require('./plugins/validator.cjs')

// 플러그인 실행
const plugins = getAllPlugins()
console.log(`로드된 플러그인 수: ${plugins.length}`)

for (const plugin of plugins) {
  plugin.execute({ message: 'Hello', data: { name: 'World' } })
}
