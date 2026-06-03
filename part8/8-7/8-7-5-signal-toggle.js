// examples/part8/8-7/8-7-5-signal-toggle.js
import inspector from 'node:inspector'

// SIGUSR1은 Node.js가 Inspector 활성화용으로 예약하고 있으므로,
// 애플리케이션이 자유롭게 사용할 수 있는 SIGUSR2를 토글 시그널로 활용한다.
let inspectorActive = false

process.on('SIGUSR2', () => {
  if (inspectorActive) {
    inspector.close()
    inspectorActive = false
    console.log('Inspector 비활성화')
  } else {
    inspector.open(9230, '127.0.0.1')
    inspectorActive = true
    console.log('Inspector 활성화:', inspector.url())
  }
})

console.log('PID:', process.pid, ': SIGUSR2로 Inspector를 토글할 수 있습니다')

// 프로세스가 종료되지 않도록 유지
setInterval(() => {}, 60_000)
