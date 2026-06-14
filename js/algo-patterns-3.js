window.algorithmRegistry = window.algorithmRegistry || [];

window.algorithmRegistry.push({
  id: 'dp-fibonacci',
  name: 'Dynamic Programming - Fibonacci',
  category: 'Dynamic Programming',
  description: 'Calculates the nth Fibonacci number efficiently by caching previously computed values, reducing the time complexity from exponential O(2^n) to linear O(n).',
  theory: `
    <p>The Fibonacci sequence is defined as <code>F(n) = F(n-1) + F(n-2)</code>, with base cases <code>F(0) = 0</code> and <code>F(1) = 1</code>. A naive recursive solution solves the same subproblems repeatedly, resulting in an exponential time complexity of <strong>O(2^n)</strong>.</p>
    
    <p>Dynamic Programming (DP) optimizes this by storing the results of overlapping subproblems. There are two primary approaches to DP:</p>
    
    <h4>1. Bottom-Up (Tabulation)</h4>
    <p>In the Bottom-Up approach, we solve the problem iteratively starting from the smallest subproblems (base cases) and building up to the final solution. We use an array (or table) to store the results of these subproblems.</p>
    <ul>
      <li><strong>Pros:</strong> No recursion overhead, highly memory-efficient (can be optimized to O(1) space), completely avoids stack overflow risks.</li>
      <li><strong>Cons:</strong> Requires evaluating all subproblems, even if some aren't strictly necessary for the final answer (though all are necessary for Fibonacci).</li>
    </ul>

    <h4>2. Top-Down (Memoization)</h4>
    <p>In the Top-Down approach, we keep the intuitive recursive structure but introduce a cache (like a Hash Map or Array). Before computing a subproblem, we check if it's already in the cache. If it is, we return the cached value. If not, we compute it and store it.</p>
    <ul>
      <li><strong>Pros:</strong> Very intuitive to write if you already have the recursive solution. Only evaluates necessary subproblems (lazy evaluation).</li>
      <li><strong>Cons:</strong> Incurs function call stack overhead, which can lead to Stack Overflow for very deep recursions.</li>
    </ul>
  `,
  variants: [
    {
      name: 'Bottom-Up (Tabulation)',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) - can be optimized to O(1)',
      code: {
        javascript: `function fibonacciTabulation(n) {
  if (n <= 1) return n;
  
  const dp = new Array(n + 1).fill(0);
  dp[0] = 0;
  dp[1] = 1;
  
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
  }
  
  return dp[n];
}`,
        python: `def fibonacci_tabulation(n):
    if n <= 1:
        return n
        
    dp = [0] * (n + 1)
    dp[0] = 0
    dp[1] = 1
    
    for i in range(2, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
        
    return dp[n]`,
        java: `public int fibonacciTabulation(int n) {
    if (n <= 1) return n;
    
    int[] dp = new int[n + 1];
    dp[0] = 0;
    dp[1] = 1;
    
    for (int i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }
    
    return dp[n];
}`
      },
      steps: [
        {
          description: 'Initialize DP array with base cases: dp[0] = 0, dp[1] = 1',
          highlightLines: { javascript: [4, 5, 6], python: [5, 6, 7], java: [4, 5, 6] },
          state: { array: [0, 1, '?', '?', '?', '?'], highlights: {0: '#10B981', 1: '#10B981'}, labels: {0: 'dp[0]', 1: 'dp[1]'} }
        },
        {
          description: 'Calculate dp[2] = dp[1] + dp[0]',
          highlightLines: { javascript: [8, 9], python: [9, 10], java: [8, 9] },
          state: { array: [0, 1, 1, '?', '?', '?'], highlights: {0: '#8B5CF6', 1: '#8B5CF6', 2: '#00E5FF'}, labels: {2: 'dp[2]'} }
        },
        {
          description: 'Calculate dp[3] = dp[2] + dp[1]',
          highlightLines: { javascript: [8, 9], python: [9, 10], java: [8, 9] },
          state: { array: [0, 1, 1, 2, '?', '?'], highlights: {1: '#8B5CF6', 2: '#8B5CF6', 3: '#00E5FF'}, labels: {3: 'dp[3]'} }
        },
        {
          description: 'Calculate dp[4] = dp[3] + dp[2]',
          highlightLines: { javascript: [8, 9], python: [9, 10], java: [8, 9] },
          state: { array: [0, 1, 1, 2, 3, '?'], highlights: {2: '#8B5CF6', 3: '#8B5CF6', 4: '#00E5FF'}, labels: {4: 'dp[4]'} }
        },
        {
          description: 'Calculate dp[5] = dp[4] + dp[3]',
          highlightLines: { javascript: [8, 9], python: [9, 10], java: [8, 9] },
          state: { array: [0, 1, 1, 2, 3, 5], highlights: {3: '#8B5CF6', 4: '#8B5CF6', 5: '#00E5FF'}, labels: {5: 'dp[5]'} }
        },
        {
          description: 'Return the final result dp[5] which is 5.',
          highlightLines: { javascript: [12], python: [12], java: [12] },
          state: { array: [0, 1, 1, 2, 3, 5], highlights: {5: '#10B981'} }
        }
      ]
    },
    {
      name: 'Top-Down (Memoization)',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n) - due to recursion stack',
      code: {
        javascript: `function fibonacciMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  
  memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
  return memo[n];
}`,
        python: `def fibonacci_memo(n, memo=None):
    if memo is None:
        memo = {}
    if n in memo:
        return memo[n]
    if n <= 1:
        return n
        
    memo[n] = fibonacci_memo(n - 1, memo) + fibonacci_memo(n - 2, memo)
    return memo[n]`,
        java: `public int fibonacciMemo(int n, Integer[] memo) {
    if (memo[n] != null) return memo[n];
    if (n <= 1) return n;
    
    memo[n] = fibonacciMemo(n - 1, memo) + fibonacciMemo(n - 2, memo);
    return memo[n];
}
// Caller: fibonacciMemo(5, new Integer[6]);`
      },
      steps: [
        {
          description: 'Call fib(5). Cache is empty. We need fib(4) and fib(3).',
          highlightLines: { javascript: [5], python: [9], java: [5] },
          state: { array: ['?', '?', '?', '?', '?', '?'], highlights: {5: '#00E5FF'}, labels: {5: 'fib(5)'} }
        },
        {
          description: 'Recursion goes deep: fib(5) -> fib(4) -> fib(3) -> fib(2). fib(2) computes fib(1)=1 and fib(0)=0. Returns 1 and caches it.',
          highlightLines: { javascript: [5, 6], python: [9, 10], java: [5, 6] },
          state: { array: [0, 1, 1, '?', '?', '?'], highlights: {2: '#10B981'}, labels: {2: 'memo[2]'} }
        },
        {
          description: 'fib(3) now needs fib(1). It finds 1 in the cache instantly. It computes 1 + 1 = 2, returns and caches it.',
          highlightLines: { javascript: [2], python: [4, 5], java: [2] },
          state: { array: [0, 1, 1, 2, '?', '?'], highlights: {3: '#10B981'}, labels: {3: 'memo[3]'} }
        },
        {
          description: 'fib(4) now needs fib(2). It finds memo[2] = 1 in the cache instantly! It computes 2 + 1 = 3 and caches it.',
          highlightLines: { javascript: [2], python: [4, 5], java: [2] },
          state: { array: [0, 1, 1, 2, 3, '?'], highlights: {4: '#10B981'}, labels: {4: 'memo[4]'} }
        },
        {
          description: 'fib(5) now needs fib(3). It finds memo[3] = 2 in the cache instantly! It computes 3 + 2 = 5 and caches it.',
          highlightLines: { javascript: [2], python: [4, 5], java: [2] },
          state: { array: [0, 1, 1, 2, 3, 5], highlights: {5: '#10B981'}, labels: {5: 'memo[5]'} }
        }
      ]
    }
  ],
  visualizationType: 'array'
});
