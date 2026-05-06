/**
 * 예제 2.3.4 ESM의 Module Map (직접 접근 불가)
 * 실행: node examples/part2/2-3/2-3-4-esm-module-map.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo ESM Module Map 의사코드 (express 의존)
 */
// ESM에서는 require.cache에 접근할 수 없다
// Module Map은 내부 구현이며 직접 접근 불가
import express from 'express'
// 캐시는 ESM 로더 내부의 Module Map에 저장됨