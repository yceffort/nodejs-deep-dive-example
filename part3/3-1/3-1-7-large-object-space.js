/**
 * 예제 3.7 Large Object Space 확인
 * 실행: node examples/part3/3-1/3-1-7-large-object-space.js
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
