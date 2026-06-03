/**
 * 예제 2.2.48 함수 선언을 사용해도 TDZ 에러 발생
 * 실행: node examples/part2/2-2/2-2-48-tdz-main.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo 함수 선언을 사용해도 발생하는 TDZ 에러 시연
 */
// examples/part2/2-2/2-2-48-tdz-main.mjs
// 2-2-48-tdz-main.mjs
import './2-2-48-tdz-a.mjs'
import './2-2-48-tdz-b.mjs'
