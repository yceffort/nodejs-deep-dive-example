/**
 * 예제 2.2.77 import.meta.resolve() 활용 예
 * 실행: node examples/part2/2-2/2-2-77-import-meta-resolve.js
 */
// examples/part2/2-2/2-2-77-import-meta-resolve.js
// 패키지 설치 위치 확인
const lodashPath = import.meta.resolve('lodash')
console.log('lodash 위치:', lodashPath)

// 조건부 동적 import
async function loadAdapter(dbType) {
  const adapterPath = import.meta.resolve(`./adapters/${dbType}.js`)

  try {
    // 해석된 경로로 import
    return await import(adapterPath)
  } catch (e) {
    throw new Error(`${dbType} 어댑터를 찾을 수 없음: ${adapterPath}`)
  }
}

// package.json의 exports 맵 해석
const subpath = import.meta.resolve('some-package/feature')
// some-package의 exports에 정의된 실제 파일 경로 반환
