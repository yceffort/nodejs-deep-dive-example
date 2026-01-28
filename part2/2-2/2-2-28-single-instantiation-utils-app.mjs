/**
 * 예제 2.2.28 동일 모듈의 단일 인스턴스화
 * 실행: node examples/part2/2-2/2-2-28-single-instantiation-utils-app.mjs
 */
// examples/part2/2-2/2-2-28-single-instantiation-utils-app.mjs
// 2-2-28-single-instantiation-utils-app.mjs
import { utilFormat } from './2-2-28-single-instantiation-utils.mjs'
import { log } from './2-2-28-single-instantiation-utils-logger.mjs'

// helper.js는 한 번만 인스턴스화된다
