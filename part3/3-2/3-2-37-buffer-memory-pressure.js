/**
 * 예제 3.37 빠른 Buffer 생성으로 인한 메모리 압력
 * 실행: node examples/part3/3-2/3-2-37-buffer-memory-pressure.js
 */

async function generateBuffers() {
  for (let i = 0; i < 50; i++) {
    const buf = Buffer.alloc(50 * 1024 * 1024); // 50MB
    // buf를 사용한 후 즉시 스코프를 벗어남
    await new Promise(resolve => setImmediate(resolve));
  }
}

// 이론상 50MB만 필요하지만, GC 타이밍에 따라 수백 MB가 사용될 수 있다
generateBuffers();
