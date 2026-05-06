/**
 * 예제 2.2.15 node: 접두사 사용
 * 실행: node examples/part2/2-2/2-2-15-node.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo node: 접두사 권장/비권장 비교 (중복 import로 SyntaxError)
 */
// examples/part2/2-2/2-2-15-node.mjs
// 권장 - node: 접두사 사용
import fs from 'node:fs'
import { EventEmitter } from 'node:events'
import { setTimeout } from 'node:timers/promises'

// 가능하지만 비권장
import fs from 'fs'
