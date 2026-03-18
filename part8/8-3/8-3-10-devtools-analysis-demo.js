/**
 * DevTools 분석용 Heap Snapshot 생성
 *
 * 실행: node examples/part8/8-3/8-3-10-devtools-analysis-demo.js
 *
 * 의도적인 이벤트 리스너 누수를 만든 뒤 두 개의 Heap Snapshot을 생성한다.
 * 생성된 .heapsnapshot 파일을 Chrome DevTools Memory 탭에서 로드하여
 * Summary, Comparison, Retainers 뷰를 실습할 수 있다.
 */
import v8 from 'node:v8'
import { EventEmitter } from 'node:events'

const emitter = new EventEmitter()
emitter.setMaxListeners(0) // MaxListenersExceededWarning 억제

// Snapshot 1: 기준선 (누수 전)
const snap1 = v8.writeHeapSnapshot()
console.log(`Snapshot 1 (baseline): ${snap1}`)

// 누수 시뮬레이션: 이벤트 리스너 500개 등록
// 각 리스너의 클로저가 largePayload를 캡처한다
for (let i = 0; i < 500; i++) {
  const largePayload = {
    id: i,
    data: new Array(100).fill(`listener-data-${i}`),
    timestamp: Date.now(),
  }

  emitter.on('update', () => {
    return largePayload.data.length
  })
}

console.log(`listeners registered: ${emitter.listenerCount('update')}`)

// Snapshot 2: 누수 후
const snap2 = v8.writeHeapSnapshot()
console.log(`Snapshot 2 (after leak): ${snap2}`)

console.log('\n--- Chrome DevTools에서 분석하기 ---')
console.log('1. Chrome 브라우저에서 F12 → Memory 탭')
console.log('2. "Load" 버튼으로 두 .heapsnapshot 파일을 차례로 로드')
console.log('3. Snapshot 2를 선택하고 뷰를 "Comparison"으로 변경')
console.log('4. Snapshot 1 대비 #Delta가 양수인 Constructor를 찾기')
console.log('5. "(closure)" 항목을 클릭하고 하단 Retainers 패널에서 참조 체인 확인')
