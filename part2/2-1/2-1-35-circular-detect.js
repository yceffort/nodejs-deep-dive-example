/**
 * 예제 2.1.35 순환 참조 감지 유틸리티
 *
 * 실행 방법:
 *   node examples/part2/2-1/2-1-35-circular-detect.js
 */

function detectCircular(mod, seen = new Set()) {
  if (seen.has(mod.filename)) {
    return [mod.filename]
  }

  seen.add(mod.filename)

  for (const child of mod.children) {
    const cycle = detectCircular(child, new Set(seen))
    if (cycle) {
      return [mod.filename, ...cycle]
    }
  }

  return null
}

console.log('=== 순환 참조 감지 유틸리티 ===\n')

// 현재 모듈에서 순환 참조 체크
const cycle = detectCircular(module)
if (cycle) {
  console.log('순환 참조 감지:', cycle.join(' → '))
} else {
  console.log('순환 참조 없음')
}

console.log('\n=== 감지 함수 설명 ===')
console.log('1. module.children을 재귀 탐색')
console.log('2. 이미 방문한 filename이 다시 나타나면 순환')
console.log('3. 순환 경로를 배열로 반환')
