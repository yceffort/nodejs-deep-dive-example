/**
 * 예제 2.3.37 ESM 플러그인 레지스트리 구현
 * 실행: node examples/part2/2-3/2-3-37-dist-index.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ESM 플러그인 레지스트리 구현 (../state.cjs 가상 경로)
 */
// dist/index.mjs
import state from '../state.cjs'

export function registerPlugin(name, plugin) {
  if (state.plugins.has(name)) {
    console.warn(`플러그인 '${name}'이 이미 등록됨. 덮어쓰기.`)
  }
  state.plugins.set(name, plugin)
  console.log(`플러그인 '${name}' 등록. 총 ${state.plugins.size}개`)
}

export function getPlugin(name) {
  return state.plugins.get(name)
}

export function getAllPlugins() {
  return [...state.plugins.values()]
}

export function registerHook(event, handler) {
  if (!state.hooks.has(event)) {
    state.hooks.set(event, [])
  }
  state.hooks.get(event).push(handler)
}

export function executeHooks(event, context) {
  const handlers = state.hooks.get(event) || []
  for (const handler of handlers) {
    handler(context)
  }
}