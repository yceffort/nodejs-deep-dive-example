export const NAME = 'module-31'
export const VALUE = 31
export const TABLE = [31, 31*2, 31*3, 31*4, 31*5]

export class Helper {
  constructor() { this.id = 31 }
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
