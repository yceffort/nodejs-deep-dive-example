export const NAME = 'module-16'
export const VALUE = 16
export const TABLE = [16, 16*2, 16*3, 16*4, 16*5]

export class Helper {
  constructor() { this.id = 16 }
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
