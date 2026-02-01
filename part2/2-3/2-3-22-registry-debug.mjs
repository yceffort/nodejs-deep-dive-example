/**
 * 예제 2.3.22 레지스트리 디버깅 코드
 * 실행: node examples/part2/2-3/2-3-22-registry-debug.mjs
 */
// plugin-registry.mjs에 디버깅 코드 추가
const registryId = `registry-${Date.now()}-${Math.random().toString(36).slice(2)}`

export function getRegistryInfo() {
  return {
    id: registryId,
    count: plugins.size,
    plugins: [...plugins.keys()]
  }
}

// 등록 시 로그 강화
export function registerPlugin(name, plugin) {
  console.log(`[${registryId}] 플러그인 '${name}' 등록`)
  plugins.set(name, plugin)
}