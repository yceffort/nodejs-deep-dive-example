/**
 * 예제 2.2.57 의존성 역전 패턴
 * 실행: node examples/part2/2-2/2-2-57-dependency-inversion-app.mjs
 */
// examples/part2/2-2/2-2-57-dependency-inversion-app.mjs
// 2-2-57-dependency-inversion-app.mjs
import { createUserService, createPostService } from './2-2-57-dependency-inversion-types.mjs'
import { db } from './2-2-57-dependency-inversion-app-db.mjs'

const deps = { db, userService: null, postService: null }
export const userService = createUserService(deps)
export const postService = createPostService(deps)

// 두 서비스가 모두 만들어진 뒤 deps를 채워 순환 의존을 해소한다
deps.userService = userService
deps.postService = postService
