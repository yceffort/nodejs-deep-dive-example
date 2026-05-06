/**
 * 예제 2.3.31 상태 파일을 참조하는 ESM 구현
 * 실행: node examples/part2/2-3/2-3-31-dist-index.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 상태 파일 참조 ESM 시연 (../state.cjs 가상 경로)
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