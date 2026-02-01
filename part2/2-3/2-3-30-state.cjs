/**
 * 예제 2.3.30 상태 전용 CommonJS 파일
 * 실행: node examples/part2/2-3/2-3-30-state.cjs
 */
// state.cjs - 상태 전용 파일
module.exports = {
  instance: null,
  plugins: new Map(),
  config: {}
}