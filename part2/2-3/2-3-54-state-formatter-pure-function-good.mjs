/**
 * 예제 2.3.54 상태 있는 포매터를 순수 함수로 재설계
 * 실행: node examples/part2/2-3/2-3-54-state-formatter-pure-function-good.mjs
 */
// ✅ 순수 함수 포매터
export function formatDate(date, locale = 'ko-KR') {
  return new Intl.DateTimeFormat(locale).format(date)
}

// 또는 포매터 인스턴스를 반환하는 팩토리
export function createFormatter(locale = 'ko-KR') {
  const dateFormatter = new Intl.DateTimeFormat(locale)
  const numberFormatter = new Intl.NumberFormat(locale)

  return {
    formatDate: (date) => dateFormatter.format(date),
    formatNumber: (num) => numberFormatter.format(num)
  }
}