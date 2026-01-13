// example/app.ts
import { add, greet } from './utils'

const result = add(1, 2)
console.log(`1 + 2 = ${result}`)

const message = greet('TypeScript')
console.log(message)

interface User {
  name: string
  age: number
}

const user: User = { name: 'Alice', age: 30 }
console.log(`User: ${user.name}, Age: ${user.age}`)
