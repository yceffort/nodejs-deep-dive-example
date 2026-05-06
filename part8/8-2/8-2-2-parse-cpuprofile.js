/**
 * 예제 8.2.2: .cpuprofile 파일 직접 파싱
 *
 * .cpuprofile 파일의 samples 배열을 분석하여
 * CPU 시간을 가장 많이 소비한 함수 상위 5개를 출력한다.
 *
 * 실행: node examples/part8/8-2/8-2-2-parse-cpuprofile.js ./profiles/CPU.*.cpuprofile
 */

import { readFileSync } from 'node:fs'

const profile = JSON.parse(readFileSync(process.argv[2], 'utf-8'))
const nodeMap = new Map(profile.nodes.map((n) => [n.id, n]))

const counts = new Map()
for (const id of profile.samples) {
  counts.set(id, (counts.get(id) || 0) + 1)
}

const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5)

const totalSamples = profile.samples.length
console.log(`총 샘플 수: ${totalSamples}\n`)
console.log('Top 5 함수 (Self Time 기준):')
for (const [id, count] of sorted) {
  const node = nodeMap.get(id)
  const pct = ((count / totalSamples) * 100).toFixed(1)
  const { functionName, url, lineNumber } = node.callFrame
  const name = functionName || '(anonymous)'
  const loc = url ? `${url}:${lineNumber + 1}` : '(native)'
  console.log(`  ${pct}% (${count} samples): ${name} at ${loc}`)
}
