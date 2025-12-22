// examples/part6/6-2/6-2-1-promise-stack.js
function fetchUser(id) {
  return Promise.resolve({ id, name: 'Alice' })
}

function processUser(user) {
  return user.profile.avatar  // user.profile이 undefined
}

function main() {
  fetchUser(1)
    .then(processUser)
    .then(avatar => console.log(avatar))
    .catch(err => console.error(err.stack))
}

main()
