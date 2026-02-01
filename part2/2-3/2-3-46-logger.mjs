/**
 * 예제 2.3.46 의존성 주입 패턴
 * 실행: node examples/part2/2-3/2-3-46-logger.mjs
 */
// logger.mjs
export class Logger {
  #level = 'info'
  #transports = []

  setLevel(level) {
    this.#level = level
  }

  addTransport(transport) {
    this.#transports.push(transport)
  }

  log(level, message) {
    if (this.#shouldLog(level)) {
      for (const transport of this.#transports) {
        transport.write(level, message)
      }
    }
  }

  #shouldLog(level) {
    const levels = ['debug', 'info', 'warn', 'error']
    return levels.indexOf(level) >= levels.indexOf(this.#level)
  }
}

// 서비스에서 로거를 주입받음
export class UserService {
  #logger

  constructor(logger) {
    this.#logger = logger
  }

  async createUser(data) {
    this.#logger.log('info', `사용자 생성: ${data.email}`)
    // ...
  }
}