/**
 * 예제 2.2.27 동일 모듈의 단일 인스턴스화
 * 실행: node examples/part2/2-2/2-2-27-single-instantiation-utils-app.mjs
 */
// examples/part2/2-2/2-2-27-single-instantiation-utils.mjs
// 2-2-27-single-instantiation-utils.mjs
import { format } from './2-2-27-single-instantiation-utils-app-helper.mjs'
export const utilFormat = (x) => format(x)
