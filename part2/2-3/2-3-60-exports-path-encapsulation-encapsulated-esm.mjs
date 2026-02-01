/**
 * 예제 2.3.60 exports에 의한 경로 캡슐화
 * 실행: node examples/part2/2-3/2-3-60-exports-path-encapsulation-encapsulated-esm.mjs
 */
import { internal } from 'my-package/dist/internal.js'
// Error: Package subpath './dist/internal.js' is not defined by "exports"