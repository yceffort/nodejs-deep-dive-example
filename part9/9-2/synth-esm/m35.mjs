export const NAME = 'module-35'
export const VALUE = 35
export const TABLE = [35, 35*2, 35*3, 35*4, 35*5]

export class Helper {
  constructor() { this.id = 35 }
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
