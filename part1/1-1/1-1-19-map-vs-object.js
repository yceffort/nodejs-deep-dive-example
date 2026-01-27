/**
 * Map vs Object 동적 키 관리 성능 비교
 *
 * 실행: node examples/part1/1-1/1-1-19-map-vs-object.js
 */

const ITERATIONS = 100_000;

// Object - 동적으로 키 추가/삭제
function testObject() {
  const obj = {};
  for (let i = 0; i < ITERATIONS; i++) {
    const key = `key_${i % 1000}`;
    obj[key] = i;
  }
  for (let i = 0; i < ITERATIONS; i++) {
    const key = `key_${i % 1000}`;
    delete obj[key];
  }
}

// Map - 동적으로 키 추가/삭제
function testMap() {
  const map = new Map();
  for (let i = 0; i < ITERATIONS; i++) {
    const key = `key_${i % 1000}`;
    map.set(key, i);
  }
  for (let i = 0; i < ITERATIONS; i++) {
    const key = `key_${i % 1000}`;
    map.delete(key);
  }
}

// 워밍업
for (let i = 0; i < 10; i++) {
  testObject();
  testMap();
}

// Object 벤치마크
const objStart = performance.now();
for (let i = 0; i < 10; i++) {
  testObject();
}
const objEnd = performance.now();

// Map 벤치마크
const mapStart = performance.now();
for (let i = 0; i < 10; i++) {
  testMap();
}
const mapEnd = performance.now();

console.log('=== 동적 키 추가/삭제 성능 비교 ===');
console.log(`Object: ${(objEnd - objStart).toFixed(2)}ms`);
console.log(`Map: ${(mapEnd - mapStart).toFixed(2)}ms`);
console.log(`Map이 ${((objEnd - objStart) / (mapEnd - mapStart)).toFixed(2)}배 빠름`);
