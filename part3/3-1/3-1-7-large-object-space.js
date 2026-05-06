/**
 * 예제 3.1.7 Large Object Space 확인
 * 실행: node --expose-gc examples/part3/3-1/3-1-7-large-object-space.js
 */

import v8 from 'node:v8'

function getLargeObjectSpacesKB() {
  const spaces = v8.getHeapSpaceStatistics()
  const names = ['new_large_object_space', 'large_object_space']
  return Object.fromEntries(
    names.map((name) => {
      const space = spaces.find((s) => s.space_name === name)
      return [name, Math.round(space.space_used_size / 1024)]
    }),
  )
}

console.log('초기:', getLargeObjectSpacesKB(), 'KB')

// 100만 개 이상의 슬롯을 가진 배열 생성 (큰 객체 전용 공간에 할당됨)
const largeArray = new Array(1024 * 1024).fill({ value: 1 })
globalThis.keepAlive = largeArray

console.log('큰 배열 생성 후:', getLargeObjectSpacesKB(), 'KB')
gc()
console.log('GC 후:', getLargeObjectSpacesKB(), 'KB')
