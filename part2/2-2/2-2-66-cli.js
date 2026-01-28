/**
 * 예제 2.2.66 CLI 도구에서 코드 스플리팅
 * 실행: node examples/part2/2-2/2-2-66-cli.js
 */
// examples/part2/2-2/2-2-66-cli.js
// CLI 도구에서 서브커맨드 분리
async function runCommand(command) {
  switch (command) {
    case 'init':
      const { init } = await import('./commands/init.mjs')
      return init()
    case 'build':
      const { build } = await import('./commands/build.mjs')
      return build()
    case 'deploy':
      const { deploy } = await import('./commands/deploy.mjs')
      return deploy()
    default:
      console.log('Unknown command:', command)
  }
}

// 사용하지 않는 커맨드의 코드는 로드되지 않음
runCommand(process.argv[2])
