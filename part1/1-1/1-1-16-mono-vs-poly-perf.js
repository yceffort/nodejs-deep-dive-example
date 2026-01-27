/**
 * Monomorphic vs Polymorphic 성능 비교
 *
 * 실행: node examples/part1/1-1/1-1-16-mono-vs-poly-perf.js
 */

// 같은 히든 클래스를 공유하는 객체들 (Monomorphic)
function createPointMono(x, y) {
  const p = {};
  p.x = x;
  p.y = y;
  return p;
}

// 다른 히든 클래스를 가지는 객체들 (Polymorphic)
function createPointPolyA(x, y) {
  const p = {};
  p.x = x;
  p.y = y;
  return p;
}

function createPointPolyB(x, y) {
  const p = {};
  p.y = y; // 순서가 다름!
  p.x = x;
  return p;
}

// 속성 접근 함수 (Monomorphic용)
function sumPointsMono(points) {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    sum += points[i].x + points[i].y;
  }
  return sum;
}

// 속성 접근 함수 (Polymorphic용 - IC 상태 분리)
function sumPointsPoly(points) {
  let sum = 0;
  for (let i = 0; i < points.length; i++) {
    sum += points[i].x + points[i].y;
  }
  return sum;
}

const ITERATIONS = 100_000;
const ARRAY_SIZE = 1000;

// Monomorphic 테스트용 배열 (모두 같은 히든 클래스)
const monoPoints = [];
for (let i = 0; i < ARRAY_SIZE; i++) {
  monoPoints.push(createPointMono(i, i + 1));
}

// Polymorphic 테스트용 배열 (두 가지 히든 클래스가 섞임)
const polyPoints = [];
for (let i = 0; i < ARRAY_SIZE; i++) {
  if (i % 2 === 0) {
    polyPoints.push(createPointPolyA(i, i + 1));
  } else {
    polyPoints.push(createPointPolyB(i, i + 1));
  }
}

// 워밍업
for (let i = 0; i < 1000; i++) {
  sumPointsMono(monoPoints);
  sumPointsPoly(polyPoints);
}

// Monomorphic 벤치마크
const monoStart = performance.now();
for (let i = 0; i < ITERATIONS; i++) {
  sumPointsMono(monoPoints);
}
const monoEnd = performance.now();

// Polymorphic 벤치마크
const polyStart = performance.now();
for (let i = 0; i < ITERATIONS; i++) {
  sumPointsPoly(polyPoints);
}
const polyEnd = performance.now();

const monoTime = monoEnd - monoStart;
const polyTime = polyEnd - polyStart;

console.log('=== Monomorphic vs Polymorphic 성능 비교 ===');
console.log(`Monomorphic (같은 히든 클래스): ${monoTime.toFixed(2)}ms`);
console.log(`Polymorphic (다른 히든 클래스): ${polyTime.toFixed(2)}ms`);
console.log(`성능 차이: Polymorphic이 ${((polyTime / monoTime - 1) * 100).toFixed(0)}% 느림`);
