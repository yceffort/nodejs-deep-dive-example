/**
 * 예제 8.5.17: 커스텀 모듈에 diagnostics_channel 발행 추가
 *
 * 실행: node examples/part8/8-5/8-5-17-custom-publisher.js
 */
import dc from 'node:diagnostics_channel'

const onQueryStart = dc.channel('mydb.query.start')
const onQueryFinish = dc.channel('mydb.query.finish')
const onQueryError = dc.channel('mydb.query.error')

async function query(sql, params) {
  if (onQueryStart.hasSubscribers) {
    onQueryStart.publish({ sql, params })
  }

  const start = performance.now()
  try {
    const result = await executeInternal(sql, params)
    if (onQueryFinish.hasSubscribers) {
      onQueryFinish.publish({
        sql,
        params,
        duration: performance.now() - start,
        rowCount: result.length,
      })
    }
    return result
  } catch (error) {
    if (onQueryError.hasSubscribers) {
      onQueryError.publish({ sql, params, error })
    }
    throw error
  }
}

async function executeInternal() {
  await new Promise((resolve) => setTimeout(resolve, 10))
  return [{ id: 1 }, { id: 2 }]
}

dc.subscribe('mydb.query.start', ({ sql }) => console.log(`쿼리 시작: ${sql}`))
dc.subscribe('mydb.query.finish', ({ sql, duration, rowCount }) => {
  console.log(`쿼리 완료: ${sql} (${duration.toFixed(1)}ms, ${rowCount}행)`)
})

await query('SELECT * FROM users WHERE active = $1', [true])
