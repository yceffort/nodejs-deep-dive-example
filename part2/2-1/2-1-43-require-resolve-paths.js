/**
 * 예제 2.1.43 require.resolve()의 paths 옵션
 * 실행: node examples/part2/2-1/2-1-43-require-resolve-paths.js
 */
// examples/part2/2-1/2-1-43-require-resolve-paths.js
const { mkdtempSync, mkdirSync, writeFileSync, rmSync } = require('node:fs')
const { tmpdir } = require('node:os')
const { join } = require('node:path')

const projectRoot = mkdtempSync(join(tmpdir(), 'require-resolve-paths-'))
const packageDir = join(projectRoot, 'node_modules', 'demo-package')
mkdirSync(packageDir, { recursive: true })
writeFileSync(join(packageDir, 'index.js'), 'module.exports = { name: "demo-package" }\n')

try {
  // projectRoot/node_modules부터 bare specifier를 탐색한다.
  const customPath = require.resolve('demo-package', {
    paths: [projectRoot],
  })

  console.log(customPath)
  console.log(require.resolve.paths('demo-package'))
  // 코어 모듈이 아닌 bare specifier의 탐색 경로 배열
} finally {
  rmSync(projectRoot, { recursive: true, force: true })
}
