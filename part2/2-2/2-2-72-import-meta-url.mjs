/**
 * 예제 2.2.72 import.meta.url을 활용한 상대 경로 구성
 * 실행: node examples/part2/2-2/2-2-72-import-meta-url.mjs
 */
// examples/part2/2-2/2-2-72-import-meta-url.mjs
import { readFile, access, constants } from 'node:fs/promises'

// config 파일 경로 구성
const configUrl = new URL('./2-2-72-import-meta-url-config.json', import.meta.url)
const config = JSON.parse(await readFile(configUrl, 'utf-8'))
console.log('config:', config)

// 상위 디렉터리의 assets 폴더
const assetsUrl = new URL('../assets/', import.meta.url)
console.log('assetsUrl:', assetsUrl.href)

// 파일 존재 여부 확인
try {
  await access(new URL('./2-2-72-import-meta-url-optional.json', import.meta.url), constants.F_OK)
  console.log('파일 존재')
} catch {
  console.log('파일 없음')
}
