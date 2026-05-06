/**
 * 예제 2.2.2 ESM import의 정적 제약
 * 실행: node examples/part2/2-2/2-2-2-esm-import.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo ESM import의 정적 제약을 보여주는 SyntaxError 시연
 */
// examples/part2/2-2/2-2-2-esm-import.mjs
// ESM - 반드시 최상위에 위치
import { readFile } from 'node:fs/promises'
import express from 'express'

// ❌ SyntaxError: import는 조건문 안에 올 수 없다
if (condition) {
  import something from './2-2-2-esm-import-something.mjs'  // SyntaxError
}

// ❌ SyntaxError: 변수를 경로로 사용할 수 없다
const name = 'express'
import pkg from name  // SyntaxError
