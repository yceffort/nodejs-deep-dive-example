export const NAME = 'module-18'
export const VALUE = 18
export const TABLE = [18, 18*2, 18*3, 18*4, 18*5]

export class Helper {
  constructor() { this.id = 18 }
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
