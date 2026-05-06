/**
 * 예제 6.3.9: spawn()으로 유닉스 파이프라인 구현
 *
 * 셸의 git log --format='%ae' | sort | uniq -c | sort -rn 과
 * 동일한 파이프라인을 spawn() 체이닝으로 구성한다.
 * 커밋 작성자 이메일별 커밋 수를 내림차순으로 출력한다.
 *
 * 실행: node 6-3-4-pipeline.js
 */
import { spawn } from 'node:child_process'

const gitLog = spawn('git', ['log', '--format=%ae'])
const sort1 = spawn('sort')
const uniq = spawn('uniq', ['-c'])
const sort2 = spawn('sort', ['-rn'])

// 각 프로세스의 stdout을 다음 프로세스의 stdin에 연결
gitLog.stdout.pipe(sort1.stdin)
sort1.stdout.pipe(uniq.stdin)
uniq.stdout.pipe(sort2.stdin)

// 최종 출력 수집
let result = ''
sort2.stdout.on('data', (chunk) => { result += chunk })
sort2.on('close', (code) => {
  console.log('커밋 작성자별 커밋 수:')
  // 상위 5개만 출력
  console.log(result.trim().split('\n').slice(0, 5).join('\n'))
  console.log(`\n파이프라인 종료 (코드: ${code})`)
})
