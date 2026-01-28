/**
 * 예제 2.2.79 버전 호환 __dirname 구현
 * 실행: node examples/part2/2-2/2-2-79-dirname.mjs
 */
// examples/part2/2-2/2-2-79-dirname.mjs
// 버전 호환 유틸리티
import { fileURLToPath, URL } from 'node:url'
import { dirname, join } from 'node:path'

// import.meta.dirname 지원 시 사용, 없으면 폴백
const __dirname = import.meta.dirname ?? dirname(fileURLToPath(import.meta.url))
const __filename = import.meta.filename ?? fileURLToPath(import.meta.url)

// 사용 예
const configPath = join(__dirname, 'config.json')
const templatesDir = join(__dirname, '..', 'templates')
