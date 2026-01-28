/**
 * 예제 2.2.28 동일 모듈의 단일 인스턴스화
 * 실행: node examples/part2/2-2/2-2-28-single-instantiation-utils-app.mjs
 */
// examples/part2/2-2/2-2-28-single-instantiation-utils-logger.mjs
// 2-2-28-single-instantiation-utils-logger.mjs
import { format } from './2-2-28-single-instantiation-utils-app-helper.mjs'
export const log = (msg) => console.log(format(msg))
