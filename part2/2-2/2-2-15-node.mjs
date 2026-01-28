/**
 * 예제 2.2.15 node: 접두사 사용
 * 실행: node examples/part2/2-2/2-2-15-node.mjs
 */
// examples/part2/2-2/2-2-15-node.mjs
// 권장 - node: 접두사 사용
import fs from 'node:fs'
import { EventEmitter } from 'node:events'
import { setTimeout } from 'node:timers/promises'

// 가능하지만 비권장
import fs from 'fs'
