/**
 * 예제 2.2.64 동적 경로 계산
 * 실행: node examples/part2/2-2/2-2-64-dynamic-path.js
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 동적 경로 계산 패턴을 보여주는 의사코드
 */
// examples/part2/2-2/2-2-64-dynamic-path.js
// 변수를 사용한 동적 경로
const locale = getUserLocale()  // 'ko', 'en', 'ja' 등
const messages = await import(`./locales/${locale}.js`)

// 표현식 사용
const version = getApiVersion()
const api = await import(`./api/v${version}/client.js`)
