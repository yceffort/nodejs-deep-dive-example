/**
 * 예제 2.3.6 두 파일의 독립된 싱글톤
 * 실행: node examples/part2/2-3/2-3-6-dist-index.cjs
 */
// dist/index.cjs
let instance = null
module.exports.getInstance = function() {
  if (!instance) instance = { id: Math.random() }
  return instance
}