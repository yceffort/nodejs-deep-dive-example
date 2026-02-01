/**
 * 예제 2.3.53 순수 함수 유틸리티 라이브러리
 * 실행: node examples/part2/2-3/2-3-53-string-utils.mjs
 */
// string-utils.mjs
export function capitalize(str) {
  if (typeof str !== 'string' || str.length === 0) return str
  return str.charAt(0).toUpperCase() + str.slice(1)
}

export function truncate(str, maxLength, suffix = '...') {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength - suffix.length) + suffix
}

export function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}