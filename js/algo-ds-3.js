window.algorithmRegistry = window.algorithmRegistry || [];

// ============================================================
// 1. Disjoint Set / Union-Find
// ============================================================
window.algorithmRegistry.push({
  id: 'union-find',
  name: 'Disjoint Set / Union-Find',
  category: 'Advanced Data Structures',
  description: 'Union-Find (Disjoint Set Union) is a data structure that tracks elements partitioned into disjoint sets. It supports near-constant time union and find operations using path compression and union by rank. Commonly used for cycle detection in graphs, Kruskal\'s MST, and connected components.',
  timeComplexity: 'O(α(n)) per operation (inverse Ackermann)',
  spaceComplexity: 'O(n)',
  visualizationType: 'tree',
  code: {
    javascript: `class UnionFind {
  constructor(n) {
    this.parent = Array.from({length: n}, (_, i) => i); // Each node is its own parent
    this.rank = new Array(n).fill(0);                   // Rank starts at 0
  }

  // Find with path compression
  find(x) {
    if (this.parent[x] !== x) {       // If x is not root
      this.parent[x] = this.find(this.parent[x]); // Path compression
    }
    return this.parent[x];            // Return root
  }

  // Union by rank
  union(x, y) {
    let rootX = this.find(x);         // Find root of x
    let rootY = this.find(y);         // Find root of y
    if (rootX === rootY) return false; // Already in same set
    if (this.rank[rootX] < this.rank[rootY]) {       // Attach smaller tree
      this.parent[rootX] = rootY;                    //   under larger tree
    } else if (this.rank[rootX] > this.rank[rootY]) {
      this.parent[rootY] = rootX;
    } else {
      this.parent[rootY] = rootX;     // Same rank: pick one
      this.rank[rootX]++;             // Increase rank
    }
    return true;
  }
}

// Example usage
const uf = new UnionFind(5);   // Sets: {0},{1},{2},{3},{4}
uf.union(0, 1);                // Merge {0} and {1}
uf.union(2, 3);                // Merge {2} and {3}
uf.union(0, 2);                // Merge {0,1} and {2,3}
uf.union(3, 4);                // Merge {0,1,2,3} and {4}
console.log(uf.find(4));       // All connected to same root`,
    python: `class UnionFind:
    def __init__(self, n):
        self.parent = list(range(n))  # Each node is its own parent
        self.rank = [0] * n           # Rank starts at 0

    def find(self, x):
        """Find with path compression"""
        if self.parent[x] != x:       # If x is not root
            self.parent[x] = self.find(self.parent[x])  # Path compression
        return self.parent[x]         # Return root

    def union(self, x, y):
        """Union by rank"""
        root_x = self.find(x)         # Find root of x
        root_y = self.find(y)         # Find root of y
        if root_x == root_y:          # Already in same set
            return False
        if self.rank[root_x] < self.rank[root_y]:       # Attach smaller tree
            self.parent[root_x] = root_y                 #   under larger tree
        elif self.rank[root_x] > self.rank[root_y]:
            self.parent[root_y] = root_x
        else:
            self.parent[root_y] = root_x  # Same rank: pick one
            self.rank[root_x] += 1        # Increase rank
        return True

# Example usage
uf = UnionFind(5)       # Sets: {0},{1},{2},{3},{4}
uf.union(0, 1)          # Merge {0} and {1}
uf.union(2, 3)          # Merge {2} and {3}
uf.union(0, 2)          # Merge {0,1} and {2,3}
uf.union(3, 4)          # Merge {0,1,2,3} and {4}
print(uf.find(4))       # All connected to same root`,
    java: `class UnionFind {
    int[] parent; // Parent array
    int[] rank;   // Rank array

    UnionFind(int n) {
        parent = new int[n];
        rank = new int[n];
        for (int i = 0; i < n; i++) {
            parent[i] = i;  // Each node is its own parent
            rank[i] = 0;    // Rank starts at 0
        }
    }

    // Find with path compression
    int find(int x) {
        if (parent[x] != x) {          // If x is not root
            parent[x] = find(parent[x]); // Path compression
        }
        return parent[x];              // Return root
    }

    // Union by rank
    boolean union(int x, int y) {
        int rootX = find(x);           // Find root of x
        int rootY = find(y);           // Find root of y
        if (rootX == rootY) return false; // Already in same set
        if (rank[rootX] < rank[rootY]) {          // Attach smaller tree
            parent[rootX] = rootY;                //   under larger tree
        } else if (rank[rootX] > rank[rootY]) {
            parent[rootY] = rootX;
        } else {
            parent[rootY] = rootX;     // Same rank: pick one
            rank[rootX]++;             // Increase rank
        }
        return true;
    }

    public static void main(String[] args) {
        UnionFind uf = new UnionFind(5); // Sets: {0},{1},{2},{3},{4}
        uf.union(0, 1);                 // Merge {0} and {1}
        uf.union(2, 3);                 // Merge {2} and {3}
        uf.union(0, 2);                 // Merge {0,1} and {2,3}
        uf.union(3, 4);                 // Merge {0,1,2,3} and {4}
        System.out.println(uf.find(4)); // All connected to same root
    }
}`
  },
  steps: [
    {
      description: 'Initialize Union-Find with 5 elements {0, 1, 2, 3, 4}. Each element is its own parent (self-loop), forming 5 individual sets. All ranks are 0.',
      highlightLines: { javascript: [2, 3, 4], python: [3, 4], java: [6, 7, 8, 9, 10] },
      state: {
        nodes: [
          { id: 0, value: '0', x: 100, y: 100, children: [] },
          { id: 1, value: '1', x: 250, y: 100, children: [] },
          { id: 2, value: '2', x: 400, y: 100, children: [] },
          { id: 3, value: '3', x: 550, y: 100, children: [] },
          { id: 4, value: '4', x: 700, y: 100, children: [] }
        ],
        highlights: { 0: '#00E5FF', 1: '#00E5FF', 2: '#00E5FF', 3: '#00E5FF', 4: '#00E5FF' },
        labels: { 0: 'rank:0', 1: 'rank:0', 2: 'rank:0', 3: 'rank:0', 4: 'rank:0' },
        root: null
      }
    },
    {
      description: 'Union(0, 1): find(0)=0, find(1)=1. Both roots have rank 0, so we attach 1 under 0 and increment rank[0] to 1. Sets: {0,1}, {2}, {3}, {4}.',
      highlightLines: { javascript: [15, 16, 17, 22, 23, 24], python: [12, 13, 14, 21, 22, 23], java: [22, 23, 24, 30, 31, 32] },
      state: {
        nodes: [
          { id: 0, value: '0', x: 100, y: 50, children: [1] },
          { id: 1, value: '1', x: 100, y: 150, children: [] },
          { id: 2, value: '2', x: 300, y: 100, children: [] },
          { id: 3, value: '3', x: 450, y: 100, children: [] },
          { id: 4, value: '4', x: 600, y: 100, children: [] }
        ],
        highlights: { 0: '#10B981', 1: '#00E5FF' },
        labels: { 0: 'rank:1', 1: 'rank:0' },
        root: null
      }
    },
    {
      description: 'Union(2, 3): find(2)=2, find(3)=3. Both roots have rank 0, so we attach 3 under 2 and increment rank[2] to 1. Sets: {0,1}, {2,3}, {4}.',
      highlightLines: { javascript: [15, 16, 17, 22, 23, 24], python: [12, 13, 14, 21, 22, 23], java: [22, 23, 24, 30, 31, 32] },
      state: {
        nodes: [
          { id: 0, value: '0', x: 100, y: 50, children: [1] },
          { id: 1, value: '1', x: 100, y: 150, children: [] },
          { id: 2, value: '2', x: 350, y: 50, children: [3] },
          { id: 3, value: '3', x: 350, y: 150, children: [] },
          { id: 4, value: '4', x: 550, y: 100, children: [] }
        ],
        highlights: { 2: '#10B981', 3: '#00E5FF' },
        labels: { 0: 'rank:1', 1: 'rank:0', 2: 'rank:1', 3: 'rank:0' },
        root: null
      }
    },
    {
      description: 'Union(0, 2): find(0)=0, find(2)=2. Both roots have rank 1. Same rank, so attach 2 under 0 and increment rank[0] to 2. Sets: {0,1,2,3}, {4}.',
      highlightLines: { javascript: [15, 16, 17, 22, 23, 24], python: [12, 13, 14, 21, 22, 23], java: [22, 23, 24, 30, 31, 32] },
      state: {
        nodes: [
          { id: 0, value: '0', x: 350, y: 30, children: [1, 2] },
          { id: 1, value: '1', x: 250, y: 130, children: [] },
          { id: 2, value: '2', x: 450, y: 130, children: [3] },
          { id: 3, value: '3', x: 450, y: 230, children: [] },
          { id: 4, value: '4', x: 650, y: 100, children: [] }
        ],
        highlights: { 0: '#10B981', 2: '#00E5FF' },
        labels: { 0: 'rank:2', 1: 'rank:0', 2: 'rank:1', 3: 'rank:0' },
        root: 0
      }
    },
    {
      description: 'Union(3, 4): find(3) triggers path compression. Start at 3→parent is 2→parent is 0 (root). Path compression makes 3 point directly to 0. find(4)=4.',
      highlightLines: { javascript: [8, 9, 10], python: [7, 8], java: [15, 16, 17] },
      state: {
        nodes: [
          { id: 0, value: '0', x: 350, y: 30, children: [1, 2, 3] },
          { id: 1, value: '1', x: 200, y: 130, children: [] },
          { id: 2, value: '2', x: 350, y: 130, children: [] },
          { id: 3, value: '3', x: 500, y: 130, children: [] },
          { id: 4, value: '4', x: 650, y: 100, children: [] }
        ],
        highlights: { 3: '#F59E0B', 0: '#10B981', 4: '#EF4444' },
        labels: { 0: 'rank:2', 3: 'compressed!', 4: 'root:4' },
        root: 0
      }
    },
    {
      description: 'Union(3, 4) continued: rootX=0 (rank 2), rootY=4 (rank 0). Since rank[0] > rank[4], attach 4 under 0. Sets: {0,1,2,3,4} — all connected!',
      highlightLines: { javascript: [19, 20], python: [18, 19], java: [27, 28] },
      state: {
        nodes: [
          { id: 0, value: '0', x: 350, y: 30, children: [1, 2, 3, 4] },
          { id: 1, value: '1', x: 150, y: 150, children: [] },
          { id: 2, value: '2', x: 275, y: 150, children: [] },
          { id: 3, value: '3', x: 425, y: 150, children: [] },
          { id: 4, value: '4', x: 550, y: 150, children: [] }
        ],
        highlights: { 0: '#10B981', 4: '#00E5FF' },
        labels: { 0: 'rank:2 (root)', 4: 'attached' },
        root: 0
      }
    },
    {
      description: 'find(4) = 0. All 5 elements now belong to a single set with root 0. Path compression keeps the tree flat for O(α(n)) ≈ O(1) future operations.',
      highlightLines: { javascript: [31], python: [28], java: [39] },
      state: {
        nodes: [
          { id: 0, value: '0', x: 350, y: 30, children: [1, 2, 3, 4] },
          { id: 1, value: '1', x: 150, y: 150, children: [] },
          { id: 2, value: '2', x: 275, y: 150, children: [] },
          { id: 3, value: '3', x: 425, y: 150, children: [] },
          { id: 4, value: '4', x: 550, y: 150, children: [] }
        ],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981', 3: '#10B981', 4: '#10B981' },
        labels: { 0: 'root', 1: 'child', 2: 'child', 3: 'child', 4: 'child' },
        root: 0
      }
    }
  ]
});

