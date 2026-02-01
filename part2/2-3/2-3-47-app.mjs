/**
 * 예제 2.3.47 조립 지점에서 인스턴스 생성 및 주입
 * 실행: node examples/part2/2-3/2-3-47-app.mjs
 */
// app.mjs - 조립(Composition Root)
import { Logger, UserService } from 'my-services'

const logger = new Logger()
logger.setLevel('debug')
logger.addTransport({ write: (level, msg) => console.log(`[${level}] ${msg}`) })

const userService = new UserService(logger)

await userService.createUser({ email: 'user@example.com' })