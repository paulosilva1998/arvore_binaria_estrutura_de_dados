class Node {
    constructor(value){
        this.value = value
        this.left = null
        this.right = null
    }
}
class BinaryTree {
    constructor(){ this.root = null }
    insert(value) {
        const node = new Node(value)
        
        if (this.root === null) {
            this.root = node
            return true;
        }

        let n = this.root
        while(true) {
            if (n.value === value) return false;

            if (value > n.value) {
                if (n.right === null) return n.right = node 
                n = n.right
            } else {
                if (n.left === null) return n.left = node
                n = n.left
            }
        }
    }

    includes(value) {
        let n = this.root

        while (n) {
            if (n.value === value) return true
            n = (value > n.value) ? n.right : n.left 
        }

        return false
    }

    min() {
        let n = this.root
        while (n.left) n = n.left
        return n.value
    }

    max() {
        let n = this.root
        while (n.right) n = n.right
        return n.value
    }
}
const tree = new BinaryTree()

tree.insert(5)
tree.insert(7)
tree.insert(3)
tree.insert(9)
tree.insert(6)

console.log(tree.includes(5))
console.log(tree.includes(6))
console.log(tree.includes(10))

console.log(tree.min())
console.log(tree.max())


tree.insert(1)
tree.insert(10)


console.log(tree.min())
console.log(tree.max())
