/**
 * @description 비동기 콜백에서 스택 트레이스가 끊기는 현상을 보여준다
 * @execution node 6-2-1-async-callback-stack.js
 * @expected
 *   SyntaxError: Unexpected token ...
 *     at JSON.parse (<anonymous>)
 *     at processData (...)
 *     at FSReqCallback.readFileAfterClose [as oncomplete] (...)
 *   → main()과 readAndProcess()가 스택에 없음
 */
import { readFile } from 'node:fs'

function processData(data) {
  JSON.parse(data)  // 잘못된 JSON이면 에러
}

function readAndProcess() {
  readFile(new URL('./invalid.json', import.meta.url), 'utf8', (err, data) => {
    if (err) throw err
    processData(data)
  })
}

function main() {
  readAndProcess()
}

main()
