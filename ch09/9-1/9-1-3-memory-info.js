/**
 * 9.1.3 컨테이너 메모리 인식 결과 검증 헬퍼
 *
 * V8이 cgroup 메모리 한도를 어떻게 인식했는지, 그리고 그 결과로
 * old generation 한도를 얼마로 잡았는지 한 번에 확인한다.
 *
 * 컨테이너 부팅 직후(예: 헬스체크 통과 전)에 한 번 실행하여
 * 자동 사이징 결과를 로그로 남기는 용도로 활용한다.
 *
 * 실행: node 9-1-3-memory-info.js
 */
import v8 from 'node:v8'
import os from 'node:os'

function formatMiB(bytes) {
  return `${(bytes / 1024 / 1024).toFixed(1)} MiB`
}

const constrained = process.constrainedMemory()
const available = process.availableMemory()
const total = os.totalmem()
const heap = v8.getHeapStatistics()

console.log('--- Memory recognition ---')
console.log(`Host total memory:        ${formatMiB(total)}`)
console.log(
  `Container limit (cgroup): ${
    constrained === 0 ? 'unlimited or unknown' : formatMiB(constrained)
  }`,
)
console.log(`Available within limit:   ${formatMiB(available)}`)
console.log()
console.log('--- V8 heap configuration ---')
console.log(`heap_size_limit:          ${formatMiB(heap.heap_size_limit)}`)
console.log(`total_heap_size:          ${formatMiB(heap.total_heap_size)}`)
console.log(`used_heap_size:           ${formatMiB(heap.used_heap_size)}`)
