/**
 * 예제 3.39 Buffer 캐시의 크기 제한
 * 실행: node examples/part3/3-2/3-2-39-buffer-cache-limit.js
 */

// 나쁜 예: 크기 제한 없는 캐시
const cache = new Map();

function processFile(filename) {
  if (!cache.has(filename)) {
    const data = require('fs').readFileSync(filename);
    cache.set(filename, data); // Buffer가 계속 쌓임
  }
  return cache.get(filename);
}

// 좋은 예: LRU 캐시로 크기 제한
const LRU_SIZE = 100;
const lruCache = new Map();

function processFileWithLRU(filename) {
  if (lruCache.has(filename)) {
    // 접근한 항목을 맨 뒤로 이동 (최근 사용)
    const data = lruCache.get(filename);
    lruCache.delete(filename);
    lruCache.set(filename, data);
    return data;
  }

  const data = require('fs').readFileSync(filename);

  // 캐시가 가득 차면 가장 오래된 항목 제거
  if (lruCache.size >= LRU_SIZE) {
    const oldest = lruCache.keys().next().value;
    lruCache.delete(oldest);
  }

  lruCache.set(filename, data);
  return data;
}
