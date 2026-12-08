/**
 * 예제 2.2.20 세 종류의 모듈 스페시파이어
 * 실행: node examples/ch02/2-2/2-2-20-module-specifiers.mjs
 *
 * 주의: 이 파일은 의도적으로 에러를 시연한다. node로 직접 실행하면 해당 에러가 발생한다.
 * @kind INTENTIONAL_ERROR
 * @demo 세 종류의 모듈 스페시파이어 시연 (외부 패키지/절대경로)
 */
// examples/ch02/2-2/2-2-20-module-specifiers.mjs
// 1. 상대 스페시파이어 (Relative Specifier)
import { helper } from './2-2-20-module-specifiers-helper.mjs'
import { util } from '../utils/util.mjs'

// 2. 베어 스페시파이어 (Bare Specifier)
import express from 'express'
import { useState } from 'react'
import lodash from 'lodash/map.js'

// 3. 절대 스페시파이어 (Absolute Specifier)
import config from 'file:///home/user/project/config.js'
import data from 'node:fs'
