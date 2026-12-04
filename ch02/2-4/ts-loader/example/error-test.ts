// example/error-test.ts
function throwError(): never {
  throw new Error('Something went wrong!')
}

function main() {
  console.log('Before error')
  throwError()
  console.log('After error')
}

main()
