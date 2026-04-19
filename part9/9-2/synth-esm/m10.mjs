export const NAME = 'module-10'
export const VALUE = 10
export const TABLE = [10, 10*2, 10*3, 10*4, 10*5]

export class Helper {
  constructor() { this.id = 10 }
  doSomething(input) { return `${NAME}:${input}` }
  combine(a, b) { return a + b + VALUE }
  describe() { return { name: NAME, value: VALUE, table: TABLE } }
}

export function compute(x) {
  let r = x
  for (let k = 0; k < 5; k++) r = r * VALUE + k
  return r
}

export default new Helper()
