/**
 * 예제 3.2.28 GC와 네이티브 메모리 해제 관계
 * 실행: node --expose-gc examples/part3/3-2/3-2-36-gc-native-memory-release.js
 */

function showMemory(label) {
  const mem = process.memoryUsage()
  console.log(`[${label}]`)
  console.log(`  힙 사용: ${Math.round(mem.heapUsed / 1024 / 1024)} MB`)
  console.log(`  외부 메모리: ${Math.round(mem.external / 1024 / 1024)} MB`)
  console.log(`  RSS: ${Math.round(mem.rss / 1024 / 1024)} MB`)
}

showMemory('초기')

// 100MB Buffer 생성
let buf = Buffer.alloc(100 * 1024 * 1024)
buf.fill(1)
showMemory('Buffer 생성 후')

// 참조 제거
buf = null
showMemory('참조 제거 후 (GC 전)')

// 명시적 GC 실행 (--expose-gc 플래그 필요)
if (global.gc) {
  global.gc()
  global.gc()
  showMemory('GC 실행 후')
}
