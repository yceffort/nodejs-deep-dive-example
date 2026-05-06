/**
 * 예제 6.3.13: 명령어 주입: 취약한 코드와 안전한 코드
 *
 * exec()과 execFile()에 동일한 사용자 입력을 전달하여
 * 셸 해석 여부에 따른 보안 차이를 보여준다.
 *
 * 실행: node 6-3-5-injection.js
 */
import { exec, execFile } from 'node:child_process'

const userInput = 'hello; echo INJECTED'

// 취약: exec()은 셸을 사용하므로, 세미콜론이 명령 구분자로 해석된다
exec(`echo ${userInput}`, (error, stdout) => {
  console.log('[exec 취약]')
  console.log(stdout.trimEnd())
  // hello
  // INJECTED  ← 주입된 명령이 실행됨

  // 안전: execFile()은 셸 없이 실행하므로, 전체가 하나의 인자로 전달된다
  execFile('echo', [userInput], (error, stdout) => {
    console.log('\n[execFile 안전]')
    console.log(stdout.trimEnd())
    // hello; echo INJECTED  ← 문자열 그대로 출력
  })
})
