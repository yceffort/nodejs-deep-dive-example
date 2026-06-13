/**
 * 예제 2.2.57 의존 파일
 * 실행: node examples/part2/2-2/2-2-57-dependency-inversion-app.mjs
 */
// examples/part2/2-2/2-2-57-dependency-inversion-app-db.mjs
export const db = { query: (sql) => `[query] ${sql}` }
