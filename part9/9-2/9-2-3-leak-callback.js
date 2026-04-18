/**
 * 9.2.3.2 callback 핸들러의 timeout 시연
 *
 * 모듈 초기화 단계에서 setInterval을 일부러 남겨 두고,
 * callback 스타일 핸들러로 응답을 반환한다.
 * 기본값 callbackWaitsForEmptyEventLoop = true 이므로,
 * Lambda는 callback 호출 후에도 이벤트 루프가 비기를 기다린다.
 * setInterval이 active handle로 남아 있어 루프는 비지 않으며,
 * 결국 함수 Timeout(SAM 템플릿에서 5초로 짧게 설정) 후 종료된다.
 *
 * 본문: 9.2.3.2 (Lambda 런타임이 루프를 제어하는 방식)
 */
setInterval(() => {
  /* no-op — 의도적으로 닫지 않는 timer */
}, 60_000)

export const handler = (event, context, callback) => {
  // callback은 호출하지만, 위의 active handle 때문에 응답이 곧바로 발사되지 않음.
  callback(null, { ok: true })
}
