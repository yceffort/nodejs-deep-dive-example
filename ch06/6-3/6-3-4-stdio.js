/**
 * 예제 6.3.8: stdio 배열을 이용한 출력 리다이렉트
 *
 * 파일 디스크립터를 stdio 배열에 직접 전달하여
 * 자식 프로세스의 stdout을 파일에 기록한다.
 *
 * 실행: node 6-3-4-stdio.js
 */
import { spawn } from 'node:child_process'
import { openSync, closeSync, readFileSync, unlinkSync } from 'node:fs'
import { join } from 'node:path'

const outPath = join(import.meta.dirname, 'git-log.tmp')
const fd = openSync(outPath, 'w')

// stdio 배열: [stdin, stdout, stderr]
// fd 번호를 직접 전달하면 자식의 stdout이 해당 파일에 기록된다
const child = spawn('git', ['log', '--oneline', '-5'], {
  stdio: ['ignore', fd, 'inherit']
})

child.on('close', () => {
  closeSync(fd)
  console.log('파일에 저장된 내용:')
  console.log(readFileSync(outPath, 'utf8'))
  unlinkSync(outPath)
})
