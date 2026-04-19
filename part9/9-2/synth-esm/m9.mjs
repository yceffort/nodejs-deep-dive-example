export const NAME = 'module-9'
export const VALUE = 9
export const TABLE = [9, 9*2, 9*3, 9*4, 9*5]

export class Helper {
  constructor() { this.id = 9 }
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
