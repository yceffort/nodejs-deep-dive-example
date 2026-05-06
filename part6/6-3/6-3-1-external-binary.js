/**
 * 예제 6.3.1: child_process로 외부 바이너리(git) 실행
 *
 * Worker Threads로는 불가능한 외부 바이너리 실행을 child_process로 처리하는 예시.
 * execFile은 셸을 거치지 않고 git 바이너리를 직접 실행한다.
 *
 * 실행: node 6-3-1-external-binary.js
 */
import { execFile } from 'node:child_process'

execFile('git', ['log', '--oneline', '-5'], (error, stdout) => {
  if (error) {
    console.error('실행 실패:', error.message)
    return
  }
  console.log('최근 5개 커밋:')
  console.log(stdout)
})
