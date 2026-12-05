/**
 * 재연결 타이머 중복과 미결 Promise
 *
 * 실행: node examples/ch08/8-4/8-4-7-timer-promise-leak.js
 *
 * 서비스 클라이언트의 재연결에서 이전 keepalive 타이머를 정리하지 않으면
 * 타이머가 중복 누적된다. 스트림 이벤트를 기다리는 Promise는
 * 이벤트가 발생하지 않으면 영원히 pending 상태로 남는다.
 */
import { EventEmitter } from 'node:events'

// --- 누수 패턴 1: 재연결 시 이전 타이머를 덮어씀 ---
class LeakyClient extends EventEmitter {
  #keepaliveId = null
  #buffer = new Array(10_000).fill('x') // 클라이언트별 데이터

  connect() {
    console.log('  [leaky] connecting...')
    // BUG: 이전 타이머를 clearInterval하지 않고 새 타이머를 할당한다.
    // 이전 #keepaliveId가 덮어써져서 이전 타이머를 해제할 방법이 없다.
    this.#keepaliveId = setInterval(() => {
      /* keepalive ping */
    }, 30_000)
  }

  disconnect() {
    console.log('  [leaky] disconnected, reconnecting...')
    this.connect() // 이전 타이머가 정리되지 않은 채 새 타이머 추가
  }

  close() {
    clearInterval(this.#keepaliveId) // 마지막 타이머만 정리된다
  }
}

// --- 개선 패턴 1: 연결 전에 이전 타이머를 항상 정리 ---
class ManagedClient extends EventEmitter {
  #keepaliveId = null

  connect() {
    console.log('  [managed] connecting...')
    // 이전 타이머를 먼저 정리한 후 새로 시작
    if (this.#keepaliveId) clearInterval(this.#keepaliveId)

    this.#keepaliveId = setInterval(() => {
      /* keepalive ping */
    }, 30_000)
  }

  disconnect() {
    console.log('  [managed] disconnected, reconnecting...')
    this.connect() // 내부에서 이전 타이머를 정리하므로 안전
  }

  close() {
    clearInterval(this.#keepaliveId)
  }
}

// --- 누수 패턴 2: 발생하지 않을 수 있는 이벤트를 기다리는 Promise ---
function waitForDrain(stream) {
  if (!stream.writableNeedDrain) return Promise.resolve()
  return new Promise((resolve) => {
    stream.once('drain', resolve)
    // stream이 에러로 파괴되면 'drain'은 발생하지 않는다.
    // Promise는 영원히 pending이고, stream에는 리스너(resolve)가 남는다.
  })
}

// --- 개선 패턴 2: 스트림 종료도 함께 감시 ---
function waitForDrainSafe(stream) {
  if (!stream.writableNeedDrain) return Promise.resolve()
  return new Promise((resolve, reject) => {
    const cleanup = () => {
      stream.removeListener('drain', onDrain)
      stream.removeListener('error', onError)
      stream.removeListener('close', onClose)
    }
    const onDrain = () => { cleanup(); resolve() }
    const onError = (err) => { cleanup(); reject(err) }
    const onClose = () => {
      cleanup()
      reject(new Error('Stream closed before drain'))
    }

    stream.once('drain', onDrain)
    stream.once('error', onError)
    stream.once('close', onClose)
  })
}

// 데모: 재연결 시뮬레이션
console.log('--- LeakyClient: 재연결 3회 ---')
const leaky = new LeakyClient()
leaky.connect()       // 타이머 1 시작
leaky.disconnect()    // 타이머 1 유지, 타이머 2 시작
leaky.disconnect()    // 타이머 1,2 유지, 타이머 3 시작
leaky.disconnect()    // 타이머 1,2,3 유지, 타이머 4 시작
leaky.close()         // 타이머 4만 정리
console.log('  close() 후에도 3개 타이머 누수\n')

console.log('--- ManagedClient: 재연결 3회 ---')
const managed = new ManagedClient()
managed.connect()
managed.disconnect()
managed.disconnect()
managed.disconnect()
managed.close()
console.log('  매번 이전 타이머 정리: 누수 없음')
