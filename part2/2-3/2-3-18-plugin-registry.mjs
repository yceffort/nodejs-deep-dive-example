/**
 * 예제 2.3.18 플러그인 레지스트리 구현
 * 실행: node examples/part2/2-3/2-3-18-plugin-registry.mjs
 */
// plugin-registry.mjs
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