export const NAME = 'module-11'
export const VALUE = 11
export const TABLE = [11, 11*2, 11*3, 11*4, 11*5]

export class Helper {
  constructor() { this.id = 11 }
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
