/**
 * 예제 3.7 Large Object Space 확인
 * 실행: node examples/part3/3-1/3-1-7-large-object-space.js
 *
 * 참고: Large Object Space 할당은 V8 버전과 환경에 따라 다르게 관찰될 수 있다.
 * 이 예제는 큰 TypedArray를 생성하여 Large Object Space 변화를 확인한다.
 */

const v8 = require('v8');

function getLargeObjectSpaceKB() {
  const spaces = v8.getHeapSpaceStatistics();
  const los = spaces.find(s => s.space_name === 'large_object_space');
  return Math.round(los.space_used_size / 1024);
}

console.log('초기:', getLargeObjectSpaceKB(), 'KB');

// 1MB 크기의 배열 생성 (명확하게 Large Object Space에 할당됨)
const largeArray = new Array(1024 * 1024).fill({ value: 1 });

console.log('큰 배열 생성 후:', getLargeObjectSpaceKB(), 'KB');

// 많은 속성을 가진 객체 (환경에 따라 결과가 다를 수 있음)
const largeObject = {};
for (let i = 0; i < 50000; i++) {
  largeObject[`key${i}`] = { value: i, data: 'x'.repeat(100) };
}

console.log('큰 객체 생성 후:', getLargeObjectSpaceKB(), 'KB');
