/**
 * 예제 2.2.20 세 종류의 모듈 스페시파이어
 * 실행: node examples/part2/2-2/2-2-20-module-specifiers.mjs
 */
// examples/part2/2-2/2-2-20-module-specifiers.mjs
// 1. 상대 스페시파이어 (Relative Specifier)
import { helper } from './2-2-20-module-specifiers-helper.mjs'
import { util } from '../utils/util.mjs'

// 2. 베어 스페시파이어 (Bare Specifier)
import express from 'express'
import { useState } from 'react'
import lodash from 'lodash/map'

// 3. 절대 스페시파이어 (Absolute Specifier)
import config from 'file:///home/user/project/config.js'
import data from 'node:fs'
