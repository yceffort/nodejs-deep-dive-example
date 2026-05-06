/**
 * 예제 6.1.10 구조화된 복제의 프로토타입 손실
 *
 * 실행: node examples/part6/6-1/6-1-10-prototype-loss.js
 *
 * postMessage로 전달된 클래스 인스턴스는 워커에서 일반 객체(plain object)가 된다.
 * 프로토타입 체인과 메서드가 모두 사라진다.
 */
import { Worker, isMainThread, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

class Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
  distance() {
    return Math.sqrt(this.x ** 2 + this.y ** 2);
  }
}

if (isMainThread) {
  const point = new Point(3, 4);
  console.log(`[메인] instanceof Point: ${point instanceof Point}`); // true
  console.log(`[메인] distance(): ${point.distance()}`);            // 5

  const worker = new Worker(fileURLToPath(import.meta.url));
  worker.postMessage(point);

  worker.on('message', ({ isPoint, hasDistance }) => {
    console.log(`[워커] instanceof Point: ${isPoint}`);  // false
    console.log(`[워커] distance 존재: ${hasDistance}`); // false
    // 클래스 정보 없이 { x: 3, y: 4 }인 일반 객체로만 전달된다.
    worker.terminate();
  });
} else {
  parentPort.on('message', (received) => {
    parentPort.postMessage({
      isPoint: received instanceof Point,
      hasDistance: typeof received.distance === 'function',
    });
  });
}
