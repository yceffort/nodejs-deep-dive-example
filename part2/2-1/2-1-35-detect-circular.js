/**
 * 예제 2.1.35 module.children을 활용한 순환 참조 감지
 * 실행: node examples/part2/2-1/2-1-35-detect-circular.js
 */
// examples/part2/2-1/2-1-35-detect-circular.js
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

const cycle = detectCircular(module)
if (cycle) {
  console.warn('순환 참조 감지:', cycle.join(' → '))
}
