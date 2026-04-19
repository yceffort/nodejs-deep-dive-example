export const NAME = 'module-30'
export const VALUE = 30
export const TABLE = [30, 30*2, 30*3, 30*4, 30*5]

export class Helper {
  constructor() { this.id = 30 }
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
