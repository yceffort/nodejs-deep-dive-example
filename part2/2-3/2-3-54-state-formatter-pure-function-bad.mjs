/**
 * 예제 2.3.54 상태 있는 포매터를 순수 함수로 재설계
 * 실행: node examples/part2/2-3/2-3-54-state-formatter-pure-function-bad.mjs
 */
// ❌ 상태를 가진 포매터
let defaultLocale = 'ko-KR'

export function setLocale(locale) {
  defaultLocale = locale
}

export function formatDate(date) {
  return new Intl.DateTimeFormat(defaultLocale).format(date)
}