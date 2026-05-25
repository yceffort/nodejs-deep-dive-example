/**
 * 예제 8.4.10: 커넥션 풀에서 AsyncResource로 AsyncLocalStorage 컨텍스트 복원
 *
 * 실행: node examples/part8/8-4/8-4-10-connection-pool-context.js
 */
import { AsyncLocalStorage, AsyncResource } from 'node:async_hooks'

const als = new AsyncLocalStorage()

class ToyPool {
  constructor({ useAsyncResource }) {
    this.useAsyncResource = useAsyncResource
    this.queue = []
    this.available = [{ id: 1 }]
    this.drainTimer = setInterval(() => this.drain(), 10)
  }

  acquire(callback) {
    const task = this.useAsyncResource
      ? new AsyncResource('ToyPoolAcquire')
      : null

    this.queue.push({ callback, task })
  }

  drain() {
    while (this.available.length > 0 && this.queue.length > 0) {
      const connection = this.available.pop()
      const { callback, task } = this.queue.shift()

      const done = () => {
        this.available.push(connection)
      }

      if (task) {
        task.runInAsyncScope(callback, null, connection, done)
        task.emitDestroy()
      } else {
        callback(connection, done)
      }
    }
  }

  close() {
    clearInterval(this.drainTimer)
  }
}

async function runRequest(pool, requestId) {
  return als.run({ requestId }, () => {
    return new Promise((resolve) => {
      pool.acquire((connection, done) => {
        const store = als.getStore()
        console.log(`${requestId}: store=${store?.requestId ?? 'none'}, connection=${connection.id}`)
        done()
        resolve()
      })
    })
  })
}

const brokenPool = new ToyPool({ useAsyncResource: false })
await runRequest(brokenPool, 'without-resource')
brokenPool.close()

const fixedPool = new ToyPool({ useAsyncResource: true })
await runRequest(fixedPool, 'with-resource')
fixedPool.close()
