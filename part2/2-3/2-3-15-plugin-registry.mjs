/**
 * 예제 2.3.15 플러그인 레지스트리 구현
 *
 * 싱글톤 패턴의 플러그인 레지스트리.
 * Dual Package Hazard 상황에서는 ESM과 CommonJS에서 각각 별도의 레지스트리가 생성된다.
 *
 * 실행: node examples/part2/2-3/2-3-15-plugin-registry.mjs
 */

const plugins = new Map()

export function registerPlugin(name, plugin) {
  if (plugins.has(name)) {
    console.warn(`플러그인 '${name}'이 이미 등록되어 있습니다. 덮어씁니다.`)
  }
  plugins.set(name, plugin)
  console.log(`플러그인 '${name}' 등록 완료. 총 ${plugins.size}개`)
}

export function getPlugin(name) {
  return plugins.get(name)
}

export function getAllPlugins() {
  return [...plugins.values()]
}

export function getPluginNames() {
  return [...plugins.keys()]
}

// 테스트
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('=== 플러그인 레지스트리 테스트 ===\n')

  registerPlugin('logger', {
    name: 'logger',
    execute: (ctx) => console.log(`[LOG] ${ctx.message}`)
  })

  registerPlugin('validator', {
    name: 'validator',
    execute: (ctx) => {
      if (!ctx.data) throw new Error('데이터가 없습니다')
    }
  })

  console.log('\n등록된 플러그인:', getPluginNames())

  console.log('\n플러그인 실행:')
  for (const plugin of getAllPlugins()) {
    plugin.execute({ message: 'Hello', data: { name: 'World' } })
  }
}
