/**
 * 예제 2.3.45 인스턴스를 공유하는 애플리케이션 구조
 * 실행: node examples/part2/2-3/2-3-45-service.mjs
 */
// service.mjs
import { appConfig } from './app.mjs'

export function fetchData() {
  const url = appConfig.get('apiUrl')
  const timeout = appConfig.get('timeout')
  // ...
}