// ============================================================
// 2. Segment Tree
// ============================================================
window.algorithmRegistry.push({
  id: 'segment-tree',
  name: 'Segment Tree',
  category: 'Advanced Data Structures',
  description: 'A Segment Tree is a binary tree used for storing intervals/segments. It allows querying aggregate values (sum, min, max) over a range and updating elements efficiently in O(log n) time. Essential for range query problems in competitive programming and interviews.',
  timeComplexity: 'O(log n) query/update, O(n) build',
  spaceComplexity: 'O(n)',
  visualizationType: 'tree',
  code: {
    javascript: `class SegmentTree {
  constructor(arr) {
    this.n = arr.length;
    this.tree = new Array(4 * this.n).fill(0); // 4x space for tree
    this.build(arr, 1, 0, this.n - 1);         // Build from root
  }

  // Build segment tree recursively
  build(arr, node, start, end) {
    if (start === end) {                  // Leaf node
      this.tree[node] = arr[start];       // Store array value
    } else {
      let mid = Math.floor((start + end) / 2);
      this.build(arr, 2*node, start, mid);      // Build left child
      this.build(arr, 2*node+1, mid+1, end);    // Build right child
      this.tree[node] = this.tree[2*node] + this.tree[2*node+1]; // Merge
    }
  }

  // Range sum query [l, r]
  query(node, start, end, l, r) {
    if (r < start || end < l) return 0;   // No overlap
    if (l <= start && end <= r) {         // Total overlap
      return this.tree[node];             // Return stored sum
    }
    let mid = Math.floor((start + end) / 2);
    let leftSum = this.query(2*node, start, mid, l, r);    // Query left
    let rightSum = this.query(2*node+1, mid+1, end, l, r); // Query right
    return leftSum + rightSum;            // Combine results
  }

  // Point update: set arr[idx] = val
  update(node, start, end, idx, val) {
    if (start === end) {                  // Leaf node found
      this.tree[node] = val;              // Update value
    } else {
      let mid = Math.floor((start + end) / 2);
      if (idx <= mid) {
        this.update(2*node, start, mid, idx, val);       // Go left
      } else {
        this.update(2*node+1, mid+1, end, idx, val);     // Go right
      }
      this.tree[node] = this.tree[2*node] + this.tree[2*node+1]; // Re-merge
    }
  }
}

// Example: Range Sum Query
const arr = [1, 3, 5, 7, 9, 11];
const st = new SegmentTree(arr);
console.log(st.query(1, 0, 5, 1, 4)); // Sum of arr[1..4] = 3+5+7+9 = 24`,
    python: `class SegmentTree:
    def __init__(self, arr):
        self.n = len(arr)
        self.tree = [0] * (4 * self.n)  # 4x space for tree
        self.build(arr, 1, 0, self.n - 1)  # Build from root

    def build(self, arr, node, start, end):
        """Build segment tree recursively"""
        if start == end:                    # Leaf node
            self.tree[node] = arr[start]    # Store array value
        else:
            mid = (start + end) // 2
            self.build(arr, 2*node, start, mid)      # Build left child
            self.build(arr, 2*node+1, mid+1, end)    # Build right child
            self.tree[node] = self.tree[2*node] + self.tree[2*node+1]  # Merge

    def query(self, node, start, end, l, r):
        """Range sum query [l, r]"""
        if r < start or end < l:            # No overlap
            return 0
        if l <= start and end <= r:         # Total overlap
            return self.tree[node]          # Return stored sum
        mid = (start + end) // 2
        left_sum = self.query(2*node, start, mid, l, r)    # Query left
        right_sum = self.query(2*node+1, mid+1, end, l, r) # Query right
        return left_sum + right_sum         # Combine results

    def update(self, node, start, end, idx, val):
        """Point update: set arr[idx] = val"""
        if start == end:                    # Leaf node found
            self.tree[node] = val           # Update value
        else:
            mid = (start + end) // 2
            if idx <= mid:
                self.update(2*node, start, mid, idx, val)       # Go left
            else:
                self.update(2*node+1, mid+1, end, idx, val)     # Go right
            self.tree[node] = self.tree[2*node] + self.tree[2*node+1]  # Re-merge

# Example: Range Sum Query
arr = [1, 3, 5, 7, 9, 11]
st = SegmentTree(arr)
print(st.query(1, 0, 5, 1, 4))  # Sum of arr[1..4] = 3+5+7+9 = 24`,
    java: `class SegmentTree {
    int[] tree;  // Segment tree array
    int n;       // Size of input array

    SegmentTree(int[] arr) {
        n = arr.length;
        tree = new int[4 * n];              // 4x space for tree
        build(arr, 1, 0, n - 1);            // Build from root
    }

    // Build segment tree recursively
    void build(int[] arr, int node, int start, int end) {
        if (start == end) {                 // Leaf node
            tree[node] = arr[start];        // Store array value
        } else {
            int mid = (start + end) / 2;
            build(arr, 2*node, start, mid);      // Build left child
            build(arr, 2*node+1, mid+1, end);    // Build right child
            tree[node] = tree[2*node] + tree[2*node+1]; // Merge
        }
    }

    // Range sum query [l, r]
    int query(int node, int start, int end, int l, int r) {
        if (r < start || end < l) return 0;  // No overlap
        if (l <= start && end <= r) {        // Total overlap
            return tree[node];               // Return stored sum
        }
        int mid = (start + end) / 2;
        int leftSum = query(2*node, start, mid, l, r);    // Query left
        int rightSum = query(2*node+1, mid+1, end, l, r); // Query right
        return leftSum + rightSum;           // Combine results
    }

    // Point update: set arr[idx] = val
    void update(int node, int start, int end, int idx, int val) {
        if (start == end) {                  // Leaf node found
            tree[node] = val;                // Update value
        } else {
            int mid = (start + end) / 2;
            if (idx <= mid) {
                update(2*node, start, mid, idx, val);       // Go left
            } else {
                update(2*node+1, mid+1, end, idx, val);     // Go right
            }
            tree[node] = tree[2*node] + tree[2*node+1]; // Re-merge
        }
    }

    public static void main(String[] args) {
        int[] arr = {1, 3, 5, 7, 9, 11};
        SegmentTree st = new SegmentTree(arr);
        System.out.println(st.query(1, 0, 5, 1, 4)); // Sum of arr[1..4] = 24
    }
}`
  },
  steps: [
    {
      description: 'Start with input array [1, 3, 5, 7, 9, 11]. We will build a segment tree where each node stores the sum of its range. The tree is stored in an array of size 4n.',
      highlightLines: { javascript: [2, 3, 4], python: [3, 4, 5], java: [5, 6, 7, 8] },
      state: {
        nodes: [
          { id: 'arr0', value: '1', x: 80, y: 300, children: [] },
          { id: 'arr1', value: '3', x: 200, y: 300, children: [] },
          { id: 'arr2', value: '5', x: 320, y: 300, children: [] },
          { id: 'arr3', value: '7', x: 440, y: 300, children: [] },
          { id: 'arr4', value: '9', x: 560, y: 300, children: [] },
          { id: 'arr5', value: '11', x: 680, y: 300, children: [] }
        ],
        highlights: { 'arr0': '#00E5FF', 'arr1': '#00E5FF', 'arr2': '#00E5FF', 'arr3': '#00E5FF', 'arr4': '#00E5FF', 'arr5': '#00E5FF' },
        labels: { 'arr0': '[0]', 'arr1': '[1]', 'arr2': '[2]', 'arr3': '[3]', 'arr4': '[4]', 'arr5': '[5]' },
        root: null
      }
    },
    {
      description: 'Build leaf nodes of the segment tree. Each leaf stores one array element. Leaves represent ranges [0,0], [1,1], [2,2], [3,3], [4,4], [5,5].',
      highlightLines: { javascript: [9, 10, 11], python: [9, 10], java: [13, 14] },
      state: {
        nodes: [
          { id: 'n1', value: '36', x: 380, y: 30, children: ['n2', 'n3'] },
          { id: 'n2', value: '?', x: 200, y: 100, children: ['n4', 'n5'] },
          { id: 'n3', value: '?', x: 560, y: 100, children: ['n6', 'n7'] },
          { id: 'n4', value: '?', x: 120, y: 180, children: ['l0', 'l1'] },
          { id: 'n5', value: '?', x: 280, y: 180, children: ['l2'] },
          { id: 'n6', value: '?', x: 480, y: 180, children: ['l3', 'l4'] },
          { id: 'n7', value: '11', x: 640, y: 180, children: [] },
          { id: 'l0', value: '1', x: 80, y: 270, children: [] },
          { id: 'l1', value: '3', x: 160, y: 270, children: [] },
          { id: 'l2', value: '5', x: 280, y: 270, children: [] },
          { id: 'l3', value: '7', x: 440, y: 270, children: [] },
          { id: 'l4', value: '9', x: 520, y: 270, children: [] }
        ],
        highlights: { 'l0': '#10B981', 'l1': '#10B981', 'l2': '#10B981', 'l3': '#10B981', 'l4': '#10B981', 'n7': '#10B981' },
        labels: { 'l0': '[0,0]', 'l1': '[1,1]', 'l2': '[2,2]', 'l3': '[3,3]', 'l4': '[4,4]', 'n7': '[5,5]' },
        root: 'n1'
      }
    },
    {
      description: 'Build internal nodes bottom-up. Node [0,1] = 1+3 = 4. Node [3,4] = 7+9 = 16. Each internal node stores the sum of its children.',
      highlightLines: { javascript: [14, 15, 16], python: [13, 14, 15], java: [17, 18, 19] },
      state: {
        nodes: [
          { id: 'n1', value: '?', x: 380, y: 30, children: ['n2', 'n3'] },
          { id: 'n2', value: '?', x: 200, y: 100, children: ['n4', 'n5'] },
          { id: 'n3', value: '?', x: 560, y: 100, children: ['n6', 'n7'] },
          { id: 'n4', value: '4', x: 120, y: 180, children: ['l0', 'l1'] },
          { id: 'n5', value: '5', x: 280, y: 180, children: ['l2'] },
          { id: 'n6', value: '16', x: 480, y: 180, children: ['l3', 'l4'] },
          { id: 'n7', value: '11', x: 640, y: 180, children: [] },
          { id: 'l0', value: '1', x: 80, y: 270, children: [] },
          { id: 'l1', value: '3', x: 160, y: 270, children: [] },
          { id: 'l2', value: '5', x: 280, y: 270, children: [] },
          { id: 'l3', value: '7', x: 440, y: 270, children: [] },
          { id: 'l4', value: '9', x: 520, y: 270, children: [] }
        ],
        highlights: { 'n4': '#F59E0B', 'n5': '#F59E0B', 'n6': '#F59E0B', 'n7': '#10B981' },
        labels: { 'n4': '[0,1]=4', 'n5': '[2,2]=5', 'n6': '[3,4]=16', 'n7': '[5,5]=11' },
        root: 'n1'
      }
    },
    {
      description: 'Continue building up. Node [0,2] = 4+5 = 9. Node [3,5] = 16+11 = 27. Root [0,5] = 9+27 = 36. Segment tree is fully built!',
      highlightLines: { javascript: [16], python: [15], java: [19] },
      state: {
        nodes: [
          { id: 'n1', value: '36', x: 380, y: 30, children: ['n2', 'n3'] },
          { id: 'n2', value: '9', x: 200, y: 100, children: ['n4', 'n5'] },
          { id: 'n3', value: '27', x: 560, y: 100, children: ['n6', 'n7'] },
          { id: 'n4', value: '4', x: 120, y: 180, children: ['l0', 'l1'] },
          { id: 'n5', value: '5', x: 280, y: 180, children: ['l2'] },
          { id: 'n6', value: '16', x: 480, y: 180, children: ['l3', 'l4'] },
          { id: 'n7', value: '11', x: 640, y: 180, children: [] },
          { id: 'l0', value: '1', x: 80, y: 270, children: [] },
          { id: 'l1', value: '3', x: 160, y: 270, children: [] },
          { id: 'l2', value: '5', x: 280, y: 270, children: [] },
          { id: 'l3', value: '7', x: 440, y: 270, children: [] },
          { id: 'l4', value: '9', x: 520, y: 270, children: [] }
        ],
        highlights: { 'n1': '#10B981', 'n2': '#F59E0B', 'n3': '#F59E0B' },
        labels: { 'n1': '[0,5]=36', 'n2': '[0,2]=9', 'n3': '[3,5]=27' },
        root: 'n1'
      }
    },
    {
      description: 'Query sum(1, 4): Start at root [0,5]. Range [0,5] partially overlaps [1,4], so recurse into both children.',
      highlightLines: { javascript: [21, 22, 26, 27], python: [18, 19, 24, 25], java: [24, 25, 30, 31] },
      state: {
        nodes: [
          { id: 'n1', value: '36', x: 380, y: 30, children: ['n2', 'n3'] },
          { id: 'n2', value: '9', x: 200, y: 100, children: ['n4', 'n5'] },
          { id: 'n3', value: '27', x: 560, y: 100, children: ['n6', 'n7'] },
          { id: 'n4', value: '4', x: 120, y: 180, children: ['l0', 'l1'] },
          { id: 'n5', value: '5', x: 280, y: 180, children: ['l2'] },
          { id: 'n6', value: '16', x: 480, y: 180, children: ['l3', 'l4'] },
          { id: 'n7', value: '11', x: 640, y: 180, children: [] },
          { id: 'l0', value: '1', x: 80, y: 270, children: [] },
          { id: 'l1', value: '3', x: 160, y: 270, children: [] },
          { id: 'l2', value: '5', x: 280, y: 270, children: [] },
          { id: 'l3', value: '7', x: 440, y: 270, children: [] },
          { id: 'l4', value: '9', x: 520, y: 270, children: [] }
        ],
        highlights: { 'n1': '#EF4444' },
        labels: { 'n1': 'query [1,4]', 'n2': 'recurse ↓', 'n3': 'recurse ↓' },
        root: 'n1'
      }
    },
    {
      description: 'Left subtree [0,2]: Partially overlaps [1,4]. Recurse further. Node [0,1] partially overlaps → check children. Node [0,0] returns 0 (no overlap). Node [1,1] returns 3 (total overlap). Node [2,2] returns 5 (total overlap). Left contributes 3+5 = 8.',
      highlightLines: { javascript: [22, 23, 24, 27, 28], python: [19, 20, 21, 22, 24, 25], java: [25, 26, 27, 30, 31] },
      state: {
        nodes: [
          { id: 'n1', value: '36', x: 380, y: 30, children: ['n2', 'n3'] },
          { id: 'n2', value: '9', x: 200, y: 100, children: ['n4', 'n5'] },
          { id: 'n3', value: '27', x: 560, y: 100, children: ['n6', 'n7'] },
          { id: 'n4', value: '4', x: 120, y: 180, children: ['l0', 'l1'] },
          { id: 'n5', value: '5', x: 280, y: 180, children: ['l2'] },
          { id: 'n6', value: '16', x: 480, y: 180, children: ['l3', 'l4'] },
          { id: 'n7', value: '11', x: 640, y: 180, children: [] },
          { id: 'l0', value: '1', x: 80, y: 270, children: [] },
          { id: 'l1', value: '3', x: 160, y: 270, children: [] },
          { id: 'l2', value: '5', x: 280, y: 270, children: [] },
          { id: 'l3', value: '7', x: 440, y: 270, children: [] },
          { id: 'l4', value: '9', x: 520, y: 270, children: [] }
        ],
        highlights: { 'n2': '#EF4444', 'n4': '#EF4444', 'l0': '#8B5CF6', 'l1': '#10B981', 'n5': '#10B981' },
        labels: { 'l0': 'skip (0)', 'l1': 'sum=3 ✓', 'n5': 'sum=5 ✓', 'n2': 'left=8' },
        root: 'n1'
      }
    },
    {
      description: 'Right subtree [3,5]: Partially overlaps [1,4]. Node [3,4] is fully within [1,4] → return 16 directly! Node [5,5] has no overlap → return 0. Right contributes 16+0 = 16.',
      highlightLines: { javascript: [23, 24, 27, 28, 29], python: [21, 22, 24, 25, 26], java: [26, 27, 30, 31, 32] },
      state: {
        nodes: [
          { id: 'n1', value: '36', x: 380, y: 30, children: ['n2', 'n3'] },
          { id: 'n2', value: '9', x: 200, y: 100, children: ['n4', 'n5'] },
          { id: 'n3', value: '27', x: 560, y: 100, children: ['n6', 'n7'] },
          { id: 'n4', value: '4', x: 120, y: 180, children: ['l0', 'l1'] },
          { id: 'n5', value: '5', x: 280, y: 180, children: ['l2'] },
          { id: 'n6', value: '16', x: 480, y: 180, children: ['l3', 'l4'] },
          { id: 'n7', value: '11', x: 640, y: 180, children: [] },
          { id: 'l0', value: '1', x: 80, y: 270, children: [] },
          { id: 'l1', value: '3', x: 160, y: 270, children: [] },
          { id: 'l2', value: '5', x: 280, y: 270, children: [] },
          { id: 'l3', value: '7', x: 440, y: 270, children: [] },
          { id: 'l4', value: '9', x: 520, y: 270, children: [] }
        ],
        highlights: { 'n3': '#EF4444', 'n6': '#10B981', 'n7': '#8B5CF6' },
        labels: { 'n6': 'sum=16 ✓✓', 'n7': 'skip (0)', 'n3': 'right=16' },
        root: 'n1'
      }
    },
    {
      description: 'Combine results: sum(1,4) = left(8) + right(16) = 24. This equals arr[1]+arr[2]+arr[3]+arr[4] = 3+5+7+9 = 24. Query completed in O(log n) time!',
      highlightLines: { javascript: [29], python: [26], java: [32] },
      state: {
        nodes: [
          { id: 'n1', value: '36', x: 380, y: 30, children: ['n2', 'n3'] },
          { id: 'n2', value: '9', x: 200, y: 100, children: ['n4', 'n5'] },
          { id: 'n3', value: '27', x: 560, y: 100, children: ['n6', 'n7'] },
          { id: 'n4', value: '4', x: 120, y: 180, children: ['l0', 'l1'] },
          { id: 'n5', value: '5', x: 280, y: 180, children: ['l2'] },
          { id: 'n6', value: '16', x: 480, y: 180, children: ['l3', 'l4'] },
          { id: 'n7', value: '11', x: 640, y: 180, children: [] },
          { id: 'l0', value: '1', x: 80, y: 270, children: [] },
          { id: 'l1', value: '3', x: 160, y: 270, children: [] },
          { id: 'l2', value: '5', x: 280, y: 270, children: [] },
          { id: 'l3', value: '7', x: 440, y: 270, children: [] },
          { id: 'l4', value: '9', x: 520, y: 270, children: [] }
        ],
        highlights: { 'n1': '#10B981', 'l1': '#10B981', 'n5': '#10B981', 'n6': '#10B981' },
        labels: { 'n1': 'ans=24 ✓', 'l1': '+3', 'n5': '+5', 'n6': '+16' },
        root: 'n1'
      }
    }
  ]
});

