/**
 * 예제 2.1.40 module.paths 확인
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-40-module-paths.js
 */

console.log('=== node_modules 탐색 경로 (module.paths) ===\n')

console.log('현재 파일:', __filename)
console.log('\nmodule.paths:')
module.paths.forEach((p, i) => {
  console.log(`  ${i + 1}. ${p}`)
})

console.log('\n=== 탐색 순서 설명 ===')
console.log('패키지명으로 require할 때 (예: require("lodash"))')
console.log('위 경로를 순서대로 탐색하여 첫 번째로 찾은 모듈을 로드')
console.log('\n현재 디렉토리부터 루트까지 모든 node_modules를 탐색')
