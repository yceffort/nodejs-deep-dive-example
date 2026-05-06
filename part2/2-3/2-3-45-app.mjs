/**
 * 예제 2.3.45 인스턴스를 공유하는 애플리케이션 구조
 * 실행: node examples/part2/2-3/2-3-45-app.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo 인스턴스 공유 패턴 시연 (my-config 의존)
 */
// app.mjs
import { ConfigManager } from 'my-config'

// 애플리케이션 진입점에서 인스턴스 생성
export const appConfig = new ConfigManager()
appConfig.set('apiUrl', 'https://api.example.com')
appConfig.set('timeout', 5000)