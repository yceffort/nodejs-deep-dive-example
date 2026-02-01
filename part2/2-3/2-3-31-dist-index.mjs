/**
 * 예제 2.3.31 상태 파일을 참조하는 ESM 구현
 * 실행: node examples/part2/2-3/2-3-31-dist-index.mjs
 */
// dist/index.mjs (ESM 구현)
import state from '../state.cjs'

export function getInstance() {
  if (!state.instance) {
    state.instance = { id: Math.random(), createdAt: new Date() }
    console.log('인스턴스 생성:', state.instance.id)
  }
  return state.instance
}

export function registerPlugin(name, plugin) {
  state.plugins.set(name, plugin)
}