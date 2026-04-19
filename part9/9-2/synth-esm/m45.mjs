export const NAME = 'module-45'
export const VALUE = 45
export const TABLE = [45, 45*2, 45*3, 45*4, 45*5]

export class Helper {
  constructor() { this.id = 45 }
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
