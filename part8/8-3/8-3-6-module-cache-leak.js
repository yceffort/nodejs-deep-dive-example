/**
 * Rate Limiter의 IP 기록 무한 축적
 *
 * 실행: node examples/part8/8-3/8-3-6-module-cache-leak.js
 *
 * 인메모리 Rate Limiter가 요청 IP별 카운터를 저장하지만,
 * 만료된 엔트리를 정리하지 않아 Map이 무한히 커진다.
 */

// --- 누수 패턴: 만료된 엔트리를 삭제하지 않는 Rate Limiter ---
const store = new Map()

function rateLimit(ip, windowMs = 60_000, maxRequests = 100) {
  const now = Date.now()
  const entry = store.get(ip)

  if (!entry || now > entry.resetAt) {
    // 윈도우가 만료되었으면 리셋하지만, 이전 엔트리는 삭제하지 않고 덮어쓴다.
    // 문제는 한 번도 재방문하지 않는 IP의 엔트리가 영원히 Map에 남는다는 것이다.
    store.set(ip, { count: 1, resetAt: now + windowMs })
    return { allowed: true, remaining: maxRequests - 1 }
  }

  entry.count++
  return {
    allowed: entry.count <= maxRequests,
    remaining: Math.max(0, maxRequests - entry.count),
  }
}

// --- 개선 패턴: 주기적으로 만료된 엔트리를 정리 ---
const cleanStore = new Map()

function rateLimitWithCleanup(ip, windowMs = 60_000, maxRequests = 100) {
  const now = Date.now()
  const entry = cleanStore.get(ip)

  if (!entry || now > entry.resetAt) {
    cleanStore.set(ip, { count: 1, resetAt: now + windowMs })
    return { allowed: true, remaining: maxRequests - 1 }
  }

  entry.count++
  return {
    allowed: entry.count <= maxRequests,
    remaining: Math.max(0, maxRequests - entry.count),
  }
}

// 만료된 엔트리를 주기적으로 삭제하는 정리 타이머
const cleanupTimer = setInterval(() => {
  const now = Date.now()
  let deleted = 0
  for (const [ip, entry] of cleanStore) {
    if (now > entry.resetAt) {
      cleanStore.delete(ip)
      deleted++
    }
  }
  if (deleted > 0) console.log(`  cleaned up ${deleted} expired entries`)
}, 60_000)

// 비교 실행: 10만 개의 고유 IP 시뮬레이션
console.log('--- 정리 없는 Rate Limiter ---')
for (let i = 0; i < 100_000; i++) {
  rateLimit(`ip-${i}`)
}
console.log(`store.size: ${store.size}`) // 100,000

console.log('\n--- 주기적 정리가 있는 Rate Limiter ---')
for (let i = 0; i < 100_000; i++) {
  rateLimitWithCleanup(`ip-${i}`, 1) // 1ms 윈도우 (즉시 만료)
}
console.log(`cleanStore.size (정리 전): ${cleanStore.size}`)

// 만료 대기 후 정리 실행 (데모용 — 실제로는 setInterval이 처리)
await new Promise((r) => setTimeout(r, 10))
const now = Date.now()
for (const [ip, entry] of cleanStore) {
  if (now > entry.resetAt) cleanStore.delete(ip)
}
console.log(`cleanStore.size (정리 후): ${cleanStore.size}`) // 0

clearInterval(cleanupTimer)
