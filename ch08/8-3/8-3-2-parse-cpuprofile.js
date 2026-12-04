/**
 * 예제 8.3.2: .cpuprofile 파일 직접 파싱
 *
 * .cpuprofile 파일의 samples 배열을 분석하여
 * CPU 시간을 가장 많이 소비한 함수 상위 5개를 출력한다.
 *
 * 실행: node examples/ch08/8-3/8-3-2-parse-cpuprofile.js ./profiles/CPU.*.cpuprofile
 */

import { readFileSync } from 'node:fs'

const profile = JSON.parse(readFileSync(process.argv[2], 'utf-8'))
const nodeMap = new Map(profile.nodes.map((n) => [n.id, n]))

// 같은 함수라도 호출 경로마다 노드가 따로 있으므로, 함수(이름과 위치) 단위로 합산한다
function label(id) {
  const { functionName, url, lineNumber } = nodeMap.get(id).callFrame
  const name = functionName || '(anonymous)'
  const loc = url ? `${url}:${lineNumber + 1}` : '(native)'
  return `${name} at ${loc}`
}

const counts = new Map()
for (const id of profile.samples) {
  const key = label(id)
  counts.set(key, (counts.get(key) || 0) + 1)
}

const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)

const totalSamples = profile.samples.length
console.log(`총 샘플 수: ${totalSamples}\n`)
console.log('Top 5 함수 (Self Time 기준):')
for (const [key, count] of sorted) {
  const pct = ((count / totalSamples) * 100).toFixed(1)
  console.log(`  ${pct}% (${count} samples): ${key}`)
}
