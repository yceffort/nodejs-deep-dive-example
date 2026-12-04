/**
 * 예제 6.3.4: exec()의 셸 파이프라인 활용
 *
 * exec()은 명령을 셸(/bin/sh)에 전달하므로
 * 파이프(|), 리다이렉트(>), 글로빙(*) 등 셸 문법을 사용할 수 있다.
 * 출력은 버퍼에 수집되어 콜백으로 한 번에 전달된다.
 *
 * 실행: node 6-3-2-exec-shell.js
 */
import { exec } from 'node:child_process'

// 셸 파이프라인: git log의 출력을 wc -l로 줄 수를 센다
exec('git log --oneline | wc -l', (error, stdout) => {
  if (error) {
    console.error(error.message)
    return
  }
  console.log(`전체 커밋 수: ${stdout.trim()}`)
})
