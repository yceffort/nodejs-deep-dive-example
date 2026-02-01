/**
 * 예제 2.3.4 ESM의 Module Map (직접 접근 불가)
 * 실행: node examples/part2/2-3/2-3-4-esm-module-map.mjs
 */
// ESM에서는 require.cache에 접근할 수 없다
// Module Map은 내부 구현이며 직접 접근 불가
import express from 'express'
// 캐시는 ESM 로더 내부의 Module Map에 저장됨