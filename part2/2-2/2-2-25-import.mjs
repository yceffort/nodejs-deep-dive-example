/**
 * 예제 2.2.25 존재하지 않는 모듈 import
 * 실행: node examples/part2/2-2/2-2-25-import.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo 존재하지 않는 모듈 import 시 ERR_MODULE_NOT_FOUND 시연
 */
// examples/part2/2-2/2-2-25-import.mjs
import { something } from './nonexistent.mjs'
