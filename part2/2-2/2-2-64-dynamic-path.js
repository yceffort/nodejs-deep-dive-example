/**
 * 예제 2.2.64 동적 경로 계산
 * 실행: node examples/part2/2-2/2-2-64-dynamic-path.js
 */
// examples/part2/2-2/2-2-64-dynamic-path.js
// 변수를 사용한 동적 경로
const locale = getUserLocale()  // 'ko', 'en', 'ja' 등
const messages = await import(`./locales/${locale}.js`)

// 표현식 사용
const version = getApiVersion()
const api = await import(`./api/v${version}/client.js`)
