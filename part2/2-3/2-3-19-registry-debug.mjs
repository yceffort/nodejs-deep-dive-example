/**
 * 예제 2.3.19 레지스트리 디버깅 코드
 *
 * 레지스트리가 중복 생성되었는지 확인하기 위한 디버깅 코드.
 * 각 레지스트리에 고유 ID를 부여하여 분리 여부를 판단한다.
 *
 * 실행: node examples/part2/2-3/2-3-19-registry-debug.mjs
 */

const plugins = new Map()
const registryId = `registry-${Date.now()}-${Math.random().toString(36).slice(2)}`

console.log(`[DEBUG] 레지스트리 생성: ${registryId}`)

export function getRegistryInfo() {
  return {
    id: registryId,
    count: plugins.size,
    plugins: [...plugins.keys()]
  }
}

export function registerPlugin(name, plugin) {
  console.log(`[${registryId}] 플러그인 '${name}' 등록`)
  plugins.set(name, plugin)
}

export function getAllPlugins() {
  return [...plugins.values()]
}

// 테스트
if (import.meta.url === `file://${process.argv[1]}`) {
  console.log('\n=== 레지스트리 디버깅 테스트 ===\n')

  registerPlugin('test-plugin', {
    name: 'test-plugin',
    execute: () => console.log('테스트 플러그인 실행')
  })

  const info = getRegistryInfo()
  console.log('\n레지스트리 정보:')
  console.log('  ID:', info.id)
  console.log('  플러그인 수:', info.count)
  console.log('  플러그인 목록:', info.plugins)

  console.log('\n[진단 방법]')
  console.log('1. 여러 모듈에서 getRegistryInfo()를 호출')
  console.log('2. ID가 다르면 → 레지스트리가 분리된 것 (Dual Package Hazard)')
  console.log('3. ID가 같으면 → 정상 (단일 레지스트리)')
}
