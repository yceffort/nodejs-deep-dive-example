/**
 * 예제 2.3.47 조립 지점에서 인스턴스 생성 및 주입
 * 실행: node examples/part2/2-3/2-3-47-app.mjs
 *
 * 주의: 이 파일은 개념을 설명하기 위한 의사코드다. 외부 패키지나 가상 모듈에 의존하므로 node로 직접 실행되지 않는다.
 * @kind PSEUDOCODE
 * @demo Composition Root 패턴 시연 (my-services 의존)
 */
// app.mjs - 조립(Composition Root)
import { Logger, UserService } from 'my-services'

const logger = new Logger()
logger.setLevel('debug')
logger.addTransport({ write: (level, msg) => console.log(`[${level}] ${msg}`) })

const userService = new UserService(logger)

await userService.createUser({ email: 'user@example.com' })