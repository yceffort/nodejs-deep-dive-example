/**
 * 예제 2.2.77 import.meta.resolve() 활용 예
 * 실행: node examples/part2/2-2/2-2-77-import-meta-resolve.js
 */
// examples/part2/2-2/2-2-77-import-meta-resolve.js
// 패키지 설치 위치 확인
const lodashPath = import.meta.resolve('lodash')
console.log('lodash 위치:', lodashPath)

// 조건부 동적 import 패턴
async function loadAdapter(dbType) {
  const adapterPath = import.meta.resolve(`./adapters/${dbType}.js`)

  try {
    // 해석된 경로로 import
    return await import(adapterPath)
  } catch (e) {
    throw new Error(`${dbType} 어댑터를 찾을 수 없음: ${adapterPath}`)
  }
}

// 실제 호출 시 어댑터가 없으면 throw (패턴만 시연)
try {
  await loadAdapter('postgres')
} catch (e) {
  console.log('어댑터 해석 시도:', e.message)
}

// package.json의 exports 맵 해석 — 실제 의존성 기준
// (여기서는 이미 설치된 lodash를 사용해 서브패스 해석을 시연)
const lodashFp = import.meta.resolve('lodash/fp.js')
console.log('lodash 서브패스:', lodashFp)
