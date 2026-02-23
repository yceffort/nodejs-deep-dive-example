/**
 * 6-3-1-crash-isolation.js의 자식 프로세스
 *
 * 500ms 후 처리되지 않은 에러를 발생시켜 의도적으로 크래시한다.
 * 이 크래시가 부모 프로세스에 영향을 주지 않음을 확인하기 위한 파일이다.
 */
console.log(`자식 PID: ${process.pid}`)

// 500ms 후 처리되지 않은 에러로 크래시
setTimeout(() => {
  throw new Error('자식 프로세스에서 치명적 에러 발생')
}, 500)
