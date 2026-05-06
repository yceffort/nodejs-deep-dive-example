/**
 * 예제 2.3.60 exports에 의한 경로 캡슐화
 * 실행: node examples/part2/2-3/2-3-60-exports-path-encapsulation-encapsulated-esm.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo exports 경로 캡슐화 시연 (my-package 의존)
 */
import { internal } from 'my-package/dist/internal.js'
// Error: Package subpath './dist/internal.js' is not defined by "exports"