export const NAME = 'module-13'
export const VALUE = 13
export const TABLE = [13, 13*2, 13*3, 13*4, 13*5]

export class Helper {
  constructor() { this.id = 13 }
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
