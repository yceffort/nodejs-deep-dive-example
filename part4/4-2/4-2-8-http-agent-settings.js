/**
 * 예제 4.2.8 기본 Agent 설정과 커스텀 Agent 비교
 * 실행: node examples/part4/4-2/4-2-8-http-agent-settings.js
 */

import http from 'http';

// 기본 Agent 설정 확인
console.log('기본 Agent 설정:');
console.log('- globalAgent keepAlive:', http.globalAgent.keepAlive);
console.log('- new Agent() keepAlive:', new http.Agent().keepAlive);
console.log('- maxSockets:', http.globalAgent.maxSockets);
console.log('- maxFreeSockets:', http.globalAgent.maxFreeSockets);

// 커스텀 Agent 생성
const customAgent = new http.Agent({
  keepAlive: true,           // new Agent()의 기본값은 false이므로 명시적으로 활성화
  keepAliveMsecs: 1000,      // Keep-Alive 초기 지연 (TCP 레벨)
  agentKeepAliveTimeoutBuffer: 1000,  // 서버 힌트보다 조금 일찍 소켓 만료
  maxSockets: 5,             // 호스트당 최대 동시 연결 수
  maxFreeSockets: 2,         // 유휴 상태로 유지할 최대 연결 수
  timeout: 60000,            // 소켓 타임아웃
  scheduling: 'lifo'         // 'fifo' 또는 'lifo' (마지막 사용 연결 우선)
});

console.log('\n커스텀 Agent 설정:');
console.log('- keepAlive:', customAgent.keepAlive);
console.log('- maxSockets:', customAgent.maxSockets);
console.log('- scheduling:', customAgent.scheduling);
