window.algorithmRegistry = window.algorithmRegistry || [];

window.algorithmRegistry.push({
  id: 'sieve-eratosthenes',
  name: 'Sieve of Eratosthenes',
  category: 'Math / Bit Manipulation',
  description: 'An ancient and highly efficient algorithm for finding all prime numbers up to any given limit. It does so by iteratively marking as composite the multiples of each prime.',
  timeComplexity: 'O(N log(log N))',
  spaceComplexity: 'O(N)',
  visualizationType: 'array',
  code: {
    javascript: `function sieveOfEratosthenes(n) {
  const primes = new Array(n + 1).fill(true);
  primes[0] = false;
  primes[1] = false;
  
  for (let p = 2; p * p <= n; p++) {
    if (primes[p] === true) {
      for (let i = p * p; i <= n; i += p) {
        primes[i] = false;
      }
    }
  }
  
  const result = [];
  for (let i = 2; i <= n; i++) {
    if (primes[i]) result.push(i);
  }
  return result;
}`,
    python: `def sieve_of_eratosthenes(n):
    primes = [True] * (n + 1)
    primes[0] = primes[1] = False
    
    p = 2
    while p * p <= n:
        if primes[p]:
            for i in range(p * p, n + 1, p):
                primes[i] = False
        p += 1
        
    result = []
    for i in range(2, n + 1):
        if primes[i]:
            result.append(i)
    return result`,
    java: `public List<Integer> sieveOfEratosthenes(int n) {
    boolean[] primes = new boolean[n + 1];
    Arrays.fill(primes, true);
    primes[0] = false;
    primes[1] = false;
    
    for (int p = 2; p * p <= n; p++) {
        if (primes[p]) {
            for (int i = p * p; i <= n; i += p) {
                primes[i] = false;
            }
        }
    }
    
    List<Integer> result = new ArrayList<>();
    for (int i = 2; i <= n; i++) {
        if (primes[i]) result.add(i);
    }
    return result;
}`
  },
  steps: [
    {
      description: 'Initialize boolean array from 0 to 10 as true. 0 and 1 are not primes.',
      highlightLines: { javascript: [2, 3, 4], python: [2, 3], java: [2, 3, 4, 5] },
      state: { array: ['F', 'F', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'], highlights: {0: '#EF4444', 1: '#EF4444'} }
    },
    {
      description: 'Start with p = 2 (the first prime number).',
      highlightLines: { javascript: [6, 7], python: [5, 6, 7], java: [7, 8] },
      state: { array: ['F', 'F', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T', 'T'], highlights: {2: '#00E5FF'} }
    },
    {
      description: 'Mark all multiples of 2 as false: 4, 6, 8, 10.',
      highlightLines: { javascript: [8, 9, 10], python: [8, 9], java: [9, 10, 11] },
      state: { array: ['F', 'F', 'T', 'T', 'F', 'T', 'F', 'T', 'F', 'T', 'F'], highlights: {2: '#00E5FF', 4: '#EF4444', 6: '#EF4444', 8: '#EF4444', 10: '#EF4444'} }
    },
    {
      description: 'Next p = 3. It is still marked true, so it is a prime.',
      highlightLines: { javascript: [6, 7], python: [10, 6, 7], java: [7, 8] },
      state: { array: ['F', 'F', 'T', 'T', 'F', 'T', 'F', 'T', 'F', 'T', 'F'], highlights: {3: '#00E5FF'} }
    },
    {
      description: 'Mark all multiples of 3 (starting from 3^2=9) as false: 9.',
      highlightLines: { javascript: [8, 9, 10], python: [8, 9], java: [9, 10, 11] },
      state: { array: ['F', 'F', 'T', 'T', 'F', 'T', 'F', 'T', 'F', 'F', 'F'], highlights: {3: '#00E5FF', 9: '#EF4444'} }
    },
    {
      description: 'Collect all remaining numbers marked as True: 2, 3, 5, 7.',
      highlightLines: { javascript: [14, 15, 16], python: [12, 13, 14, 15], java: [15, 16, 17] },
      state: { array: ['F', 'F', 'T', 'T', 'F', 'T', 'F', 'T', 'F', 'F', 'F'], highlights: {2: '#10B981', 3: '#10B981', 5: '#10B981', 7: '#10B981'} }
    }
  ]
});
