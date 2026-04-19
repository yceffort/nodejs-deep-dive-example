export const NAME = 'module-26'
export const VALUE = 26
export const TABLE = [26, 26*2, 26*3, 26*4, 26*5]

export class Helper {
  constructor() { this.id = 26 }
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
