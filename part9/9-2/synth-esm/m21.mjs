export const NAME = 'module-21'
export const VALUE = 21
export const TABLE = [21, 21*2, 21*3, 21*4, 21*5]

export class Helper {
  constructor() { this.id = 21 }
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
