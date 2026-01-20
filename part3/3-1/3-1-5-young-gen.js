/**
 * 예제 3.5 Young Generation 메모리 변화 관찰
 * 실행: node --expose-gc examples/part3/3-1/3-1-5-young-gen.js
 */

const v8 = require('v8');

function getYoungGenInfo() {
  const heapSpaces = v8.getHeapSpaceStatistics();
  const newSpace = heapSpaces.find(s => s.space_name === 'new_space');
  return {
    size: Math.round(newSpace.space_size / 1024 / 1024 * 100) / 100,
    used: Math.round(newSpace.space_used_size / 1024 / 1024 * 100) / 100
  };
}

console.log('초기 상태:', getYoungGenInfo());

const tempObjects = [];
for (let i = 0; i < 10000; i++) {
  tempObjects.push({ index: i, data: new Array(100).fill(i) });
}
console.log('객체 생성 후:', getYoungGenInfo());

tempObjects.length = 0;
gc();
console.log('GC 후:', getYoungGenInfo());
