export const NAME = 'module-23'
export const VALUE = 23
export const TABLE = [23, 23*2, 23*3, 23*4, 23*5]

export class Helper {
  constructor() { this.id = 23 }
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
