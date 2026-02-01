/**
 * 예제 2.3.21 로깅 라이브러리에서의 Dual Package Hazard
 * 실행: node examples/part2/2-3/2-3-21-logging-dual-package-hazard.mjs
 */
// ESM 코드
import { addTransport, log } from 'my-logger'
addTransport('file', new FileTransport('/var/log/app.log'))

// CommonJS 의존성 내부
const { addTransport, log } = require('my-logger')
addTransport('sentry', new SentryTransport())

// 결과: ESM에서 log()를 호출하면 file 트랜스포트만 동작
// CommonJS에서 log()를 호출하면 sentry 트랜스포트만 동작