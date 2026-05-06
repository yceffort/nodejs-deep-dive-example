/**
 * 예제 2.3.21 로깅 라이브러리에서의 Dual Package Hazard
 * 실행: node examples/part2/2-3/2-3-21-logging-dual-package-hazard.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 로깅 Dual Package Hazard 의사코드
 */
// ESM 코드
import { addTransport, log } from 'my-logger'
addTransport('file', new FileTransport('/var/log/app.log'))

// CommonJS 의존성 내부
const { addTransport, log } = require('my-logger')
addTransport('sentry', new SentryTransport())

// 결과: ESM에서 log()를 호출하면 file 트랜스포트만 동작
// CommonJS에서 log()를 호출하면 sentry 트랜스포트만 동작