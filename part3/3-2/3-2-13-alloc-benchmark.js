/**
 * 예제 3.13 alloc()과 allocUnsafe() 성능 비교
 * 실행: node examples/part3/3-2/3-2-13-alloc-benchmark.js
 */

const { performance } = require('perf_hooks');

function benchmark(name, fn, iterations = 10000) {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) {
    fn();
  }
  const end = performance.now();
  console.log(`${name}: ${(end - start).toFixed(2)}ms`);
}

const size = 1024 * 1024; // 1MB

benchmark('Buffer.alloc(1MB)', () => Buffer.alloc(size));
benchmark('Buffer.allocUnsafe(1MB)', () => Buffer.allocUnsafe(size));
