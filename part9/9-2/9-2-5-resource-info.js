/**
 * 9.2.5.1 / 9.2.5.3 검증용 — Lambda execution environment의 자원 인식 결과
 *
 * 함수의 Memory 설정이 V8 힙 한도 / process.constrainedMemory() /
 * UV_THREADPOOL_SIZE 등에 어떻게 반영되는지 한 번에 확인한다.
 * 메모리 설정값을 바꿔가며 invoke하면 9.2.5.1 (메모리 ↔ CPU 비례) 과
 * 9.2.5.3 (V8 힙 자동 사이징) 의 주장을 같은 환경에서 직접 측정할 수 있다.
 */
import v8 from 'node:v8'

function mb(bytes) {
  return Math.round(bytes / (1024 * 1024))
}

export async function handler() {
  const heap = v8.getHeapStatistics()
  const payload = {
    lambdaMemoryMB: parseInt(process.env.AWS_LAMBDA_FUNCTION_MEMORY_SIZE, 10),
    constrainedMemoryMB: mb(process.constrainedMemory()),
    availableMemoryMB: mb(process.availableMemory()),
    heapSizeLimitMB: mb(heap.heap_size_limit),
    totalHeapSizeMB: mb(heap.total_heap_size),
    usedHeapSizeMB: mb(heap.used_heap_size),
    uvThreadpoolSize: process.env.UV_THREADPOOL_SIZE || '4 (default)',
    nodeVersion: process.version,
    arch: process.arch,
  }
  console.log('resource-info:', JSON.stringify(payload))
  return payload
}
