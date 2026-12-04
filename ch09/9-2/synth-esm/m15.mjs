export const NAME = 'module-15'
export const VALUE = 15
export const TABLE = [15, 15*2, 15*3, 15*4, 15*5]

export class Helper {
  constructor() { this.id = 15 }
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
