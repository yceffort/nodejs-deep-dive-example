/**
 * 예제 2.2.57 의존성 역전 패턴
 * 실행: node examples/part2/2-2/2-2-57-dependency-inversion-app.mjs
 */
// examples/part2/2-2/2-2-57-dependency-inversion-app.mjs
// 2-2-57-dependency-inversion-app.mjs
import { createUserService, createPostService } from './2-2-57-dependency-inversion-types.mjs'
import { db } from './2-2-57-dependency-inversion-app-db.mjs'

export const userService = createUserService({ db, postService: null })
export const postService = createPostService({ db, userService })

// 순환 의존성 해결
userService.postService = postService
