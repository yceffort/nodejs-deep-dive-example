/**
 * 예제 2.2.26 알 수 없는 확장자로 인한 에러
 * 실행: node examples/part2/2-2/2-2-26-unknown-extension-error.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo ESM이 .txt 확장자를 해석하지 못하는 에러 시연
 */
// examples/part2/2-2/2-2-26-unknown-extension-error.mjs
import data from './2-2-26-unknown-extension-error-data.txt'  // .txt는 ESM으로 해석 불가
