window.algorithmRegistry = window.algorithmRegistry || [];

// ─────────────────────────────────────────────
// 1. Topological Sort (Kahn's Algorithm / BFS)
// ─────────────────────────────────────────────
window.algorithmRegistry.push({
  id: 'topological-sort',
  name: 'Topological Sort',
  category: 'Graph',
  description: 'Topological sort produces a linear ordering of vertices in a directed acyclic graph (DAG) such that for every directed edge u→v, vertex u comes before v. It is commonly used for scheduling tasks with dependencies, like course prerequisites.',
  timeComplexity: 'O(V + E)',
  spaceComplexity: 'O(V)',
  visualizationType: 'graph',
  code: {
    javascript: `function topologicalSort(numCourses, prerequisites) {
  // Build adjacency list and in-degree array
  const graph = Array.from({length: numCourses}, () => []);
  const inDegree = new Array(numCourses).fill(0);

  for (const [course, prereq] of prerequisites) {
    graph[prereq].push(course);  // prereq -> course
    inDegree[course]++;          // increment in-degree
  }

  // Initialize queue with nodes having in-degree 0
  const queue = [];
  for (let i = 0; i < numCourses; i++) {
    if (inDegree[i] === 0) queue.push(i);
  }

  const order = [];  // result array

  while (queue.length > 0) {
    const node = queue.shift();   // dequeue front node
    order.push(node);             // add to topological order

    for (const neighbor of graph[node]) {
      inDegree[neighbor]--;       // decrement in-degree
      if (inDegree[neighbor] === 0) {
        queue.push(neighbor);     // enqueue if no more prereqs
      }
    }
  }

  // If all courses are in the order, it's valid
  return order.length === numCourses ? order : [];
}

// Example: 6 courses with prerequisites
const prereqs = [[1,0],[2,0],[3,1],[3,2],[4,3],[5,4]];
console.log(topologicalSort(6, prereqs));`,
    python: `from collections import deque

def topological_sort(num_courses, prerequisites):
    # Build adjacency list and in-degree array
    graph = [[] for _ in range(num_courses)]
    in_degree = [0] * num_courses

    for course, prereq in prerequisites:
        graph[prereq].append(course)  # prereq -> course
        in_degree[course] += 1        # increment in-degree

    # Initialize queue with nodes having in-degree 0
    queue = deque()
    for i in range(num_courses):
        if in_degree[i] == 0:
            queue.append(i)

    order = []  # result list

    while queue:
        node = queue.popleft()    # dequeue front node
        order.append(node)        # add to topological order

        for neighbor in graph[node]:
            in_degree[neighbor] -= 1      # decrement in-degree
            if in_degree[neighbor] == 0:
                queue.append(neighbor)    # enqueue if no more prereqs

    # If all courses are in the order, it's valid
    return order if len(order) == num_courses else []

# Example: 6 courses with prerequisites
prereqs = [[1,0],[2,0],[3,1],[3,2],[4,3],[5,4]]
print(topological_sort(6, prereqs))`,
    java: `import java.util.*;

public class TopologicalSort {
    public int[] topologicalSort(int numCourses, int[][] prerequisites) {
        // Build adjacency list and in-degree array
        List<List<Integer>> graph = new ArrayList<>();
        int[] inDegree = new int[numCourses];
        for (int i = 0; i < numCourses; i++) graph.add(new ArrayList<>());

        for (int[] pre : prerequisites) {
            graph.get(pre[1]).add(pre[0]);  // prereq -> course
            inDegree[pre[0]]++;             // increment in-degree
        }

        // Initialize queue with nodes having in-degree 0
        Queue<Integer> queue = new LinkedList<>();
        for (int i = 0; i < numCourses; i++) {
            if (inDegree[i] == 0) queue.offer(i);
        }

        int[] order = new int[numCourses];  // result array
        int idx = 0;

        while (!queue.isEmpty()) {
            int node = queue.poll();    // dequeue front node
            order[idx++] = node;        // add to topological order

            for (int neighbor : graph.get(node)) {
                inDegree[neighbor]--;           // decrement in-degree
                if (inDegree[neighbor] == 0) {
                    queue.offer(neighbor);      // enqueue if no more prereqs
                }
            }
        }

        // If all courses are in the order, it's valid
        return idx == numCourses ? order : new int[0];
    }
}`
  },
  steps: [
    {
      description: 'Build the graph: 6 courses (0-5). Edges represent prerequisites: 0→1, 0→2, 1→3, 2→3, 3→4, 4→5. Compute in-degrees for each node.',
      highlightLines: { javascript: [2, 3, 4, 5, 6, 7, 8], python: [4, 5, 6, 7, 8, 9], java: [5, 6, 7, 8, 9, 10, 11, 12] },
      state: {
        nodes: [
          { id: '0', label: 'C0 (in:0)' }, { id: '1', label: 'C1 (in:1)' },
          { id: '2', label: 'C2 (in:1)' }, { id: '3', label: 'C3 (in:2)' },
          { id: '4', label: 'C4 (in:1)' }, { id: '5', label: 'C5 (in:1)' }
        ],
        edges: [
          { from: '0', to: '1', directed: true }, { from: '0', to: '2', directed: true },
          { from: '1', to: '3', directed: true }, { from: '2', to: '3', directed: true },
          { from: '3', to: '4', directed: true }, { from: '4', to: '5', directed: true }
        ],
        highlights: {},
        edgeHighlights: {},
        visited: []
      }
    },
    {
      description: 'Find all nodes with in-degree 0. Course 0 has no prerequisites (in-degree = 0), so it is enqueued. Queue = [0].',
      highlightLines: { javascript: [11, 12, 13], python: [12, 13, 14, 15], java: [15, 16, 17, 18] },
      state: {
        nodes: [
          { id: '0', label: 'C0 (in:0)' }, { id: '1', label: 'C1 (in:1)' },
          { id: '2', label: 'C2 (in:1)' }, { id: '3', label: 'C3 (in:2)' },
          { id: '4', label: 'C4 (in:1)' }, { id: '5', label: 'C5 (in:1)' }
        ],
        edges: [
          { from: '0', to: '1', directed: true }, { from: '0', to: '2', directed: true },
          { from: '1', to: '3', directed: true }, { from: '2', to: '3', directed: true },
          { from: '3', to: '4', directed: true }, { from: '4', to: '5', directed: true }
        ],
        highlights: { '0': '#F59E0B' },
        edgeHighlights: {},
        visited: []
      }
    },
    {
      description: 'Dequeue node 0 and add to order. Decrement in-degree of neighbors 1 and 2. Both now have in-degree 0, so enqueue them. Queue = [1, 2]. Order = [0].',
      highlightLines: { javascript: [18, 19, 20, 21, 22, 23, 24, 25], python: [19, 20, 21, 22, 23, 24, 25], java: [24, 25, 26, 27, 28, 29, 30, 31] },
      state: {
        nodes: [
          { id: '0', label: 'C0 ✓' }, { id: '1', label: 'C1 (in:0)' },
          { id: '2', label: 'C2 (in:0)' }, { id: '3', label: 'C3 (in:2)' },
          { id: '4', label: 'C4 (in:1)' }, { id: '5', label: 'C5 (in:1)' }
        ],
        edges: [
          { from: '0', to: '1', directed: true }, { from: '0', to: '2', directed: true },
          { from: '1', to: '3', directed: true }, { from: '2', to: '3', directed: true },
          { from: '3', to: '4', directed: true }, { from: '4', to: '5', directed: true }
        ],
        highlights: { '0': '#10B981', '1': '#F59E0B', '2': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981' },
        visited: ['0']
      }
    },
    {
      description: 'Dequeue node 1 and add to order. Decrement in-degree of neighbor 3 (now in-degree 1). Node 3 still has a pending prereq. Queue = [2]. Order = [0, 1].',
      highlightLines: { javascript: [18, 19, 20, 21, 22], python: [19, 20, 21, 22, 23], java: [24, 25, 26, 27, 28] },
      state: {
        nodes: [
          { id: '0', label: 'C0 ✓' }, { id: '1', label: 'C1 ✓' },
          { id: '2', label: 'C2 (in:0)' }, { id: '3', label: 'C3 (in:1)' },
          { id: '4', label: 'C4 (in:1)' }, { id: '5', label: 'C5 (in:1)' }
        ],
        edges: [
          { from: '0', to: '1', directed: true }, { from: '0', to: '2', directed: true },
          { from: '1', to: '3', directed: true }, { from: '2', to: '3', directed: true },
          { from: '3', to: '4', directed: true }, { from: '4', to: '5', directed: true }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#F59E0B', '3': '#8B5CF6' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#10B981' },
        visited: ['0', '1']
      }
    },
    {
      description: 'Dequeue node 2 and add to order. Decrement in-degree of neighbor 3 (now in-degree 0). Node 3 is now enqueued. Queue = [3]. Order = [0, 1, 2].',
      highlightLines: { javascript: [18, 19, 20, 21, 22, 23, 24, 25], python: [19, 20, 21, 22, 23, 24, 25], java: [24, 25, 26, 27, 28, 29, 30, 31] },
      state: {
        nodes: [
          { id: '0', label: 'C0 ✓' }, { id: '1', label: 'C1 ✓' },
          { id: '2', label: 'C2 ✓' }, { id: '3', label: 'C3 (in:0)' },
          { id: '4', label: 'C4 (in:1)' }, { id: '5', label: 'C5 (in:1)' }
        ],
        edges: [
          { from: '0', to: '1', directed: true }, { from: '0', to: '2', directed: true },
          { from: '1', to: '3', directed: true }, { from: '2', to: '3', directed: true },
          { from: '3', to: '4', directed: true }, { from: '4', to: '5', directed: true }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#10B981', '3': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#10B981', '2-3': '#10B981' },
        visited: ['0', '1', '2']
      }
    },
    {
      description: 'Dequeue node 3, add to order. Decrement in-degree of neighbor 4 (now 0), enqueue it. Queue = [4]. Order = [0, 1, 2, 3].',
      highlightLines: { javascript: [18, 19, 20, 21, 22, 23, 24, 25], python: [19, 20, 21, 22, 23, 24, 25], java: [24, 25, 26, 27, 28, 29, 30, 31] },
      state: {
        nodes: [
          { id: '0', label: 'C0 ✓' }, { id: '1', label: 'C1 ✓' },
          { id: '2', label: 'C2 ✓' }, { id: '3', label: 'C3 ✓' },
          { id: '4', label: 'C4 (in:0)' }, { id: '5', label: 'C5 (in:1)' }
        ],
        edges: [
          { from: '0', to: '1', directed: true }, { from: '0', to: '2', directed: true },
          { from: '1', to: '3', directed: true }, { from: '2', to: '3', directed: true },
          { from: '3', to: '4', directed: true }, { from: '4', to: '5', directed: true }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#10B981', '3': '#10B981', '4': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#10B981', '2-3': '#10B981', '3-4': '#10B981' },
        visited: ['0', '1', '2', '3']
      }
    },
    {
      description: 'Dequeue node 4, add to order. Decrement in-degree of neighbor 5 (now 0), enqueue it. Queue = [5]. Order = [0, 1, 2, 3, 4].',
      highlightLines: { javascript: [18, 19, 20, 21, 22, 23, 24, 25], python: [19, 20, 21, 22, 23, 24, 25], java: [24, 25, 26, 27, 28, 29, 30, 31] },
      state: {
        nodes: [
          { id: '0', label: 'C0 ✓' }, { id: '1', label: 'C1 ✓' },
          { id: '2', label: 'C2 ✓' }, { id: '3', label: 'C3 ✓' },
          { id: '4', label: 'C4 ✓' }, { id: '5', label: 'C5 (in:0)' }
        ],
        edges: [
          { from: '0', to: '1', directed: true }, { from: '0', to: '2', directed: true },
          { from: '1', to: '3', directed: true }, { from: '2', to: '3', directed: true },
          { from: '3', to: '4', directed: true }, { from: '4', to: '5', directed: true }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#10B981', '3': '#10B981', '4': '#10B981', '5': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#10B981', '2-3': '#10B981', '3-4': '#10B981', '4-5': '#10B981' },
        visited: ['0', '1', '2', '3', '4']
      }
    },
    {
      description: 'Dequeue node 5, add to order. Queue is now empty. All 6 courses processed. Final topological order: [0, 1, 2, 3, 4, 5]. A valid course schedule exists!',
      highlightLines: { javascript: [29, 30], python: [28, 29], java: [35, 36] },
      state: {
        nodes: [
          { id: '0', label: 'C0 ✓' }, { id: '1', label: 'C1 ✓' },
          { id: '2', label: 'C2 ✓' }, { id: '3', label: 'C3 ✓' },
          { id: '4', label: 'C4 ✓' }, { id: '5', label: 'C5 ✓' }
        ],
        edges: [
          { from: '0', to: '1', directed: true }, { from: '0', to: '2', directed: true },
          { from: '1', to: '3', directed: true }, { from: '2', to: '3', directed: true },
          { from: '3', to: '4', directed: true }, { from: '4', to: '5', directed: true }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#10B981', '3': '#10B981', '4': '#10B981', '5': '#10B981' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#10B981', '2-3': '#10B981', '3-4': '#10B981', '4-5': '#10B981' },
        visited: ['0', '1', '2', '3', '4', '5']
      }
    }
  ]
});

// ─────────────────────────────────────────────
// 2. Backtracking – N-Queens (4×4)
// ─────────────────────────────────────────────
window.algorithmRegistry.push({
  id: 'backtracking',
  name: 'Backtracking (N-Queens)',
  category: 'Recursion / Backtracking',
  description: 'Backtracking is an algorithmic technique that incrementally builds candidates for solutions and abandons a candidate ("backtracks") as soon as it determines the candidate cannot lead to a valid solution. The N-Queens problem places N queens on an N×N board so no two queens attack each other.',
  timeComplexity: 'O(N!)',
  spaceComplexity: 'O(N²)',
  visualizationType: 'matrix',
  code: {
    javascript: `function solveNQueens(n) {
  const board = Array.from({length: n}, () => Array(n).fill('.'));
  const results = [];

  function isSafe(row, col) {
    // Check column above
    for (let i = 0; i < row; i++) {
      if (board[i][col] === 'Q') return false;
    }
    // Check upper-left diagonal
    for (let i = row - 1, j = col - 1; i >= 0 && j >= 0; i--, j--) {
      if (board[i][j] === 'Q') return false;
    }
    // Check upper-right diagonal
    for (let i = row - 1, j = col + 1; i >= 0 && j < n; i--, j++) {
      if (board[i][j] === 'Q') return false;
    }
    return true;
  }

  function backtrack(row) {
    if (row === n) {                         // all queens placed
      results.push(board.map(r => r.join('')));
      return;
    }
    for (let col = 0; col < n; col++) {      // try each column
      if (isSafe(row, col)) {                // check if safe
        board[row][col] = 'Q';               // place queen
        backtrack(row + 1);                  // recurse to next row
        board[row][col] = '.';               // backtrack (remove queen)
      }
    }
  }

  backtrack(0);
  return results;
}

console.log(solveNQueens(4));`,
    python: `def solve_n_queens(n):
    board = [['.' for _ in range(n)] for _ in range(n)]
    results = []

    def is_safe(row, col):
        # Check column above
        for i in range(row):
            if board[i][col] == 'Q':
                return False
        # Check upper-left diagonal
        i, j = row - 1, col - 1
        while i >= 0 and j >= 0:
            if board[i][j] == 'Q':
                return False
            i -= 1; j -= 1
        # Check upper-right diagonal
        i, j = row - 1, col + 1
        while i >= 0 and j < n:
            if board[i][j] == 'Q':
                return False
            i -= 1; j += 1
        return True

    def backtrack(row):
        if row == n:                           # all queens placed
            results.append([''.join(r) for r in board])
            return
        for col in range(n):                   # try each column
            if is_safe(row, col):              # check if safe
                board[row][col] = 'Q'          # place queen
                backtrack(row + 1)             # recurse to next row
                board[row][col] = '.'          # backtrack (remove queen)

    backtrack(0)
    return results

print(solve_n_queens(4))`,
    java: `import java.util.*;

public class NQueens {
    List<List<String>> results = new ArrayList<>();

    public List<List<String>> solveNQueens(int n) {
        char[][] board = new char[n][n];
        for (char[] row : board) Arrays.fill(row, '.');
        backtrack(board, 0, n);
        return results;
    }

    private boolean isSafe(char[][] board, int row, int col, int n) {
        // Check column above
        for (int i = 0; i < row; i++)
            if (board[i][col] == 'Q') return false;
        // Check upper-left diagonal
        for (int i = row-1, j = col-1; i >= 0 && j >= 0; i--, j--)
            if (board[i][j] == 'Q') return false;
        // Check upper-right diagonal
        for (int i = row-1, j = col+1; i >= 0 && j < n; i--, j++)
            if (board[i][j] == 'Q') return false;
        return true;
    }

    private void backtrack(char[][] board, int row, int n) {
        if (row == n) {                              // all queens placed
            List<String> solution = new ArrayList<>();
            for (char[] r : board) solution.add(new String(r));
            results.add(solution);
            return;
        }
        for (int col = 0; col < n; col++) {          // try each column
            if (isSafe(board, row, col, n)) {        // check if safe
                board[row][col] = 'Q';               // place queen
                backtrack(board, row + 1, n);         // recurse next row
                board[row][col] = '.';               // backtrack
            }
        }
    }
}`
  },
  steps: [
    {
      description: 'Start with an empty 4×4 board. We will place queens row by row using backtracking. Begin with row 0.',
      highlightLines: { javascript: [1, 2, 3, 33], python: [1, 2, 3, 33], java: [6, 7, 8, 9] },
      state: { grid: [['.','.','.','.'],['.','.','.','.'],['.','.','.','.'],['.','.','.','.']], highlights: {}, current: { row: 0, col: 0 } }
    },
    {
      description: 'Row 0: Try col 0. No conflicts possible (board is empty). Place queen Q at (0,0).',
      highlightLines: { javascript: [25, 26, 27], python: [27, 28, 29], java: [33, 34, 35] },
      state: { grid: [['Q','.','.','.'],['.','.','.','.'],['.','.','.','.'],['.','.','.','.']], highlights: { '0_0': '#10B981' }, current: { row: 0, col: 0 } }
    },
    {
      description: 'Row 1: Try col 0 – blocked by column. Try col 1 – blocked by diagonal from (0,0). Try col 2 – safe! Place queen at (1,2).',
      highlightLines: { javascript: [25, 26, 27], python: [27, 28, 29], java: [33, 34, 35] },
      state: { grid: [['Q','.','.','.'],['.','.','Q','.'],['.','.','.','.'],['.','.','.','.']], highlights: { '0_0': '#10B981', '1_0': '#EF4444', '1_1': '#EF4444', '1_2': '#10B981' }, current: { row: 1, col: 2 } }
    },
    {
      description: 'Row 2: All columns conflict with existing queens at (0,0) and (1,2). No safe position found. Backtrack – remove queen from (1,2).',
      highlightLines: { javascript: [29], python: [31], java: [37] },
      state: { grid: [['Q','.','.','.'],['.','.','.','.'],['.','.','.','.'],['.','.','.','.']], highlights: { '0_0': '#10B981', '2_0': '#EF4444', '2_1': '#EF4444', '2_2': '#EF4444', '2_3': '#EF4444' }, current: { row: 2, col: 0 } }
    },
    {
      description: 'Row 1: Continue trying. Col 3 – safe! Place queen at (1,3).',
      highlightLines: { javascript: [25, 26, 27], python: [27, 28, 29], java: [33, 34, 35] },
      state: { grid: [['Q','.','.','.'],['.','.','.','Q'],['.','.','.','.'],['.','.','.','.']], highlights: { '0_0': '#10B981', '1_3': '#10B981' }, current: { row: 1, col: 3 } }
    },
    {
      description: 'Row 2: Col 0 – diagonal conflict. Col 1 – safe! Place queen at (2,1).',
      highlightLines: { javascript: [25, 26, 27], python: [27, 28, 29], java: [33, 34, 35] },
      state: { grid: [['Q','.','.','.'],['.','.','.','Q'],['.','Q','.','.'],['.','.','.','.']], highlights: { '0_0': '#10B981', '1_3': '#10B981', '2_1': '#10B981' }, current: { row: 2, col: 1 } }
    },
    {
      description: 'Row 3: Col 0 – column conflict with (0,0). Col 1 – column conflict with (2,1). Col 2 – diagonal conflict with (2,1). Col 3 – column conflict with (1,3). Backtrack from row 3 and row 2.',
      highlightLines: { javascript: [29], python: [31], java: [37] },
      state: { grid: [['Q','.','.','.'],['.','.','.','Q'],['.','.','.','.'],['.','.','.','.']], highlights: { '0_0': '#10B981', '1_3': '#10B981', '3_0': '#EF4444', '3_1': '#EF4444', '3_2': '#EF4444', '3_3': '#EF4444' }, current: { row: 3, col: 0 } }
    },
    {
      description: 'After more backtracking, the algorithm finds the first valid solution: queens at (0,1), (1,3), (2,0), (3,2). No two queens share a row, column, or diagonal.',
      highlightLines: { javascript: [21, 22, 23], python: [23, 24, 25], java: [27, 28, 29, 30] },
      state: { grid: [['.','Q','.','.'],['.','.','.','Q'],['Q','.','.','.'],['.','.','Q','.']], highlights: { '0_1': '#10B981', '1_3': '#10B981', '2_0': '#10B981', '3_2': '#10B981' }, current: { row: 3, col: 2 } }
    },
    {
      description: 'Continue backtracking to find the second solution: queens at (0,2), (1,0), (2,3), (3,1). The algorithm explores all possibilities and finds 2 total solutions for 4-Queens.',
      highlightLines: { javascript: [21, 22, 23], python: [23, 24, 25], java: [27, 28, 29, 30] },
      state: { grid: [['.','.','Q','.'],['Q','.','.','.'],['.','.','.','Q'],['.','Q','.','.']], highlights: { '0_2': '#10B981', '1_0': '#10B981', '2_3': '#10B981', '3_1': '#10B981' }, current: { row: 3, col: 1 } }
    }
  ]
});

// ─────────────────────────────────────────────
// 3. Binary Search
// ─────────────────────────────────────────────
window.algorithmRegistry.push({
  id: 'binary-search',
  name: 'Binary Search',
  category: 'Array / String',
  description: 'Binary search efficiently finds a target value in a sorted array by repeatedly dividing the search interval in half. It compares the target to the middle element and eliminates half of the remaining elements each iteration.',
  timeComplexity: 'O(log n)',
  spaceComplexity: 'O(1)',
  visualizationType: 'array',
  code: {
    javascript: `function binarySearch(nums, target) {
  let left = 0;                       // left boundary
  let right = nums.length - 1;        // right boundary

  while (left <= right) {             // while search space exists
    const mid = Math.floor((left + right) / 2);  // find middle
    
    if (nums[mid] === target) {       // target found!
      return mid;
    } else if (nums[mid] < target) {  // target is in right half
      left = mid + 1;                 // move left boundary right
    } else {                          // target is in left half
      right = mid - 1;               // move right boundary left
    }
  }

  return -1;                          // target not found
}

// Example: search for 7 in sorted array
const nums = [1, 3, 5, 7, 9, 11, 13, 15];
console.log(binarySearch(nums, 7));  // Output: 3`,
    python: `def binary_search(nums, target):
    left = 0                          # left boundary
    right = len(nums) - 1             # right boundary

    while left <= right:              # while search space exists
        mid = (left + right) // 2     # find middle

        if nums[mid] == target:       # target found!
            return mid
        elif nums[mid] < target:      # target is in right half
            left = mid + 1            # move left boundary right
        else:                         # target is in left half
            right = mid - 1           # move right boundary left

    return -1                         # target not found

# Example: search for 7 in sorted array
nums = [1, 3, 5, 7, 9, 11, 13, 15]
print(binary_search(nums, 7))  # Output: 3`,
    java: `public class BinarySearch {
    public int binarySearch(int[] nums, int target) {
        int left = 0;                       // left boundary
        int right = nums.length - 1;        // right boundary

        while (left <= right) {             // while search space exists
            int mid = left + (right - left) / 2;  // find middle (avoids overflow)

            if (nums[mid] == target) {      // target found!
                return mid;
            } else if (nums[mid] < target) { // target is in right half
                left = mid + 1;             // move left boundary right
            } else {                        // target is in left half
                right = mid - 1;            // move right boundary left
            }
        }

        return -1;                          // target not found
    }
}`
  },
  steps: [
    {
      description: 'Start binary search for target = 7 in sorted array [1, 3, 5, 7, 9, 11, 13, 15]. Initialize left = 0 and right = 7.',
      highlightLines: { javascript: [1, 2, 3], python: [1, 2, 3], java: [2, 3, 4] },
      state: {
        array: [1, 3, 5, 7, 9, 11, 13, 15],
        highlights: {},
        pointers: { left: 0, right: 7 },
        labels: { 0: 'L', 7: 'R' }
      }
    },
    {
      description: 'Calculate mid = floor((0 + 7) / 2) = 3. Check nums[3] = 7.',
      highlightLines: { javascript: [5, 6], python: [5, 6], java: [6, 7] },
      state: {
        array: [1, 3, 5, 7, 9, 11, 13, 15],
        highlights: { 3: '#00E5FF' },
        pointers: { left: 0, right: 7, mid: 3 },
        labels: { 0: 'L', 3: 'mid', 7: 'R' }
      }
    },
    {
      description: 'nums[3] = 7 equals target = 7. Target found at index 3! Return 3.',
      highlightLines: { javascript: [8, 9], python: [8, 9], java: [9, 10] },
      state: {
        array: [1, 3, 5, 7, 9, 11, 13, 15],
        highlights: { 3: '#10B981' },
        pointers: { left: 0, right: 7, mid: 3 },
        labels: { 3: 'FOUND!' }
      }
    },
    {
      description: 'Now let\'s also trace searching for target = 13. Start with left = 0, right = 7. mid = 3, nums[3] = 7 < 13, so search right half: left = 4.',
      highlightLines: { javascript: [10, 11], python: [10, 11], java: [11, 12] },
      state: {
        array: [1, 3, 5, 7, 9, 11, 13, 15],
        highlights: { 3: '#EF4444', 0: '#8B5CF6', 1: '#8B5CF6', 2: '#8B5CF6' },
        pointers: { left: 4, right: 7, mid: 3 },
        labels: { 3: 'mid=7<13', 4: 'L', 7: 'R' }
      }
    },
    {
      description: 'Calculate mid = floor((4 + 7) / 2) = 5. nums[5] = 11 < 13. Target is in right half. Move left = 6.',
      highlightLines: { javascript: [5, 6, 10, 11], python: [5, 6, 10, 11], java: [6, 7, 11, 12] },
      state: {
        array: [1, 3, 5, 7, 9, 11, 13, 15],
        highlights: { 5: '#EF4444', 0: '#8B5CF6', 1: '#8B5CF6', 2: '#8B5CF6', 3: '#8B5CF6', 4: '#8B5CF6' },
        pointers: { left: 6, right: 7, mid: 5 },
        labels: { 5: 'mid=11<13', 6: 'L', 7: 'R' }
      }
    },
    {
      description: 'Calculate mid = floor((6 + 7) / 2) = 6. nums[6] = 13 equals target! Target found at index 6. Return 6.',
      highlightLines: { javascript: [5, 6, 8, 9], python: [5, 6, 8, 9], java: [6, 7, 9, 10] },
      state: {
        array: [1, 3, 5, 7, 9, 11, 13, 15],
        highlights: { 6: '#10B981', 0: '#8B5CF6', 1: '#8B5CF6', 2: '#8B5CF6', 3: '#8B5CF6', 4: '#8B5CF6', 5: '#8B5CF6' },
        pointers: { left: 6, right: 7, mid: 6 },
        labels: { 6: 'FOUND!' }
      }
    }
  ]
});

// ─────────────────────────────────────────────
// 4. Divide and Conquer – Merge Sort
// ─────────────────────────────────────────────
window.algorithmRegistry.push({
  id: 'divide-and-conquer',
  name: 'Divide and Conquer (Merge Sort)',
  category: 'Sorting',
  description: 'Divide and Conquer breaks a problem into smaller subproblems, solves each recursively, and combines results. Merge Sort divides an array in half, recursively sorts each half, then merges the two sorted halves into one sorted array.',
  timeComplexity: 'O(n log n)',
  spaceComplexity: 'O(n)',
  visualizationType: 'array',
  code: {
    javascript: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;       // base case

  const mid = Math.floor(arr.length / 2); // find middle
  const left = mergeSort(arr.slice(0, mid));  // sort left half
  const right = mergeSort(arr.slice(mid));    // sort right half

  return merge(left, right);             // merge sorted halves
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;                     // pointers for left and right

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {           // left element is smaller
      result.push(left[i]);
      i++;
    } else {                             // right element is smaller
      result.push(right[j]);
      j++;
    }
  }

  // Append remaining elements
  while (i < left.length) result.push(left[i++]);
  while (j < right.length) result.push(right[j++]);

  return result;
}

const arr = [38, 27, 43, 3, 9, 82, 10];
console.log(mergeSort(arr));`,
    python: `def merge_sort(arr):
    if len(arr) <= 1:                    # base case
        return arr

    mid = len(arr) // 2                  # find middle
    left = merge_sort(arr[:mid])         # sort left half
    right = merge_sort(arr[mid:])        # sort right half

    return merge(left, right)            # merge sorted halves

def merge(left, right):
    result = []
    i, j = 0, 0                          # pointers for left and right

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:          # left element is smaller
            result.append(left[i])
            i += 1
        else:                            # right element is smaller
            result.append(right[j])
            j += 1

    # Append remaining elements
    result.extend(left[i:])
    result.extend(right[j:])

    return result

arr = [38, 27, 43, 3, 9, 82, 10]
print(merge_sort(arr))`,
    java: `import java.util.Arrays;

public class MergeSort {
    public int[] mergeSort(int[] arr) {
        if (arr.length <= 1) return arr;         // base case

        int mid = arr.length / 2;                // find middle
        int[] left = mergeSort(Arrays.copyOfRange(arr, 0, mid));   // sort left
        int[] right = mergeSort(Arrays.copyOfRange(arr, mid, arr.length)); // sort right

        return merge(left, right);               // merge sorted halves
    }

    private int[] merge(int[] left, int[] right) {
        int[] result = new int[left.length + right.length];
        int i = 0, j = 0, k = 0;                // pointers

        while (i < left.length && j < right.length) {
            if (left[i] <= right[j]) {           // left element is smaller
                result[k++] = left[i++];
            } else {                             // right element is smaller
                result[k++] = right[j++];
            }
        }

        // Append remaining elements
        while (i < left.length) result[k++] = left[i++];
        while (j < right.length) result[k++] = right[j++];

        return result;
    }
}`
  },
  steps: [
    {
      description: 'Start with array [38, 27, 43, 3, 9, 82, 10]. Divide: split at mid index 3 into left = [38, 27, 43] and right = [3, 9, 82, 10].',
      highlightLines: { javascript: [1, 2, 3, 4, 5, 6], python: [1, 2, 3, 4, 5, 6, 7], java: [4, 5, 6, 7, 8, 9] },
      state: {
        array: [38, 27, 43, 3, 9, 82, 10],
        highlights: { 0: '#00E5FF', 1: '#00E5FF', 2: '#00E5FF', 3: '#F59E0B', 4: '#F59E0B', 5: '#F59E0B', 6: '#F59E0B' },
        pointers: { mid: 3 },
        labels: { 0: 'L', 2: 'L-end', 3: 'R', 6: 'R-end' }
      }
    },
    {
      description: 'Recursively divide left [38, 27, 43] → [38] and [27, 43]. Then [27, 43] → [27] and [43]. Single elements are base cases.',
      highlightLines: { javascript: [2, 4, 5], python: [2, 5, 6], java: [5, 7, 8] },
      state: {
        array: [38, 27, 43, 3, 9, 82, 10],
        highlights: { 0: '#8B5CF6', 1: '#00E5FF', 2: '#F59E0B' },
        pointers: {},
        labels: { 0: '[38]', 1: '[27]', 2: '[43]' }
      }
    },
    {
      description: 'Merge [27] and [43]: compare 27 ≤ 43, take 27, then take 43. Result = [27, 43]. Then merge [38] with [27, 43]: 27 < 38, take 27; 38 ≤ 43, take 38; take 43. Left half sorted = [27, 38, 43].',
      highlightLines: { javascript: [14, 15, 16, 17, 18, 19, 20, 21], python: [14, 15, 16, 17, 18, 19, 20, 21], java: [17, 18, 19, 20, 21, 22] },
      state: {
        array: [27, 38, 43, 3, 9, 82, 10],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981' },
        pointers: {},
        labels: { 0: 'sorted', 1: 'left', 2: 'half' }
      }
    },
    {
      description: 'Recursively divide right [3, 9, 82, 10] → [3, 9] and [82, 10]. Then [3, 9] → [3] and [9]. Single elements are base cases.',
      highlightLines: { javascript: [2, 4, 5], python: [2, 5, 6], java: [5, 7, 8] },
      state: {
        array: [27, 38, 43, 3, 9, 82, 10],
        highlights: { 3: '#8B5CF6', 4: '#00E5FF', 5: '#F59E0B', 6: '#EF4444' },
        pointers: {},
        labels: { 3: '[3]', 4: '[9]', 5: '[82]', 6: '[10]' }
      }
    },
    {
      description: 'Merge [3] and [9] → [3, 9]. Merge [82] and [10]: 10 < 82, take 10; take 82 → [10, 82].',
      highlightLines: { javascript: [14, 15, 16, 17, 18, 19, 20, 21], python: [14, 15, 16, 17, 18, 19, 20, 21], java: [17, 18, 19, 20, 21, 22] },
      state: {
        array: [27, 38, 43, 3, 9, 10, 82],
        highlights: { 3: '#00E5FF', 4: '#00E5FF', 5: '#F59E0B', 6: '#F59E0B' },
        pointers: {},
        labels: { 3: '[3,', 4: '9]', 5: '[10,', 6: '82]' }
      }
    },
    {
      description: 'Merge [3, 9] and [10, 82]: compare and merge into [3, 9, 10, 82]. Right half is now sorted.',
      highlightLines: { javascript: [14, 15, 16, 17, 18, 19, 20, 21, 24, 25], python: [14, 15, 16, 17, 18, 19, 20, 21, 23, 24], java: [17, 18, 19, 20, 21, 22, 25, 26] },
      state: {
        array: [27, 38, 43, 3, 9, 10, 82],
        highlights: { 3: '#10B981', 4: '#10B981', 5: '#10B981', 6: '#10B981' },
        pointers: {},
        labels: { 3: 'sorted', 5: 'right', 6: 'half' }
      }
    },
    {
      description: 'Final merge: [27, 38, 43] and [3, 9, 10, 82]. Compare element by element: 3 < 27, take 3; 9 < 27, take 9; 10 < 27, take 10; 27 < 82, take 27; 38 < 82, take 38; 43 < 82, take 43; take 82.',
      highlightLines: { javascript: [8, 14, 15, 16, 17, 18, 19, 20, 21], python: [8, 14, 15, 16, 17, 18, 19, 20, 21], java: [10, 17, 18, 19, 20, 21, 22] },
      state: {
        array: [3, 9, 10, 27, 38, 43, 82],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981', 3: '#10B981', 4: '#10B981', 5: '#10B981', 6: '#10B981' },
        pointers: {},
        labels: { 0: '3', 1: '9', 2: '10', 3: '27', 4: '38', 5: '43', 6: '82' }
      }
    },
    {
      description: 'Merge sort complete! Final sorted array: [3, 9, 10, 27, 38, 43, 82]. The algorithm divided the array into single elements (O(log n) levels) and merged them back (O(n) per level), giving O(n log n) total time.',
      highlightLines: { javascript: [8, 27], python: [8, 26], java: [10, 27] },
      state: {
        array: [3, 9, 10, 27, 38, 43, 82],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981', 3: '#10B981', 4: '#10B981', 5: '#10B981', 6: '#10B981' },
        pointers: {},
        labels: {}
      }
    }
  ]
});

// ─────────────────────────────────────────────
// 5. Bit Manipulation – Find Single Number (XOR)
// ─────────────────────────────────────────────
window.algorithmRegistry.push({
  id: 'bit-manipulation',
  name: 'Bit Manipulation',
  category: 'Bit Manipulation',
  description: 'Bit manipulation uses bitwise operators (AND, OR, XOR, NOT, shifts) to solve problems efficiently at the binary level. A classic application: finding the single number in an array where every other number appears twice, using XOR — since x ^ x = 0 and x ^ 0 = x.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(1)',
  visualizationType: 'bits',
  code: {
    javascript: `function singleNumber(nums) {
  let result = 0;                    // XOR identity: 0 ^ x = x

  for (const num of nums) {
    result ^= num;                   // XOR each number
    // Duplicates cancel: a ^ a = 0
    // Single number remains: 0 ^ a = a
  }

  return result;                     // the unique number
}

// Example: every number appears twice except one
const nums = [4, 1, 2, 1, 2];
console.log(singleNumber(nums));  // Output: 4

// How XOR works step by step:
// 0 ^ 4 = 4   (0000 ^ 0100 = 0100)
// 4 ^ 1 = 5   (0100 ^ 0001 = 0101)
// 5 ^ 2 = 7   (0101 ^ 0010 = 0111)
// 7 ^ 1 = 6   (0111 ^ 0001 = 0110)
// 6 ^ 2 = 4   (0110 ^ 0010 = 0100)`,
    python: `def single_number(nums):
    result = 0                       # XOR identity: 0 ^ x = x

    for num in nums:
        result ^= num                # XOR each number
        # Duplicates cancel: a ^ a = 0
        # Single number remains: 0 ^ a = a

    return result                    # the unique number

# Example: every number appears twice except one
nums = [4, 1, 2, 1, 2]
print(single_number(nums))  # Output: 4

# How XOR works step by step:
# 0 ^ 4 = 4   (0000 ^ 0100 = 0100)
# 4 ^ 1 = 5   (0100 ^ 0001 = 0101)
# 5 ^ 2 = 7   (0101 ^ 0010 = 0111)
# 7 ^ 1 = 6   (0111 ^ 0001 = 0110)
# 6 ^ 2 = 4   (0110 ^ 0010 = 0100)`,
    java: `public class SingleNumber {
    public int singleNumber(int[] nums) {
        int result = 0;                  // XOR identity: 0 ^ x = x

        for (int num : nums) {
            result ^= num;               // XOR each number
            // Duplicates cancel: a ^ a = 0
            // Single number remains: 0 ^ a = a
        }

        return result;                   // the unique number
    }

    // Example usage:
    // int[] nums = {4, 1, 2, 1, 2};
    // singleNumber(nums) returns 4
}`
  },
  steps: [
    {
      description: 'Array = [4, 1, 2, 1, 2]. Every number appears twice except 4. Initialize result = 0 (binary: 0000). We will XOR each element with result.',
      highlightLines: { javascript: [1, 2], python: [1, 2], java: [2, 3] },
      state: {
        bits: [0, 0, 0, 0],
        highlights: {},
        labels: { 0: '8', 1: '4', 2: '2', 3: '1' },
        operation: 'result = 0 (binary: 0000)',
        result: [0, 0, 0, 0]
      }
    },
    {
      description: 'XOR with nums[0] = 4 (binary: 0100). result = 0 ^ 4 = 4. Bits: 0000 ^ 0100 = 0100.',
      highlightLines: { javascript: [4, 5], python: [4, 5], java: [5, 6] },
      state: {
        bits: [0, 1, 0, 0],
        highlights: { 1: '#00E5FF' },
        labels: { 0: '8', 1: '4', 2: '2', 3: '1' },
        operation: '0000 XOR 0100 = 0100 (0 ^ 4 = 4)',
        result: [0, 1, 0, 0]
      }
    },
    {
      description: 'XOR with nums[1] = 1 (binary: 0001). result = 4 ^ 1 = 5. Bits: 0100 ^ 0001 = 0101.',
      highlightLines: { javascript: [4, 5], python: [4, 5], java: [5, 6] },
      state: {
        bits: [0, 1, 0, 1],
        highlights: { 1: '#00E5FF', 3: '#00E5FF' },
        labels: { 0: '8', 1: '4', 2: '2', 3: '1' },
        operation: '0100 XOR 0001 = 0101 (4 ^ 1 = 5)',
        result: [0, 1, 0, 1]
      }
    },
    {
      description: 'XOR with nums[2] = 2 (binary: 0010). result = 5 ^ 2 = 7. Bits: 0101 ^ 0010 = 0111.',
      highlightLines: { javascript: [4, 5], python: [4, 5], java: [5, 6] },
      state: {
        bits: [0, 1, 1, 1],
        highlights: { 1: '#00E5FF', 2: '#00E5FF', 3: '#00E5FF' },
        labels: { 0: '8', 1: '4', 2: '2', 3: '1' },
        operation: '0101 XOR 0010 = 0111 (5 ^ 2 = 7)',
        result: [0, 1, 1, 1]
      }
    },
    {
      description: 'XOR with nums[3] = 1 (binary: 0001). result = 7 ^ 1 = 6. The 1s cancel out! Bits: 0111 ^ 0001 = 0110.',
      highlightLines: { javascript: [4, 5, 6], python: [4, 5, 6], java: [5, 6, 7] },
      state: {
        bits: [0, 1, 1, 0],
        highlights: { 1: '#00E5FF', 2: '#00E5FF', 3: '#EF4444' },
        labels: { 0: '8', 1: '4', 2: '2', 3: '1 cancelled!' },
        operation: '0111 XOR 0001 = 0110 (7 ^ 1 = 6) — 1 cancelled!',
        result: [0, 1, 1, 0]
      }
    },
    {
      description: 'XOR with nums[4] = 2 (binary: 0010). result = 6 ^ 2 = 4. The 2s cancel out! Bits: 0110 ^ 0010 = 0100.',
      highlightLines: { javascript: [4, 5, 6], python: [4, 5, 6], java: [5, 6, 7] },
      state: {
        bits: [0, 1, 0, 0],
        highlights: { 1: '#10B981', 2: '#EF4444' },
        labels: { 0: '8', 1: '4', 2: '2 cancelled!', 3: '1' },
        operation: '0110 XOR 0010 = 0100 (6 ^ 2 = 4) — 2 cancelled!',
        result: [0, 1, 0, 0]
      }
    },
    {
      description: 'Final result = 4 (binary: 0100). The duplicate pairs (1,1) and (2,2) cancelled each other via XOR, leaving only the single number 4. O(n) time, O(1) space — no hash map needed!',
      highlightLines: { javascript: [9, 10], python: [9, 10], java: [10, 11] },
      state: {
        bits: [0, 1, 0, 0],
        highlights: { 1: '#10B981' },
        labels: { 0: '8', 1: '4 ✓', 2: '2', 3: '1' },
        operation: 'Result: 0100 = 4 (the single number!)',
        result: [0, 1, 0, 0]
      }
    }
  ]
});

// ─────────────────────────────────────────────
// 6. Greedy – Activity Selection / Interval Scheduling
// ─────────────────────────────────────────────
window.algorithmRegistry.push({
  id: 'greedy',
  name: 'Greedy (Activity Selection)',
  category: 'Greedy',
  description: 'Greedy algorithms make locally optimal choices at each step hoping to find a global optimum. The Activity Selection problem selects the maximum number of non-overlapping activities. The greedy strategy: sort by end time, then always pick the activity that finishes earliest and doesn\'t overlap with the last selected one.',
  timeComplexity: 'O(n log n)',
  spaceComplexity: 'O(n)',
  visualizationType: 'intervals',
  code: {
    javascript: `function activitySelection(activities) {
  // Sort activities by end time (greedy choice)
  activities.sort((a, b) => a[1] - b[1]);

  const selected = [activities[0]];     // select first activity
  let lastEnd = activities[0][1];       // track end time of last selected

  for (let i = 1; i < activities.length; i++) {
    const [start, end] = activities[i];
    if (start >= lastEnd) {             // no overlap with last selected
      selected.push(activities[i]);     // select this activity
      lastEnd = end;                    // update last end time
    }
    // else: skip overlapping activity (greedy: ignore it)
  }

  return selected;
}

// Example: activities as [start, end] pairs
const activities = [[1,4],[3,5],[0,6],[5,7],[3,9],[5,9],[6,10],[8,11],[8,12],[2,14],[12,16]];
console.log(activitySelection(activities));`,
    python: `def activity_selection(activities):
    # Sort activities by end time (greedy choice)
    activities.sort(key=lambda x: x[1])

    selected = [activities[0]]          # select first activity
    last_end = activities[0][1]         # track end time of last selected

    for i in range(1, len(activities)):
        start, end = activities[i]
        if start >= last_end:           # no overlap with last selected
            selected.append(activities[i])  # select this activity
            last_end = end              # update last end time
        # else: skip overlapping activity (greedy: ignore it)

    return selected

# Example: activities as [start, end] pairs
activities = [[1,4],[3,5],[0,6],[5,7],[3,9],[5,9],[6,10],[8,11],[8,12],[2,14],[12,16]]
print(activity_selection(activities))`,
    java: `import java.util.*;

public class ActivitySelection {
    public List<int[]> activitySelection(int[][] activities) {
        // Sort activities by end time (greedy choice)
        Arrays.sort(activities, (a, b) -> a[1] - b[1]);

        List<int[]> selected = new ArrayList<>();
        selected.add(activities[0]);        // select first activity
        int lastEnd = activities[0][1];     // track end time of last selected

        for (int i = 1; i < activities.length; i++) {
            int start = activities[i][0];
            int end = activities[i][1];
            if (start >= lastEnd) {         // no overlap with last selected
                selected.add(activities[i]); // select this activity
                lastEnd = end;              // update last end time
            }
            // else: skip overlapping activity (greedy: ignore it)
        }

        return selected;
    }
}`
  },
  steps: [
    {
      description: 'Start with 11 activities (start, end): [1,4], [3,5], [0,6], [5,7], [3,9], [5,9], [6,10], [8,11], [8,12], [2,14], [12,16]. First, sort by end time.',
      highlightLines: { javascript: [1, 2, 3], python: [1, 2, 3], java: [4, 5, 6] },
      state: {
        intervals: [[1,4],[3,5],[0,6],[5,7],[3,9],[5,9],[6,10],[8,11],[8,12],[2,14],[12,16]],
        highlights: {},
        merged: [],
        current: null
      }
    },
    {
      description: 'After sorting by end time: [1,4], [3,5], [0,6], [5,7], [3,9], [5,9], [6,10], [8,11], [8,12], [2,14], [12,16]. Select the first activity [1,4] (earliest finish). lastEnd = 4.',
      highlightLines: { javascript: [5, 6], python: [5, 6], java: [8, 9, 10] },
      state: {
        intervals: [[1,4],[3,5],[0,6],[5,7],[3,9],[5,9],[6,10],[8,11],[8,12],[2,14],[12,16]],
        highlights: { 0: '#10B981' },
        merged: [[1,4]],
        current: 0
      }
    },
    {
      description: 'Check [3,5]: start 3 < lastEnd 4 — overlaps! Skip. Check [0,6]: start 0 < 4 — overlaps! Skip.',
      highlightLines: { javascript: [9, 10, 14], python: [9, 10, 14], java: [14, 15, 19] },
      state: {
        intervals: [[1,4],[3,5],[0,6],[5,7],[3,9],[5,9],[6,10],[8,11],[8,12],[2,14],[12,16]],
        highlights: { 0: '#10B981', 1: '#EF4444', 2: '#EF4444' },
        merged: [[1,4]],
        current: 2
      }
    },
    {
      description: 'Check [5,7]: start 5 ≥ lastEnd 4 — no overlap! Select [5,7]. lastEnd = 7. Selected so far: [1,4], [5,7].',
      highlightLines: { javascript: [9, 10, 11, 12], python: [9, 10, 11, 12], java: [14, 15, 16, 17] },
      state: {
        intervals: [[1,4],[3,5],[0,6],[5,7],[3,9],[5,9],[6,10],[8,11],[8,12],[2,14],[12,16]],
        highlights: { 0: '#10B981', 1: '#EF4444', 2: '#EF4444', 3: '#10B981' },
        merged: [[1,4],[5,7]],
        current: 3
      }
    },
    {
      description: 'Check [3,9]: start 3 < 7 — skip. [5,9]: start 5 < 7 — skip. [6,10]: start 6 < 7 — skip.',
      highlightLines: { javascript: [9, 10, 14], python: [9, 10, 14], java: [14, 15, 19] },
      state: {
        intervals: [[1,4],[3,5],[0,6],[5,7],[3,9],[5,9],[6,10],[8,11],[8,12],[2,14],[12,16]],
        highlights: { 0: '#10B981', 1: '#EF4444', 2: '#EF4444', 3: '#10B981', 4: '#EF4444', 5: '#EF4444', 6: '#EF4444' },
        merged: [[1,4],[5,7]],
        current: 6
      }
    },
    {
      description: 'Check [8,11]: start 8 ≥ lastEnd 7 — no overlap! Select [8,11]. lastEnd = 11. Selected: [1,4], [5,7], [8,11].',
      highlightLines: { javascript: [9, 10, 11, 12], python: [9, 10, 11, 12], java: [14, 15, 16, 17] },
      state: {
        intervals: [[1,4],[3,5],[0,6],[5,7],[3,9],[5,9],[6,10],[8,11],[8,12],[2,14],[12,16]],
        highlights: { 0: '#10B981', 1: '#EF4444', 2: '#EF4444', 3: '#10B981', 4: '#EF4444', 5: '#EF4444', 6: '#EF4444', 7: '#10B981' },
        merged: [[1,4],[5,7],[8,11]],
        current: 7
      }
    },
    {
      description: 'Check [8,12]: start 8 < 11 — skip. [2,14]: start 2 < 11 — skip.',
      highlightLines: { javascript: [9, 10, 14], python: [9, 10, 14], java: [14, 15, 19] },
      state: {
        intervals: [[1,4],[3,5],[0,6],[5,7],[3,9],[5,9],[6,10],[8,11],[8,12],[2,14],[12,16]],
        highlights: { 0: '#10B981', 1: '#EF4444', 2: '#EF4444', 3: '#10B981', 4: '#EF4444', 5: '#EF4444', 6: '#EF4444', 7: '#10B981', 8: '#EF4444', 9: '#EF4444' },
        merged: [[1,4],[5,7],[8,11]],
        current: 9
      }
    },
    {
      description: 'Check [12,16]: start 12 ≥ lastEnd 11 — no overlap! Select [12,16]. lastEnd = 16. Final selected: [1,4], [5,7], [8,11], [12,16] — 4 maximum non-overlapping activities!',
      highlightLines: { javascript: [9, 10, 11, 12, 16], python: [9, 10, 11, 12, 16], java: [14, 15, 16, 17, 21] },
      state: {
        intervals: [[1,4],[3,5],[0,6],[5,7],[3,9],[5,9],[6,10],[8,11],[8,12],[2,14],[12,16]],
        highlights: { 0: '#10B981', 1: '#EF4444', 2: '#EF4444', 3: '#10B981', 4: '#EF4444', 5: '#EF4444', 6: '#EF4444', 7: '#10B981', 8: '#EF4444', 9: '#EF4444', 10: '#10B981' },
        merged: [[1,4],[5,7],[8,11],[12,16]],
        current: 10
      }
    }
  ]
});

// ─────────────────────────────────────────────
// 7. Monotonic Stack – Next Greater Element
// ─────────────────────────────────────────────
window.algorithmRegistry.push({
  id: 'monotonic-stack',
  name: 'Monotonic Stack',
  category: 'Stack / Queue',
  description: 'A monotonic stack maintains elements in a strictly increasing or decreasing order. It efficiently solves "next greater/smaller element" problems by processing elements and popping from the stack whenever the monotonic property is violated. Each element is pushed and popped at most once, giving O(n) time.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(n)',
  visualizationType: 'stack',
  code: {
    javascript: `function nextGreaterElement(nums) {
  const n = nums.length;
  const result = new Array(n).fill(-1);  // default: no greater element
  const stack = [];                       // monotonic decreasing stack (indices)

  for (let i = 0; i < n; i++) {
    // Pop elements smaller than current (found their next greater)
    while (stack.length > 0 && nums[stack[stack.length - 1]] < nums[i]) {
      const idx = stack.pop();            // pop index from stack
      result[idx] = nums[i];             // current is the next greater
    }
    stack.push(i);                        // push current index
  }

  return result;
}

// Example: find next greater element for each position
const nums = [4, 5, 2, 10, 8];
console.log(nextGreaterElement(nums));
// Output: [5, 10, 10, -1, -1]`,
    python: `def next_greater_element(nums):
    n = len(nums)
    result = [-1] * n                    # default: no greater element
    stack = []                            # monotonic decreasing stack (indices)

    for i in range(n):
        # Pop elements smaller than current (found their next greater)
        while stack and nums[stack[-1]] < nums[i]:
            idx = stack.pop()             # pop index from stack
            result[idx] = nums[i]         # current is the next greater
        stack.append(i)                   # push current index

    return result

# Example: find next greater element for each position
nums = [4, 5, 2, 10, 8]
print(next_greater_element(nums))
# Output: [5, 10, 10, -1, -1]`,
    java: `import java.util.*;

public class MonotonicStack {
    public int[] nextGreaterElement(int[] nums) {
        int n = nums.length;
        int[] result = new int[n];           // default: no greater element
        Arrays.fill(result, -1);
        Deque<Integer> stack = new ArrayDeque<>();  // monotonic stack (indices)

        for (int i = 0; i < n; i++) {
            // Pop elements smaller than current (found their next greater)
            while (!stack.isEmpty() && nums[stack.peek()] < nums[i]) {
                int idx = stack.pop();       // pop index from stack
                result[idx] = nums[i];       // current is the next greater
            }
            stack.push(i);                   // push current index
        }

        return result;
    }
}`
  },
  steps: [
    {
      description: 'Array = [4, 5, 2, 10, 8]. Initialize result = [-1, -1, -1, -1, -1] and an empty stack. We maintain a monotonic decreasing stack of indices.',
      highlightLines: { javascript: [1, 2, 3, 4], python: [1, 2, 3, 4], java: [4, 5, 6, 7, 8] },
      state: {
        items: [],
        highlights: {},
        top: -1,
        operation: null
      }
    },
    {
      description: 'i=0, nums[0]=4: Stack is empty, no comparisons. Push index 0 (value 4) onto stack. Stack = [4].',
      highlightLines: { javascript: [11], python: [11], java: [16] },
      state: {
        items: ['idx:0 val:4'],
        highlights: { 0: '#00E5FF' },
        top: 0,
        operation: 'push'
      }
    },
    {
      description: 'i=1, nums[1]=5: Stack top is idx 0 (val 4). Since 4 < 5, pop idx 0 and set result[0] = 5. Next greater element for 4 is 5! Then push index 1. Stack = [5].',
      highlightLines: { javascript: [7, 8, 9, 10, 11], python: [7, 8, 9, 10, 11], java: [11, 12, 13, 14, 16] },
      state: {
        items: ['idx:1 val:5'],
        highlights: { 0: '#10B981' },
        top: 0,
        operation: 'push'
      }
    },
    {
      description: 'i=2, nums[2]=2: Stack top is idx 1 (val 5). Since 5 ≥ 2, don\'t pop. Push index 2. Stack = [5, 2] — still decreasing.',
      highlightLines: { javascript: [7, 11], python: [7, 11], java: [11, 16] },
      state: {
        items: ['idx:1 val:5', 'idx:2 val:2'],
        highlights: { 1: '#F59E0B' },
        top: 1,
        operation: 'push'
      }
    },
    {
      description: 'i=3, nums[3]=10: Stack top is idx 2 (val 2). Since 2 < 10, pop idx 2 and set result[2] = 10. Stack top now idx 1 (val 5). Since 5 < 10, pop idx 1 and set result[1] = 10. Stack empty. Push index 3. Stack = [10].',
      highlightLines: { javascript: [7, 8, 9, 10, 11], python: [7, 8, 9, 10, 11], java: [11, 12, 13, 14, 16] },
      state: {
        items: ['idx:3 val:10'],
        highlights: { 0: '#10B981' },
        top: 0,
        operation: 'push'
      }
    },
    {
      description: 'i=4, nums[4]=8: Stack top is idx 3 (val 10). Since 10 ≥ 8, don\'t pop. Push index 4. Stack = [10, 8].',
      highlightLines: { javascript: [7, 11], python: [7, 11], java: [11, 16] },
      state: {
        items: ['idx:3 val:10', 'idx:4 val:8'],
        highlights: { 1: '#F59E0B' },
        top: 1,
        operation: 'push'
      }
    },
    {
      description: 'Loop finished. Items remaining in stack (indices 3 and 4) have no next greater element — their result stays -1. Final result = [5, 10, 10, -1, -1].',
      highlightLines: { javascript: [14], python: [13], java: [19] },
      state: {
        items: ['idx:3 val:10 → -1', 'idx:4 val:8 → -1'],
        highlights: { 0: '#8B5CF6', 1: '#8B5CF6' },
        top: 1,
        operation: null
      }
    },
    {
      description: 'Summary: For array [4, 5, 2, 10, 8] the next greater elements are [5, 10, 10, -1, -1]. Each element was pushed and popped at most once, making this O(n) — far better than the O(n²) brute force approach.',
      highlightLines: { javascript: [14, 18, 19], python: [13, 16, 17], java: [19] },
      state: {
        items: ['Result: [5, 10, 10, -1, -1]'],
        highlights: { 0: '#10B981' },
        top: 0,
        operation: null
      }
    }
  ]
});

// ─────────────────────────────────────────────
// 8. Monotonic Queue – Sliding Window Maximum
// ─────────────────────────────────────────────
window.algorithmRegistry.push({
  id: 'monotonic-queue',
  name: 'Monotonic Queue (Sliding Window Max)',
  category: 'Stack / Queue',
  description: 'A monotonic queue (deque) maintains elements in decreasing order to efficiently track the maximum in a sliding window. As the window slides, we remove elements that are out of bounds from the front and remove elements smaller than the incoming element from the back, keeping the front always as the current window maximum.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(k)',
  visualizationType: 'queue',
  code: {
    javascript: `function maxSlidingWindow(nums, k) {
  const result = [];
  const deque = [];  // store indices, front = max of current window

  for (let i = 0; i < nums.length; i++) {
    // Remove indices that are out of the current window
    while (deque.length > 0 && deque[0] <= i - k) {
      deque.shift();                    // remove from front
    }

    // Remove indices of elements smaller than current
    // (they can never be the max while current exists)
    while (deque.length > 0 && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop();                      // remove from back
    }

    deque.push(i);                      // add current index to back

    // Once we've filled the first window, record the max
    if (i >= k - 1) {
      result.push(nums[deque[0]]);      // front of deque is the max
    }
  }

  return result;
}

// Example: sliding window of size 3
const nums = [1, 3, -1, -3, 5, 3, 6, 7];
console.log(maxSlidingWindow(nums, 3));
// Output: [3, 3, 5, 5, 6, 7]`,
    python: `from collections import deque

def max_sliding_window(nums, k):
    result = []
    dq = deque()  # store indices, front = max of current window

    for i in range(len(nums)):
        # Remove indices that are out of the current window
        while dq and dq[0] <= i - k:
            dq.popleft()                # remove from front

        # Remove indices of elements smaller than current
        # (they can never be the max while current exists)
        while dq and nums[dq[-1]] <= nums[i]:
            dq.pop()                    # remove from back

        dq.append(i)                    # add current index to back

        # Once we've filled the first window, record the max
        if i >= k - 1:
            result.append(nums[dq[0]])  # front of deque is the max

    return result

# Example: sliding window of size 3
nums = [1, 3, -1, -3, 5, 3, 6, 7]
print(max_sliding_window(nums, 3))
# Output: [3, 3, 5, 5, 6, 7]`,
    java: `import java.util.*;

public class SlidingWindowMax {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int[] result = new int[nums.length - k + 1];
        Deque<Integer> deque = new ArrayDeque<>();  // store indices
        int idx = 0;

        for (int i = 0; i < nums.length; i++) {
            // Remove indices that are out of the current window
            while (!deque.isEmpty() && deque.peekFirst() <= i - k) {
                deque.pollFirst();              // remove from front
            }

            // Remove indices of elements smaller than current
            // (they can never be the max while current exists)
            while (!deque.isEmpty() && nums[deque.peekLast()] <= nums[i]) {
                deque.pollLast();               // remove from back
            }

            deque.offerLast(i);                 // add current index to back

            // Once we've filled the first window, record the max
            if (i >= k - 1) {
                result[idx++] = nums[deque.peekFirst()]; // front = max
            }
        }

        return result;
    }
}`
  },
  steps: [
    {
      description: 'Array = [1, 3, -1, -3, 5, 3, 6, 7], window size k = 3. Initialize empty deque and result array. The deque will store indices in decreasing order of their values.',
      highlightLines: { javascript: [1, 2, 3], python: [3, 4, 5], java: [4, 5, 6, 7] },
      state: {
        items: [],
        highlights: {},
        front: 0,
        rear: -1,
        operation: null
      }
    },
    {
      description: 'i=0, nums[0]=1: Deque is empty. Push index 0. Deque = [idx:0 val:1]. Window not full yet (need k=3 elements).',
      highlightLines: { javascript: [16], python: [17], java: [21] },
      state: {
        items: ['idx:0 val:1'],
        highlights: { 0: '#00E5FF' },
        front: 0,
        rear: 0,
        operation: 'enqueue'
      }
    },
    {
      description: 'i=1, nums[1]=3: Back of deque is idx 0 (val 1). Since 1 ≤ 3, pop from back (1 can never be max while 3 exists). Push index 1. Deque = [idx:1 val:3]. Window still not full.',
      highlightLines: { javascript: [12, 13, 14, 16], python: [13, 14, 15, 17], java: [17, 18, 19, 21] },
      state: {
        items: ['idx:1 val:3'],
        highlights: { 0: '#00E5FF' },
        front: 0,
        rear: 0,
        operation: 'enqueue'
      }
    },
    {
      description: 'i=2, nums[2]=-1: Back is idx 1 (val 3). Since 3 > -1, don\'t pop. Push index 2. Deque = [idx:1 val:3, idx:2 val:-1]. Window is full! Max = nums[deque[0]] = 3. Result = [3].',
      highlightLines: { javascript: [16, 19, 20], python: [17, 20, 21], java: [21, 24, 25] },
      state: {
        items: ['idx:1 val:3', 'idx:2 val:-1'],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 1,
        operation: 'enqueue'
      }
    },
    {
      description: 'i=3, nums[3]=-3: Check front — idx 1 is still within window [1,3]. Back is idx 2 (val -1). Since -1 > -3, don\'t pop. Push index 3. Deque = [idx:1 val:3, idx:2 val:-1, idx:3 val:-3]. Max = 3. Result = [3, 3].',
      highlightLines: { javascript: [6, 7, 12, 16, 19, 20], python: [8, 9, 13, 17, 20, 21], java: [10, 11, 17, 21, 24, 25] },
      state: {
        items: ['idx:1 val:3', 'idx:2 val:-1', 'idx:3 val:-3'],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 2,
        operation: 'enqueue'
      }
    },
    {
      description: 'i=4, nums[4]=5: Check front — idx 1 is now out of window (1 ≤ 4-3=1), remove from front! Then pop back: -3 ≤ 5 → pop; -1 ≤ 5 → pop. Push idx 4. Deque = [idx:4 val:5]. Max = 5. Result = [3, 3, 5].',
      highlightLines: { javascript: [6, 7, 12, 13, 14, 16, 19, 20], python: [8, 9, 13, 14, 15, 17, 20, 21], java: [10, 11, 12, 17, 18, 19, 21, 24, 25] },
      state: {
        items: ['idx:4 val:5'],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 0,
        operation: 'dequeue'
      }
    },
    {
      description: 'i=5, nums[5]=3: Back is idx 4 (val 5). Since 5 > 3, don\'t pop. Push idx 5. Deque = [idx:4 val:5, idx:5 val:3]. Max = 5. Result = [3, 3, 5, 5].',
      highlightLines: { javascript: [12, 16, 19, 20], python: [13, 17, 20, 21], java: [17, 21, 24, 25] },
      state: {
        items: ['idx:4 val:5', 'idx:5 val:3'],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 1,
        operation: 'enqueue'
      }
    },
    {
      description: 'i=6, nums[6]=6: Pop back: 3 ≤ 6 → pop idx 5; 5 ≤ 6 → pop idx 4. Push idx 6. Deque = [idx:6 val:6]. Max = 6. Result = [3, 3, 5, 5, 6].',
      highlightLines: { javascript: [12, 13, 14, 16, 19, 20], python: [13, 14, 15, 17, 20, 21], java: [17, 18, 19, 21, 24, 25] },
      state: {
        items: ['idx:6 val:6'],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 0,
        operation: 'enqueue'
      }
    },
    {
      description: 'i=7, nums[7]=7: Pop back: 6 ≤ 7 → pop idx 6. Push idx 7. Deque = [idx:7 val:7]. Max = 7. Result = [3, 3, 5, 5, 6, 7].',
      highlightLines: { javascript: [12, 13, 14, 16, 19, 20], python: [13, 14, 15, 17, 20, 21], java: [17, 18, 19, 21, 24, 25] },
      state: {
        items: ['idx:7 val:7'],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 0,
        operation: 'enqueue'
      }
    },
    {
      description: 'Done! Final sliding window maximums: [3, 3, 5, 5, 6, 7]. The monotonic deque ensures each element is added and removed at most once, giving O(n) time instead of the O(n·k) brute force approach.',
      highlightLines: { javascript: [23], python: [23], java: [28] },
      state: {
        items: ['Result: [3, 3, 5, 5, 6, 7]'],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 0,
        operation: null
      }
    }
  ]
});
