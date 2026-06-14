window.algorithmRegistry = window.algorithmRegistry || [];

window.algorithmRegistry.push({
  id: 'bst',
  name: 'Binary Search Tree (BST)',
  category: 'Tree',
  description: 'A Binary Search Tree is a node-based binary tree data structure which has the following properties: The left subtree of a node contains only nodes with keys lesser than the node’s key. The right subtree of a node contains only nodes with keys greater than the node’s key.',
  timeComplexity: 'O(log n)',
  spaceComplexity: 'O(n)',
  visualizationType: 'tree',
  code: {
    javascript: `class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}
class BST {
  constructor() {
    this.root = null;
  }
  insert(value) {
    const newNode = new Node(value);
    if (!this.root) {
      this.root = newNode;
      return this;
    }
    let current = this.root;
    while (true) {
      if (value === current.value) return undefined;
      if (value < current.value) {
        if (!current.left) {
          current.left = newNode;
          return this;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = newNode;
          return this;
        }
        current = current.right;
      }
    }
  }
}`,
    python: `class Node:
    def __init__(self, value):
        self.value = value
        self.left = None
        self.right = None

class BST:
    def __init__(self):
        self.root = None

    def insert(self, value):
        new_node = Node(value)
        if self.root is None:
            self.root = new_node
            return True
        temp = self.root
        while True:
            if new_node.value == temp.value:
                return False
            if new_node.value < temp.value:
                if temp.left is None:
                    temp.left = new_node
                    return True
                temp = temp.left
            else:
                if temp.right is None:
                    temp.right = new_node
                    return True
                temp = temp.right`,
    java: `class Node {
    int value;
    Node left;
    Node right;
    
    Node(int value) {
        this.value = value;
    }
}
public class BST {
    Node root;
    public boolean insert(int value) {
        Node newNode = new Node(value);
        if (root == null) {
            root = newNode;
            return true;
        }
        Node temp = root;
        while (true) {
            if (newNode.value == temp.value) return false;
            if (newNode.value < temp.value) {
                if (temp.left == null) {
                    temp.left = newNode;
                    return true;
                }
                temp = temp.left;
            } else {
                if (temp.right == null) {
                    temp.right = newNode;
                    return true;
                }
                temp = temp.right;
            }
        }
    }
}`
  },
  steps: [
    {
      description: 'Start with an empty BST. We want to insert 10, 5, and 15.',
      highlightLines: { javascript: [13, 14], python: [9, 10], java: [10, 11] },
      state: { nodes: [], highlights: {}, root: null }
    },
    {
      description: 'Insert 10: The tree is empty, so 10 becomes the root.',
      highlightLines: { javascript: [15, 16, 17, 18], python: [12, 13, 14, 15], java: [12, 13, 14, 15, 16] },
      state: { nodes: [{id: 'n10', value: 10, children: [null, null]}], highlights: {'n10': '#10B981'}, root: 'n10' }
    },
    {
      description: 'Insert 5: Start at root (10). 5 < 10, so go left.',
      highlightLines: { javascript: [22, 23, 24], python: [17, 19, 20], java: [19, 21, 22] },
      state: { nodes: [{id: 'n10', value: 10, children: [null, null]}], highlights: {'n10': '#00E5FF'}, root: 'n10' }
    },
    {
      description: 'The left child of 10 is empty, so insert 5 there.',
      highlightLines: { javascript: [25, 26], python: [21, 22], java: [23, 24] },
      state: { 
        nodes: [
          {id: 'n10', value: 10, children: ['n5', null]},
          {id: 'n5', value: 5, children: [null, null]}
        ], 
        highlights: {'n5': '#10B981'}, 
        root: 'n10' 
      }
    },
    {
      description: 'Insert 15: Start at root (10). 15 > 10, so go right.',
      highlightLines: { javascript: [29, 30], python: [25, 26], java: [28, 29] },
      state: { 
        nodes: [
          {id: 'n10', value: 10, children: ['n5', null]},
          {id: 'n5', value: 5, children: [null, null]}
        ], 
        highlights: {'n10': '#00E5FF'}, 
        root: 'n10' 
      }
    },
    {
      description: 'The right child of 10 is empty, so insert 15 there.',
      highlightLines: { javascript: [31, 32], python: [27, 28], java: [30, 31] },
      state: { 
        nodes: [
          {id: 'n10', value: 10, children: ['n5', 'n15']},
          {id: 'n5', value: 5, children: [null, null]},
          {id: 'n15', value: 15, children: [null, null]}
        ], 
        highlights: {'n15': '#10B981'}, 
        root: 'n10' 
      }
    }
  ]
});