// ============================================================
// 3. Fenwick Tree (Binary Indexed Tree)
// ============================================================
window.algorithmRegistry.push({
  id: 'fenwick-tree',
  name: 'Fenwick Tree (Binary Indexed Tree)',
  category: 'Advanced Data Structures',
  description: 'A Fenwick Tree (BIT) is a data structure that efficiently supports prefix sum queries and point updates in O(log n) time. It uses clever bit manipulation (lowest set bit) to determine parent-child relationships, requiring only O(n) space — simpler and faster constant than a Segment Tree for prefix sum problems.',
  timeComplexity: 'O(log n) per query/update',
  spaceComplexity: 'O(n)',
  visualizationType: 'array',
  code: {
    javascript: `class FenwickTree {
  constructor(n) {
    this.n = n;
    this.tree = new Array(n + 1).fill(0); // 1-indexed BIT array
  }

  // Add 'delta' to index 'i' (1-indexed)
  update(i, delta) {
    while (i <= this.n) {        // Traverse up the tree
      this.tree[i] += delta;     // Add delta to current node
      i += i & (-i);             // Move to parent: add lowest set bit
    }
  }

  // Query prefix sum from index 1 to i
  query(i) {
    let sum = 0;
    while (i > 0) {              // Traverse down the tree
      sum += this.tree[i];       // Add current node's value
      i -= i & (-i);             // Move to predecessor: remove lowest set bit
    }
    return sum;
  }

  // Range sum query from l to r (1-indexed)
  rangeQuery(l, r) {
    return this.query(r) - this.query(l - 1); // Prefix difference
  }
}

// Build BIT from array [1, 2, 3, 4, 5]
const arr = [1, 2, 3, 4, 5];
const bit = new FenwickTree(5);
for (let i = 0; i < arr.length; i++) {
  bit.update(i + 1, arr[i]);    // Insert each element
}

console.log(bit.query(3));      // Prefix sum [1..3] = 1+2+3 = 6
console.log(bit.query(5));      // Prefix sum [1..5] = 1+2+3+4+5 = 15
console.log(bit.rangeQuery(2, 4)); // Range sum [2..4] = 2+3+4 = 9
bit.update(3, 2);               // Add 2 to index 3: arr[3] becomes 5
console.log(bit.query(5));      // New prefix sum [1..5] = 1+2+5+4+5 = 17`,
    python: `class FenwickTree:
    def __init__(self, n):
        self.n = n
        self.tree = [0] * (n + 1)  # 1-indexed BIT array

    def update(self, i, delta):
        """Add 'delta' to index 'i' (1-indexed)"""
        while i <= self.n:         # Traverse up the tree
            self.tree[i] += delta  # Add delta to current node
            i += i & (-i)          # Move to parent: add lowest set bit

    def query(self, i):
        """Query prefix sum from index 1 to i"""
        total = 0
        while i > 0:              # Traverse down the tree
            total += self.tree[i]  # Add current node's value
            i -= i & (-i)         # Move to predecessor: remove lowest set bit
        return total

    def range_query(self, l, r):
        """Range sum query from l to r (1-indexed)"""
        return self.query(r) - self.query(l - 1)  # Prefix difference

# Build BIT from array [1, 2, 3, 4, 5]
arr = [1, 2, 3, 4, 5]
bit = FenwickTree(5)
for i in range(len(arr)):
    bit.update(i + 1, arr[i])    # Insert each element

print(bit.query(3))             # Prefix sum [1..3] = 1+2+3 = 6
print(bit.query(5))             # Prefix sum [1..5] = 1+2+3+4+5 = 15
print(bit.range_query(2, 4))    # Range sum [2..4] = 2+3+4 = 9
bit.update(3, 2)                # Add 2 to index 3: arr[3] becomes 5
print(bit.query(5))             # New prefix sum [1..5] = 1+2+5+4+5 = 17`,
    java: `class FenwickTree {
    int[] tree;  // BIT array (1-indexed)
    int n;

    FenwickTree(int n) {
        this.n = n;
        tree = new int[n + 1];              // 1-indexed BIT array
    }

    // Add 'delta' to index 'i' (1-indexed)
    void update(int i, int delta) {
        while (i <= n) {                    // Traverse up the tree
            tree[i] += delta;               // Add delta to current node
            i += i & (-i);                  // Move to parent: add lowest set bit
        }
    }

    // Query prefix sum from index 1 to i
    int query(int i) {
        int sum = 0;
        while (i > 0) {                    // Traverse down the tree
            sum += tree[i];                 // Add current node's value
            i -= i & (-i);                  // Move to predecessor: remove lowest set bit
        }
        return sum;
    }

    // Range sum query from l to r (1-indexed)
    int rangeQuery(int l, int r) {
        return query(r) - query(l - 1);     // Prefix difference
    }

    public static void main(String[] args) {
        int[] arr = {1, 2, 3, 4, 5};
        FenwickTree bit = new FenwickTree(5);
        for (int i = 0; i < arr.length; i++) {
            bit.update(i + 1, arr[i]);      // Insert each element
        }
        System.out.println(bit.query(3));   // Prefix sum [1..3] = 6
        System.out.println(bit.query(5));   // Prefix sum [1..5] = 15
        System.out.println(bit.rangeQuery(2, 4)); // Range sum [2..4] = 9
        bit.update(3, 2);                   // Add 2 to index 3
        System.out.println(bit.query(5));   // New prefix sum [1..5] = 17
    }
}`
  },
  steps: [
    {
      description: 'Initialize BIT with array [1, 2, 3, 4, 5]. The BIT uses 1-indexed array. tree[0] is unused. We will insert elements one by one using update().',
      highlightLines: { javascript: [2, 3, 4], python: [3, 4], java: [5, 6, 7] },
      state: {
        array: [0, 0, 0, 0, 0, 0],
        highlights: {},
        pointers: {},
        labels: { 0: 'unused', 1: 'idx 1', 2: 'idx 2', 3: 'idx 3', 4: 'idx 4', 5: 'idx 5' }
      }
    },
    {
      description: 'Insert all elements via update(). update(1,1): tree[1]+=1, i=1+(1&-1)=2→tree[2]+=1, i=2+(2&-2)=4→tree[4]+=1. Each update cascades to parent nodes using i += i & (-i).',
      highlightLines: { javascript: [8, 9, 10, 11], python: [6, 7, 8, 9, 10], java: [11, 12, 13, 14] },
      state: {
        array: [0, 1, 3, 3, 10, 5],
        highlights: { 1: '#00E5FF', 2: '#00E5FF', 3: '#00E5FF', 4: '#00E5FF', 5: '#00E5FF' },
        pointers: {},
        labels: { 0: 'unused', 1: 'sum[1,1]=1', 2: 'sum[1,2]=3', 3: 'sum[3,3]=3', 4: 'sum[1,4]=10', 5: 'sum[5,5]=5' }
      }
    },
    {
      description: 'BIT is built! Key insight: tree[i] stores sum of elements in range determined by lowest set bit of i. tree[4] (binary 100) covers 4 elements, tree[2] (binary 10) covers 2 elements, tree[1] (binary 1) covers 1 element.',
      highlightLines: { javascript: [33, 34, 35], python: [26, 27, 28], java: [34, 35, 36, 37] },
      state: {
        array: [0, 1, 3, 3, 10, 5],
        highlights: { 1: '#8B5CF6', 2: '#F59E0B', 3: '#8B5CF6', 4: '#EF4444', 5: '#8B5CF6' },
        pointers: {},
        labels: { 0: '-', 1: 'covers 1', 2: 'covers 2', 3: 'covers 1', 4: 'covers 4', 5: 'covers 1' }
      }
    },
    {
      description: 'Query prefix sum query(3): Start i=3. sum+=tree[3]=3. i=3-(3&-3)=3-1=2. sum+=tree[2]=3. Total=6. i=2-(2&-2)=0. Stop. Prefix sum [1..3] = 1+2+3 = 6. ✓',
      highlightLines: { javascript: [16, 17, 18, 19, 20], python: [12, 13, 14, 15, 16, 17], java: [19, 20, 21, 22, 23, 24] },
      state: {
        array: [0, 1, 3, 3, 10, 5],
        highlights: { 3: '#00E5FF', 2: '#00E5FF' },
        pointers: { 'start': 3 },
        labels: { 2: '+3 → sum=6', 3: '+3 → sum=3', 4: 'skip', 5: 'skip' }
      }
    },
    {
      description: 'Query prefix sum query(5): Start i=5. sum+=tree[5]=5. i=5-(5&-5)=4. sum+=tree[4]=10. i=4-(4&-4)=0. Stop. Prefix sum [1..5] = 15. ✓ Only 2 hops needed!',
      highlightLines: { javascript: [16, 17, 18, 19, 20], python: [12, 13, 14, 15, 16, 17], java: [19, 20, 21, 22, 23, 24] },
      state: {
        array: [0, 1, 3, 3, 10, 5],
        highlights: { 5: '#00E5FF', 4: '#00E5FF' },
        pointers: { 'start': 5 },
        labels: { 4: '+10 → sum=15', 5: '+5 → sum=5' }
      }
    },
    {
      description: 'Range query rangeQuery(2, 4) = query(4) - query(1). query(4): tree[4]=10, done → 10. query(1): tree[1]=1, done → 1. Result = 10-1 = 9 = 2+3+4. ✓',
      highlightLines: { javascript: [25, 26, 27], python: [20, 21, 22], java: [28, 29, 30] },
      state: {
        array: [0, 1, 3, 3, 10, 5],
        highlights: { 4: '#10B981', 1: '#EF4444' },
        pointers: {},
        labels: { 1: 'q(1)=1', 4: 'q(4)=10', 0: 'ans=10-1=9' }
      }
    },
    {
      description: 'Point update: update(3, 2) — add 2 to index 3. i=3: tree[3]+=2 → 5. i=3+(3&-3)=4: tree[4]+=2 → 12. i=4+(4&-4)=8 > 5, stop. Update cascades upward.',
      highlightLines: { javascript: [8, 9, 10, 11], python: [6, 7, 8, 9, 10], java: [11, 12, 13, 14] },
      state: {
        array: [0, 1, 3, 5, 12, 5],
        highlights: { 3: '#F59E0B', 4: '#F59E0B' },
        pointers: { 'update': 3 },
        labels: { 3: '3+2=5', 4: '10+2=12' }
      }
    },
    {
      description: 'After update, verify: query(5) = tree[5]+tree[4] = 5+12 = 17. Original sum was 15, we added 2 → 17. ✓ Both update and query are O(log n).',
      highlightLines: { javascript: [40], python: [33], java: [42] },
      state: {
        array: [0, 1, 3, 5, 12, 5],
        highlights: { 1: '#10B981', 2: '#10B981', 3: '#10B981', 4: '#10B981', 5: '#10B981' },
        pointers: {},
        labels: { 0: '-', 1: 'arr:1', 2: 'arr:2', 3: 'arr:5(was 3)', 4: 'arr:4', 5: 'arr:5' }
      }
    }
  ]
});

