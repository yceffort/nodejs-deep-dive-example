/**
 * 예제 2.3.20 플러그인 시스템의 Dual Package Hazard
 * 실행: node examples/part2/2-3/2-3-20-app.mjs
 */
// app.mjs
import { getAllPlugins } from 'my-plugin-system'

// 플러그인 로드
import './plugins/logger.mjs'
import { createRequire } from 'module'
const require = createRequire(import.meta.url)
require('./plugins/validator.cjs')

// 플러그인 실행
const plugins = getAllPlugins()
console.log(`로드된 플러그인 수: ${plugins.length}`)

for (const plugin of plugins) {
  plugin.execute({ message: 'Hello', data: { name: 'World' } })
}