/**
 * 예제 3.9 힙 메모리와 외부 메모리 비교
 * 실행: node examples/part3/3-2/3-2-9-heap-vs-external.js
 */

const v8 = require('v8');

function showMemory(label) {
  const heap = v8.getHeapStatistics();
  const mem = process.memoryUsage();
  console.log(`[${label}]`);
  console.log(`  힙 사용: ${Math.round(heap.used_heap_size / 1024 / 1024)} MB`);
  console.log(`  외부 메모리: ${Math.round(mem.external / 1024 / 1024)} MB`);
  console.log(`  RSS: ${Math.round(mem.rss / 1024 / 1024)} MB`);
}

showMemory('초기 상태');

// 일반 배열로 100MB 할당 (힙에 저장)
const heapArray = new Array(25 * 1024 * 1024).fill(0); // 약 100MB (숫자 배열)
showMemory('힙 배열 할당 후');

// Buffer로 100MB 할당 (힙 외부에 저장)
const buffer = Buffer.alloc(100 * 1024 * 1024);
showMemory('Buffer 할당 후');