// ============================================================
// 4. Suffix Array
// ============================================================
window.algorithmRegistry.push({
  id: 'suffix-array',
  name: 'Suffix Array',
  category: 'Advanced Data Structures',
  description: 'A Suffix Array is a sorted array of all suffixes of a given string, represented by their starting indices. It enables efficient substring search, longest common prefix (LCP) computation, and many string-processing tasks. Building naively takes O(n² log n), but O(n log n) or O(n) algorithms exist.',
  timeComplexity: 'O(n log² n) naive, O(n log n) optimal build',
  spaceComplexity: 'O(n)',
  visualizationType: 'array',
  code: {
    javascript: `function buildSuffixArray(s) {
  const n = s.length;
  // Create array of suffix indices
  let suffixes = Array.from({length: n}, (_, i) => i);

  // Sort suffix indices by comparing substrings
  suffixes.sort((a, b) => {
    // Compare suffix starting at 'a' vs suffix starting at 'b'
    for (let i = 0; i < n; i++) {
      if (a + i >= n) return -1;  // Shorter suffix comes first
      if (b + i >= n) return 1;
      if (s[a + i] < s[b + i]) return -1;  // Lexicographic compare
      if (s[a + i] > s[b + i]) return 1;
    }
    return 0;
  });

  return suffixes;  // Sorted starting indices
}

// Build LCP array from suffix array
function buildLCP(s, sa) {
  const n = s.length;
  const rank = new Array(n);
  const lcp = new Array(n).fill(0);

  // Compute rank from suffix array
  for (let i = 0; i < n; i++) {
    rank[sa[i]] = i;
  }

  let k = 0;
  for (let i = 0; i < n; i++) {
    if (rank[i] === 0) { k = 0; continue; }  // First in sorted order
    let j = sa[rank[i] - 1];  // Previous suffix in sorted order
    while (i + k < n && j + k < n && s[i + k] === s[j + k]) {
      k++;  // Count matching characters
    }
    lcp[rank[i]] = k;  // Store LCP value
    if (k > 0) k--;    // Kasai's optimization
  }
  return lcp;
}

// Example: suffix array for "banana"
const s = "banana";
const sa = buildSuffixArray(s);
console.log("Suffix Array:", sa);
// sa = [5, 3, 1, 0, 4, 2]
// Sorted suffixes: a, ana, anana, banana, na, nana

const lcp = buildLCP(s, sa);
console.log("LCP Array:", lcp);
// lcp = [0, 1, 3, 0, 0, 2]`,
    python: `def build_suffix_array(s):
    n = len(s)
    # Create list of (suffix, starting_index) pairs
    suffixes = [(s[i:], i) for i in range(n)]

    # Sort suffixes lexicographically
    suffixes.sort()

    # Extract sorted starting indices
    sa = [idx for _, idx in suffixes]
    return sa

def build_lcp(s, sa):
    """Build LCP array using Kasai's algorithm"""
    n = len(s)
    rank = [0] * n
    lcp = [0] * n

    # Compute rank from suffix array
    for i in range(n):
        rank[sa[i]] = i

    k = 0
    for i in range(n):
        if rank[i] == 0:          # First in sorted order
            k = 0
            continue
        j = sa[rank[i] - 1]      # Previous suffix in sorted order
        while i + k < n and j + k < n and s[i + k] == s[j + k]:
            k += 1               # Count matching characters
        lcp[rank[i]] = k         # Store LCP value
        if k > 0:
            k -= 1               # Kasai's optimization
    return lcp

# Example: suffix array for "banana"
s = "banana"
sa = build_suffix_array(s)
print("Suffix Array:", sa)
# sa = [5, 3, 1, 0, 4, 2]
# Sorted suffixes: a, ana, anana, banana, na, nana

lcp = build_lcp(s, sa)
print("LCP Array:", lcp)
# lcp = [0, 1, 3, 0, 0, 2]`,
    java: `import java.util.*;

class SuffixArray {
    // Build suffix array using naive sorting
    static int[] buildSuffixArray(String s) {
        int n = s.length();
        // Create array of suffix indices
        Integer[] suffixes = new Integer[n];
        for (int i = 0; i < n; i++) suffixes[i] = i;

        // Sort indices by comparing substrings
        Arrays.sort(suffixes, (a, b) ->
            s.substring(a).compareTo(s.substring(b))
        );

        // Convert to int array
        int[] sa = new int[n];
        for (int i = 0; i < n; i++) sa[i] = suffixes[i];
        return sa;
    }

    // Build LCP array using Kasai's algorithm
    static int[] buildLCP(String s, int[] sa) {
        int n = s.length();
        int[] rank = new int[n];
        int[] lcp = new int[n];

        // Compute rank from suffix array
        for (int i = 0; i < n; i++) {
            rank[sa[i]] = i;
        }

        int k = 0;
        for (int i = 0; i < n; i++) {
            if (rank[i] == 0) { k = 0; continue; }  // First in order
            int j = sa[rank[i] - 1];  // Previous suffix in sorted order
            while (i+k < n && j+k < n && s.charAt(i+k) == s.charAt(j+k)) {
                k++;                  // Count matching characters
            }
            lcp[rank[i]] = k;        // Store LCP value
            if (k > 0) k--;          // Kasai's optimization
        }
        return lcp;
    }

    public static void main(String[] args) {
        String s = "banana";
        int[] sa = buildSuffixArray(s);
        System.out.println("Suffix Array: " + Arrays.toString(sa));
        // sa = [5, 3, 1, 0, 4, 2]

        int[] lcp = buildLCP(s, sa);
        System.out.println("LCP Array: " + Arrays.toString(lcp));
        // lcp = [0, 1, 3, 0, 0, 2]
    }
}`
  },
  steps: [
    {
      description: 'Start with string "banana" (length 6). Generate all suffixes with their starting indices: 0→"banana", 1→"anana", 2→"nana", 3→"ana", 4→"na", 5→"a".',
      highlightLines: { javascript: [2, 3, 4], python: [2, 3, 4], java: [5, 6, 7, 8] },
      state: {
        array: ['banana', 'anana', 'nana', 'ana', 'na', 'a'],
        highlights: { 0: '#00E5FF', 1: '#00E5FF', 2: '#00E5FF', 3: '#00E5FF', 4: '#00E5FF', 5: '#00E5FF' },
        pointers: {},
        labels: { 0: 'idx 0', 1: 'idx 1', 2: 'idx 2', 3: 'idx 3', 4: 'idx 4', 5: 'idx 5' }
      }
    },
    {
      description: 'Sort all suffixes lexicographically. Compare character by character. "a" < "ana" < "anana" < "banana" < "na" < "nana". This is the core operation.',
      highlightLines: { javascript: [6, 7, 8, 9, 10, 11, 12, 13, 14, 15], python: [6, 7], java: [11, 12, 13] },
      state: {
        array: ['a', 'ana', 'anana', 'banana', 'na', 'nana'],
        highlights: { 0: '#F59E0B', 1: '#F59E0B', 2: '#F59E0B', 3: '#F59E0B', 4: '#F59E0B', 5: '#F59E0B' },
        pointers: {},
        labels: { 0: 'sorting...', 1: 'sorting...', 2: 'sorting...', 3: 'sorting...', 4: 'sorting...', 5: 'sorting...' }
      }
    },
    {
      description: 'Sorting complete! The suffix array stores the starting indices in sorted order: SA = [5, 3, 1, 0, 4, 2]. This means suffix at index 5 ("a") is smallest, then index 3 ("ana"), etc.',
      highlightLines: { javascript: [17], python: [9, 10], java: [16, 17] },
      state: {
        array: [5, 3, 1, 0, 4, 2],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981', 3: '#10B981', 4: '#10B981', 5: '#10B981' },
        pointers: {},
        labels: { 0: '"a"', 1: '"ana"', 2: '"anana"', 3: '"banana"', 4: '"na"', 5: '"nana"' }
      }
    },
    {
      description: 'Now build the LCP (Longest Common Prefix) array using Kasai\'s algorithm. First compute rank[] — the inverse of the suffix array. rank[sa[i]] = i.',
      highlightLines: { javascript: [23, 24, 25, 28, 29, 30], python: [14, 15, 16, 19, 20], java: [23, 24, 25, 28, 29, 30] },
      state: {
        array: [3, 2, 5, 1, 4, 0],
        highlights: { 0: '#8B5CF6', 1: '#8B5CF6', 2: '#8B5CF6', 3: '#8B5CF6', 4: '#8B5CF6', 5: '#8B5CF6' },
        pointers: {},
        labels: { 0: 'rank[0]=3', 1: 'rank[1]=2', 2: 'rank[2]=5', 3: 'rank[3]=1', 4: 'rank[4]=4', 5: 'rank[5]=0' }
      }
    },
    {
      description: 'LCP computation: For i=0 ("banana"), rank[0]=3. Previous in SA is sa[2]=1 ("anana"). Compare: "banana" vs "anana" → 0 common chars. LCP[3]=0.',
      highlightLines: { javascript: [33, 34, 35, 36, 37, 38], python: [24, 25, 26, 27, 28], java: [34, 35, 36, 37, 38] },
      state: {
        array: [5, 3, 1, 0, 4, 2],
        highlights: { 2: '#EF4444', 3: '#00E5FF' },
        pointers: { 'comparing': 3 },
        labels: { 0: '"a"', 1: '"ana"', 2: '"anana"', 3: '"banana"', 4: '"na"', 5: '"nana"' }
      }
    },
    {
      description: 'LCP for i=1 ("anana"): rank[1]=2. Previous is sa[1]=3 ("ana"). Compare: "anana" vs "ana" → "ana" matches first 3 chars. LCP[2]=3.',
      highlightLines: { javascript: [35, 36, 37], python: [26, 27, 28], java: [36, 37, 38] },
      state: {
        array: [5, 3, 1, 0, 4, 2],
        highlights: { 1: '#EF4444', 2: '#00E5FF' },
        pointers: { 'comparing': 2 },
        labels: { 0: 'LCP:0', 1: '"ana"', 2: '"anana" LCP:3', 3: 'LCP:0', 4: '"na"', 5: '"nana"' }
      }
    },
    {
      description: 'Continue for remaining suffixes. i=2 ("nana"): rank=5, compare with "na" → LCP=2. i=3 ("ana"): rank=1, compare with "a" → LCP=1. i=4 ("na"): rank=4, compare with "banana" → LCP=0.',
      highlightLines: { javascript: [33, 34, 35, 36, 37, 38, 39], python: [23, 24, 25, 26, 27, 28, 29, 30], java: [33, 34, 35, 36, 37, 38, 39, 40] },
      state: {
        array: [5, 3, 1, 0, 4, 2],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981', 3: '#10B981', 4: '#10B981', 5: '#10B981' },
        pointers: {},
        labels: { 0: 'LCP:0', 1: 'LCP:1', 2: 'LCP:3', 3: 'LCP:0', 4: 'LCP:0', 5: 'LCP:2' }
      }
    },
    {
      description: 'Final result — Suffix Array: [5,3,1,0,4,2], LCP Array: [0,1,3,0,0,2]. The LCP array tells us how many characters adjacent sorted suffixes share, enabling efficient pattern matching and string analysis.',
      highlightLines: { javascript: [45, 46, 47, 48, 49, 50], python: [33, 34, 38, 39], java: [45, 46, 49, 50] },
      state: {
        array: [5, 3, 1, 0, 4, 2],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981', 3: '#10B981', 4: '#10B981', 5: '#10B981' },
        pointers: {},
        labels: { 0: '"a" L:0', 1: '"ana" L:1', 2: '"anana" L:3', 3: '"banana" L:0', 4: '"na" L:0', 5: '"nana" L:2' }
      }
    }
  ]
});
