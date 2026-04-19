/**
 * 예제 2.3.72 top-level await가 있는 ESM
 * 실행: node examples/part2/2-3/2-3-72-async-module.mjs
 *
 * ⚠️ 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo TLA가 있는 ESM 의사코드 (외부 fetch URL 의존)
 */
// async-module.mjs (top-level await 사용)
const data = await fetch('https://api.example.com/config')
export const config = await data.json()