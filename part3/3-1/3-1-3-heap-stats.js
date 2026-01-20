/**
 * 예제 3.3 힙 통계 확인
 * 실행: node examples/part3/3-1/3-1-3-heap-stats.js
 */

const v8 = require('v8');

const stats = v8.getHeapStatistics();
console.log('전체 힙 크기:', Math.round(stats.total_heap_size / 1024 / 1024), 'MB');
console.log('사용 중인 힙:', Math.round(stats.used_heap_size / 1024 / 1024), 'MB');
console.log('힙 크기 한도:', Math.round(stats.heap_size_limit / 1024 / 1024), 'MB');
