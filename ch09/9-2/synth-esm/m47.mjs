export const NAME = 'module-47'
export const VALUE = 47
export const TABLE = [47, 47*2, 47*3, 47*4, 47*5]

export class Helper {
  constructor() { this.id = 47 }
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
