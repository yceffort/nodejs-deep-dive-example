/**
 * 예제 2.3.45 인스턴스를 공유하는 애플리케이션 구조
 * 실행: node examples/part2/2-3/2-3-45-app.mjs
 */
// app.mjs
import { ConfigManager } from 'my-config'

// 애플리케이션 진입점에서 인스턴스 생성
export const appConfig = new ConfigManager()
appConfig.set('apiUrl', 'https://api.example.com')
appConfig.set('timeout', 5000)