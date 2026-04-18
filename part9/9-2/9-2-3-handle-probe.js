/**
 * 9.2.3.4 활성 핸들 진단 데모 (async 핸들러)
 *
 * 모듈 초기화 단계에서 setInterval을 일부러 만들어 두고,
 * 핸들러는 그것을 정리하지 않은 채 끝낸다.
 *
 * - async 핸들러이므로 응답은 정상적으로 즉시 발사된다 (timeout 없음).
 * - 그러나 setInterval은 active handle로 남아 execution environment에 freeze된다.
 * - 다음 invocation이 같은 environment에서 깨어나면 invocationCount가 증가하고,
 *   getActiveResourcesInfo() 출력에 'Timeout'이 그대로 들어 있다.
 *
 * Cold Start 시 invocationCount는 1, Warm Start에서는 1씩 증가한다.
 *
 * 본문: 9.2.3 (이벤트 루프 종료 조건의 반전), 9.2.3.4 (활성 핸들 진단)
 */
import { getActiveResourcesInfo } from 'node:process'

let invocationCount = 0
// 의도적으로 정리하지 않는 timer — frozen contamination을 만들기 위함
setInterval(() => {
  /* no-op */
}, 60_000)

export async function handler() {
  invocationCount++
  const active = getActiveResourcesInfo()
  const payload = {
    invocationCount,
    activeResources: active,
    distinctTypes: [...new Set(active)].sort(),
  }
  // CloudWatch에 그대로 보이게 하기 위해 응답 외에 한 줄 로그도 남긴다.
  console.log('handle-probe:', JSON.stringify(payload))
  return payload
}
