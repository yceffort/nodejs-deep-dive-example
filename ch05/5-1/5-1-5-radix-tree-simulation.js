/**
 * 예제 5.1.5 래딕스 트리 경로 매칭 시뮬레이션
 * 실행: node examples/ch05/5-1/5-1-5-radix-tree-simulation.js
 */

class RadixNode {
  constructor(prefix = '') {
    this.prefix = prefix
    this.children = new Map() // Map<char, RadixNode>
    this.wildcardChild = null // 와일드카드(*) 분기
    this.isLeaf = false // 허용 경로의 끝인지 표시
  }
}

class RadixTree {
  constructor() {
    this.root = new RadixNode()
  }

  insert(path) {
    let node = this.root
    let remaining = path

    while (remaining.length > 0) {
      // 와일드카드 처리: * 이후는 모두 매칭
      if (remaining[0] === '*') {
        node.wildcardChild = new RadixNode('*')
        node.wildcardChild.isLeaf = true
        return
      }

      let matched = false
      for (const [char, child] of node.children) {
        const commonLen = this.commonPrefixLength(remaining, child.prefix)
        if (commonLen > 0) {
          if (commonLen < child.prefix.length) {
            // 기존 노드를 분할
            const splitNode = new RadixNode(child.prefix.slice(0, commonLen))
            child.prefix = child.prefix.slice(commonLen)
            splitNode.children.set(child.prefix[0], child)
            node.children.set(remaining[0], splitNode)

            remaining = remaining.slice(commonLen)
            if (remaining.length === 0) {
              splitNode.isLeaf = true
            } else {
              const newNode = new RadixNode(remaining)
              newNode.isLeaf = true
              splitNode.children.set(remaining[0], newNode)
            }
          } else {
            remaining = remaining.slice(commonLen)
            if (remaining.length === 0) {
              child.isLeaf = true
            }
            node = child
          }
          matched = true
          break
        }
      }

      if (!matched) {
        const newNode = new RadixNode(remaining)
        newNode.isLeaf = true
        node.children.set(remaining[0], newNode)
        return
      }
    }
  }

  lookup(path) {
    let node = this.root
    let remaining = path

    while (remaining.length > 0) {
      // 현재 노드가 leaf이고 남은 경로가 /로 시작하면 하위 경로이므로 허용
      if (node.isLeaf && remaining[0] === '/') return true
      // 와일드카드 자식이 있으면 모두 허용
      if (node.wildcardChild) return true

      let matched = false
      for (const [, child] of node.children) {
        if (remaining.startsWith(child.prefix)) {
          remaining = remaining.slice(child.prefix.length)
          node = child
          matched = true
          break
        }
      }
      if (!matched) return false
    }
    return node.isLeaf
  }

  commonPrefixLength(a, b) {
    let i = 0
    while (i < a.length && i < b.length && a[i] === b[i]) i++
    return i
  }
}

// --allow-fs-read=/app/data --allow-fs-read=/app/config --allow-fs-read=/tmp 시뮬레이션
const tree = new RadixTree()
tree.insert('/app/data')
tree.insert('/app/config')
tree.insert('/tmp')

console.log(tree.lookup('/app/data/secret.json')) // true  (하위 경로 허용)
console.log(tree.lookup('/app/config/db.json')) // true  (하위 경로 허용)
console.log(tree.lookup('/tmp/cache')) // true  (하위 경로 허용)
console.log(tree.lookup('/etc/passwd')) // false (허용 목록에 없음)
console.log(tree.lookup('/app/src/index.js')) // false (/app/src는 미허용)
