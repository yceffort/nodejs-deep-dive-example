/**
 * 예제 2.3.32 상태 파일을 참조하는 CommonJS 구현
 * 실행: node examples/part2/2-3/2-3-32-dist-index.cjs
 */
// dist/index.cjs (CommonJS 구현)
const state = require('../state.cjs')

function getInstance() {
  if (!state.instance) {
    state.instance = { id: Math.random(), createdAt: new Date() }
    console.log('인스턴스 생성:', state.instance.id)
  }
  return state.instance
}

function registerPlugin(name, plugin) {
  state.plugins.set(name, plugin)
}

module.exports = { getInstance, registerPlugin }