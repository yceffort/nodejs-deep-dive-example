export const NAME = 'module-36'
export const VALUE = 36
export const TABLE = [36, 36*2, 36*3, 36*4, 36*5]

export class Helper {
  constructor() { this.id = 36 }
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
