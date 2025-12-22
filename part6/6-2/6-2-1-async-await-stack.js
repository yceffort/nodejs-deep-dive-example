// examples/part6/6-2/6-2-1-async-await-stack.js
async function fetchUser(id) {
  return { id, name: 'Alice' }
}

async function processUser(user) {
  return user.profile.avatar  // 에러 발생
}

async function handleRequest() {
  const user = await fetchUser(1)
  return await processUser(user)
}

async function main() {
  await handleRequest()
}

main().catch(err => console.error(err.stack))
