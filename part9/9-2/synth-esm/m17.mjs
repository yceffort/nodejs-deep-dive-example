export const NAME = 'module-17'
export const VALUE = 17
export const TABLE = [17, 17*2, 17*3, 17*4, 17*5]

export class Helper {
  constructor() { this.id = 17 }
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
