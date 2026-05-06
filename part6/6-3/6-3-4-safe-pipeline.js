/**
 * 예제 6.3.10: stream.pipeline()을 활용한 안전한 파이프라인
 *
 * .pipe()와 달리 pipeline()은 에러 전파와 스트림 정리를 자동으로 처리한다.
 * head가 필요한 만큼만 읽고 종료하면, pipeline()이 에러를 잡아
 * gitLog 스트림도 함께 정리한다.
 *
 * 실행: node 6-3-4-safe-pipeline.js
 */
import { spawn } from 'node:child_process'
import { pipeline } from 'node:stream/promises'

const gitLog = spawn('git', ['log', '--oneline'])
const head = spawn('head', ['-5'], {
  stdio: ['pipe', 'inherit', 'inherit']
})

try {
  // pipeline()이 gitLog.stdout → head.stdin 연결을 관리한다
  // head가 5줄을 읽고 종료하면 head.stdin이 닫히고,
  // pipeline()이 gitLog.stdout도 함께 destroy한다
  await pipeline(gitLog.stdout, head.stdin)
  console.log('\n파이프라인 정상 완료')
} catch (err) {
  // head가 5줄만 읽고 종료하면 gitLog는 아직 출력 중이다
  // 닫힌 파이프에 쓰려고 하면 EPIPE 에러가 발생한다
  // .pipe()는 이 에러를 무시하지만, pipeline()은 잡아서 전파한다
  if (err.code === 'EPIPE' || err.code === 'ERR_STREAM_PREMATURE_CLOSE') {
    console.log('\npipeline()이 EPIPE를 감지하고 모든 스트림을 정리함')
  } else {
    console.error('예기치 않은 에러:', err.message)
  }
}
