window.algorithmRegistry = window.algorithmRegistry || [];

// ============================================================================
// 1. TWO POINTERS — Two Sum II (sorted array)
// ============================================================================
window.algorithmRegistry.push({
  id: 'two-pointers',
  name: 'Two Pointers',
  category: 'Array / String',
  description: 'The Two Pointers technique uses two indices that move toward each other from opposite ends of a sorted array. It efficiently finds pairs that satisfy a condition (e.g., a target sum) in O(n) time, replacing the naive O(n²) brute-force approach.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(1)',
  visualizationType: 'array',
  code: {
    javascript: `function twoSumII(numbers, target) {
  // Start left pointer at the beginning
  let left = 0;
  // Start right pointer at the end
  let right = numbers.length - 1;

  // Loop until the two pointers meet
  while (left < right) {
    // Calculate the current sum
    const sum = numbers[left] + numbers[right];

    if (sum === target) {
      // Found the pair — return 1-indexed positions
      return [left + 1, right + 1];
    } else if (sum < target) {
      // Sum too small — move left pointer right
      left++;
    } else {
      // Sum too large — move right pointer left
      right--;
    }
  }

  // No valid pair found
  return [-1, -1];
}`,
    python: `def two_sum_ii(numbers, target):
    # Start left pointer at the beginning
    left = 0
    # Start right pointer at the end
    right = len(numbers) - 1

    # Loop until the two pointers meet
    while left < right:
        # Calculate the current sum
        current_sum = numbers[left] + numbers[right]

        if current_sum == target:
            # Found the pair — return 1-indexed positions
            return [left + 1, right + 1]
        elif current_sum < target:
            # Sum too small — move left pointer right
            left += 1
        else:
            # Sum too large — move right pointer left
            right -= 1

    # No valid pair found
    return [-1, -1]`,
    java: `public int[] twoSumII(int[] numbers, int target) {
    // Start left pointer at the beginning
    int left = 0;
    // Start right pointer at the end
    int right = numbers.length - 1;

    // Loop until the two pointers meet
    while (left < right) {
        // Calculate the current sum
        int sum = numbers[left] + numbers[right];

        if (sum == target) {
            // Found the pair — return 1-indexed positions
            return new int[]{left + 1, right + 1};
        } else if (sum < target) {
            // Sum too small — move left pointer right
            left++;
        } else {
            // Sum too large — move right pointer left
            right--;
        }
    }

    // No valid pair found
    return new int[]{-1, -1};
}`
  },
  steps: [
    {
      description: 'Initialize two pointers: left at index 0 and right at index 3. The array is sorted: [2, 7, 11, 15], target = 9.',
      highlightLines: { javascript: [2, 4], python: [2, 4], java: [2, 4] },
      state: {
        array: [2, 7, 11, 15],
        highlights: { 0: '#00E5FF', 3: '#00E5FF' },
        pointers: { left: 0, right: 3 },
        labels: { 0: 'L', 3: 'R' }
      }
    },
    {
      description: 'Check while condition: left (0) < right (3) → true. Enter the loop.',
      highlightLines: { javascript: [7], python: [7], java: [7] },
      state: {
        array: [2, 7, 11, 15],
        highlights: { 0: '#00E5FF', 3: '#00E5FF' },
        pointers: { left: 0, right: 3 },
        labels: { 0: 'L', 3: 'R' }
      }
    },
    {
      description: 'Calculate sum: numbers[0] + numbers[3] = 2 + 15 = 17. Compare with target 9: 17 > 9, so the sum is too large.',
      highlightLines: { javascript: [9, 17], python: [9, 17], java: [9, 17] },
      state: {
        array: [2, 7, 11, 15],
        highlights: { 0: '#F59E0B', 3: '#EF4444' },
        pointers: { left: 0, right: 3 },
        labels: { 0: 'L=2', 3: 'R=15 (sum=17 > 9)' }
      }
    },
    {
      description: 'Sum too large → move right pointer left: right = 2. Now right points to 11.',
      highlightLines: { javascript: [18], python: [18], java: [18] },
      state: {
        array: [2, 7, 11, 15],
        highlights: { 0: '#00E5FF', 2: '#00E5FF', 3: '#8B5CF6' },
        pointers: { left: 0, right: 2 },
        labels: { 0: 'L', 2: 'R' }
      }
    },
    {
      description: 'Calculate sum: numbers[0] + numbers[2] = 2 + 11 = 13. Compare with target 9: 13 > 9, still too large.',
      highlightLines: { javascript: [9, 17], python: [9, 17], java: [9, 17] },
      state: {
        array: [2, 7, 11, 15],
        highlights: { 0: '#F59E0B', 2: '#EF4444' },
        pointers: { left: 0, right: 2 },
        labels: { 0: 'L=2', 2: 'R=11 (sum=13 > 9)' }
      }
    },
    {
      description: 'Sum too large → move right pointer left: right = 1. Now right points to 7.',
      highlightLines: { javascript: [18], python: [18], java: [18] },
      state: {
        array: [2, 7, 11, 15],
        highlights: { 0: '#00E5FF', 1: '#00E5FF', 2: '#8B5CF6', 3: '#8B5CF6' },
        pointers: { left: 0, right: 1 },
        labels: { 0: 'L', 1: 'R' }
      }
    },
    {
      description: 'Calculate sum: numbers[0] + numbers[1] = 2 + 7 = 9. Compare with target 9: 9 === 9. Found the pair!',
      highlightLines: { javascript: [9, 11, 13], python: [9, 11, 13], java: [9, 11, 13] },
      state: {
        array: [2, 7, 11, 15],
        highlights: { 0: '#10B981', 1: '#10B981' },
        pointers: { left: 0, right: 1 },
        labels: { 0: 'L=2 ✓', 1: 'R=7 ✓ (sum=9)' }
      }
    },
    {
      description: 'Return [1, 2] (1-indexed positions). The pair (2, 7) sums to the target 9.',
      highlightLines: { javascript: [13], python: [13], java: [13] },
      state: {
        array: [2, 7, 11, 15],
        highlights: { 0: '#10B981', 1: '#10B981' },
        pointers: { left: 0, right: 1 },
        labels: { 0: 'ans[0]=1', 1: 'ans[1]=2' }
      }
    }
  ]
});

// ============================================================================
// 2. SLIDING WINDOW — Maximum Sum Subarray of Size K
// ============================================================================
window.algorithmRegistry.push({
  id: 'sliding-window',
  name: 'Sliding Window',
  category: 'Array / String',
  description: 'The Sliding Window technique maintains a window of elements as it slides across the data structure. It is ideal for problems involving contiguous subarrays or substrings, reducing O(n×k) brute force down to O(n).',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(1)',
  visualizationType: 'array',
  code: {
    javascript: `function maxSumSubarray(arr, k) {
  // Calculate sum of the first window
  let windowSum = 0;
  for (let i = 0; i < k; i++) {
    windowSum += arr[i];
  }

  // Initialize maxSum with the first window
  let maxSum = windowSum;

  // Slide the window from index k to end
  for (let i = k; i < arr.length; i++) {
    // Add the next element, remove the leftmost
    windowSum = windowSum + arr[i] - arr[i - k];
    // Update maxSum if current window is larger
    maxSum = Math.max(maxSum, windowSum);
  }

  return maxSum;
}`,
    python: `def max_sum_subarray(arr, k):
    # Calculate sum of the first window
    window_sum = 0
    for i in range(k):
        window_sum += arr[i]

    # Initialize max_sum with the first window
    max_sum = window_sum

    # Slide the window from index k to end
    for i in range(k, len(arr)):
        # Add the next element, remove the leftmost
        window_sum = window_sum + arr[i] - arr[i - k]
        # Update max_sum if current window is larger
        max_sum = max(max_sum, window_sum)

    return max_sum`,
    java: `public int maxSumSubarray(int[] arr, int k) {
    // Calculate sum of the first window
    int windowSum = 0;
    for (int i = 0; i < k; i++) {
        windowSum += arr[i];
    }

    // Initialize maxSum with the first window
    int maxSum = windowSum;

    // Slide the window from index k to end
    for (int i = k; i < arr.length; i++) {
        // Add the next element, remove the leftmost
        windowSum = windowSum + arr[i] - arr[i - k];
        // Update maxSum if current window is larger
        maxSum = Math.max(maxSum, windowSum);
    }

    return maxSum;
}`
  },
  steps: [
    {
      description: 'Start with array [2, 1, 5, 1, 3, 2] and k = 3. We need to find the maximum sum of any contiguous subarray of size 3.',
      highlightLines: { javascript: [1], python: [1], java: [1] },
      state: {
        array: [2, 1, 5, 1, 3, 2],
        highlights: {},
        pointers: {},
        labels: {}
      }
    },
    {
      description: 'Build the first window of size k=3: sum elements at indices 0, 1, 2. windowSum = 2 + 1 + 5 = 8.',
      highlightLines: { javascript: [3, 4, 5], python: [3, 4, 5], java: [3, 4, 5] },
      state: {
        array: [2, 1, 5, 1, 3, 2],
        highlights: { 0: '#00E5FF', 1: '#00E5FF', 2: '#00E5FF' },
        pointers: {},
        labels: { 0: 'win', 1: 'win', 2: 'win' }
      }
    },
    {
      description: 'Set maxSum = windowSum = 8. This is our best sum so far.',
      highlightLines: { javascript: [8], python: [8], java: [8] },
      state: {
        array: [2, 1, 5, 1, 3, 2],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981' },
        pointers: {},
        labels: { 1: 'sum=8 (max=8)' }
      }
    },
    {
      description: 'Slide window right: i=3. Add arr[3]=1, subtract arr[0]=2. windowSum = 8 + 1 - 2 = 7. maxSum stays 8.',
      highlightLines: { javascript: [12, 13, 15], python: [12, 13, 15], java: [12, 13, 15] },
      state: {
        array: [2, 1, 5, 1, 3, 2],
        highlights: { 0: '#EF4444', 1: '#00E5FF', 2: '#00E5FF', 3: '#F59E0B' },
        pointers: {},
        labels: { 0: '-2', 2: 'sum=7', 3: '+1' }
      }
    },
    {
      description: 'Window is now [1, 5, 1] at indices 1-3. windowSum = 7, maxSum = 8. No improvement.',
      highlightLines: { javascript: [15], python: [15], java: [15] },
      state: {
        array: [2, 1, 5, 1, 3, 2],
        highlights: { 1: '#00E5FF', 2: '#00E5FF', 3: '#00E5FF' },
        pointers: {},
        labels: { 2: 'sum=7 (max=8)' }
      }
    },
    {
      description: 'Slide window right: i=4. Add arr[4]=3, subtract arr[1]=1. windowSum = 7 + 3 - 1 = 9. New maxSum = 9!',
      highlightLines: { javascript: [13, 15], python: [13, 15], java: [13, 15] },
      state: {
        array: [2, 1, 5, 1, 3, 2],
        highlights: { 1: '#EF4444', 2: '#00E5FF', 3: '#00E5FF', 4: '#F59E0B' },
        pointers: {},
        labels: { 1: '-1', 3: 'sum=9 ★', 4: '+3' }
      }
    },
    {
      description: 'Window is now [5, 1, 3] at indices 2-4. windowSum = 9, maxSum updated to 9!',
      highlightLines: { javascript: [15], python: [15], java: [15] },
      state: {
        array: [2, 1, 5, 1, 3, 2],
        highlights: { 2: '#10B981', 3: '#10B981', 4: '#10B981' },
        pointers: {},
        labels: { 3: 'sum=9 (max=9)' }
      }
    },
    {
      description: 'Slide window right: i=5. Add arr[5]=2, subtract arr[2]=5. windowSum = 9 + 2 - 5 = 6. maxSum stays 9.',
      highlightLines: { javascript: [13, 15], python: [13, 15], java: [13, 15] },
      state: {
        array: [2, 1, 5, 1, 3, 2],
        highlights: { 2: '#EF4444', 3: '#00E5FF', 4: '#00E5FF', 5: '#F59E0B' },
        pointers: {},
        labels: { 2: '-5', 4: 'sum=6', 5: '+2' }
      }
    },
    {
      description: 'End of array reached. The maximum sum subarray of size 3 is [5, 1, 3] with sum = 9. Return 9.',
      highlightLines: { javascript: [18], python: [17], java: [18] },
      state: {
        array: [2, 1, 5, 1, 3, 2],
        highlights: { 2: '#10B981', 3: '#10B981', 4: '#10B981' },
        pointers: {},
        labels: { 3: 'max sum = 9' }
      }
    }
  ]
});

// ============================================================================
// 3. FAST AND SLOW POINTERS — Detect Cycle in Linked List
// ============================================================================
window.algorithmRegistry.push({
  id: 'fast-slow-pointers',
  name: 'Fast and Slow Pointers (Tortoise and Hare)',
  category: 'Linked List',
  description: 'The Fast and Slow Pointers (Floyd\'s Tortoise and Hare) technique uses two pointers moving at different speeds. If there is a cycle, the fast pointer will eventually meet the slow pointer. This detects cycles in O(n) time with O(1) space.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(1)',
  visualizationType: 'linked-list',
  code: {
    javascript: `function hasCycle(head) {
  // Edge case: empty list or single node
  if (!head || !head.next) return false;

  // Initialize slow pointer at head
  let slow = head;
  // Initialize fast pointer at head
  let fast = head;

  // Move fast by 2, slow by 1
  while (fast !== null && fast.next !== null) {
    slow = slow.next;          // Move slow one step
    fast = fast.next.next;     // Move fast two steps

    // If they meet, there is a cycle
    if (slow === fast) {
      return true;
    }
  }

  // Fast reached end — no cycle
  return false;
}`,
    python: `def has_cycle(head):
    # Edge case: empty list or single node
    if not head or not head.next:
        return False

    # Initialize slow pointer at head
    slow = head
    # Initialize fast pointer at head
    fast = head

    # Move fast by 2, slow by 1
    while fast is not None and fast.next is not None:
        slow = slow.next           # Move slow one step
        fast = fast.next.next      # Move fast two steps

        # If they meet, there is a cycle
        if slow == fast:
            return True

    # Fast reached end — no cycle
    return False`,
    java: `public boolean hasCycle(ListNode head) {
    // Edge case: empty list or single node
    if (head == null || head.next == null) return false;

    // Initialize slow pointer at head
    ListNode slow = head;
    // Initialize fast pointer at head
    ListNode fast = head;

    // Move fast by 2, slow by 1
    while (fast != null && fast.next != null) {
        slow = slow.next;          // Move slow one step
        fast = fast.next.next;     // Move fast two steps

        // If they meet, there is a cycle
        if (slow == fast) {
            return true;
        }
    }

    // Fast reached end — no cycle
    return false;
}`
  },
  steps: [
    {
      description: 'Linked list: 1 → 2 → 3 → 4 → 5 → back to node 2 (cycle). Initialize both slow and fast at head (node 1).',
      highlightLines: { javascript: [5, 7], python: [6, 8], java: [5, 7] },
      state: {
        nodes: [
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' },
          { value: 5, id: 'n5' }
        ],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n5'], ['n5', 'n2']],
        highlights: { n1: '#00E5FF' },
        pointers: { slow: 'n1', fast: 'n1' },
        type: 'circular'
      }
    },
    {
      description: 'Iteration 1: Move slow one step to node 2. Move fast two steps to node 3. slow ≠ fast, continue.',
      highlightLines: { javascript: [11, 12], python: [12, 13], java: [11, 12] },
      state: {
        nodes: [
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' },
          { value: 5, id: 'n5' }
        ],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n5'], ['n5', 'n2']],
        highlights: { n2: '#F59E0B', n3: '#EF4444' },
        pointers: { slow: 'n2', fast: 'n3' },
        type: 'circular'
      }
    },
    {
      description: 'Iteration 2: Move slow one step to node 3. Move fast two steps to node 5. slow ≠ fast, continue.',
      highlightLines: { javascript: [11, 12], python: [12, 13], java: [11, 12] },
      state: {
        nodes: [
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' },
          { value: 5, id: 'n5' }
        ],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n5'], ['n5', 'n2']],
        highlights: { n3: '#F59E0B', n5: '#EF4444' },
        pointers: { slow: 'n3', fast: 'n5' },
        type: 'circular'
      }
    },
    {
      description: 'Iteration 3: Move slow one step to node 4. Fast is at 5, fast.next is node 2 (cycle!), fast.next.next is node 3. Move fast to node 3 (wrapped around via cycle).',
      highlightLines: { javascript: [11, 12], python: [12, 13], java: [11, 12] },
      state: {
        nodes: [
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' },
          { value: 5, id: 'n5' }
        ],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n5'], ['n5', 'n2']],
        highlights: { n4: '#F59E0B', n3: '#EF4444' },
        pointers: { slow: 'n4', fast: 'n3' },
        type: 'circular'
      }
    },
    {
      description: 'Check: slow (node 4) ≠ fast (node 3). Not yet meeting. Continue loop.',
      highlightLines: { javascript: [15], python: [16], java: [15] },
      state: {
        nodes: [
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' },
          { value: 5, id: 'n5' }
        ],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n5'], ['n5', 'n2']],
        highlights: { n4: '#F59E0B', n3: '#EF4444' },
        pointers: { slow: 'n4', fast: 'n3' },
        type: 'circular'
      }
    },
    {
      description: 'Iteration 4: Move slow one step to node 5. Move fast two steps: 3→4→5, fast is now at node 5.',
      highlightLines: { javascript: [11, 12], python: [12, 13], java: [11, 12] },
      state: {
        nodes: [
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' },
          { value: 5, id: 'n5' }
        ],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n5'], ['n5', 'n2']],
        highlights: { n5: '#10B981' },
        pointers: { slow: 'n5', fast: 'n5' },
        type: 'circular'
      }
    },
    {
      description: 'Check: slow (node 5) === fast (node 5). They have met! A cycle is detected. Return true.',
      highlightLines: { javascript: [15, 16], python: [16, 17], java: [15, 16] },
      state: {
        nodes: [
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' },
          { value: 5, id: 'n5' }
        ],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n5'], ['n5', 'n2']],
        highlights: { n5: '#10B981', n2: '#8B5CF6', n3: '#8B5CF6', n4: '#8B5CF6' },
        pointers: { 'slow=fast': 'n5' },
        type: 'circular'
      }
    }
  ]
});

// ============================================================================
// 4. MERGE INTERVALS
// ============================================================================
window.algorithmRegistry.push({
  id: 'merge-intervals',
  name: 'Merge Intervals',
  category: 'Array / String',
  description: 'The Merge Intervals pattern sorts intervals by start time, then iterates through them, merging any overlapping intervals. This is useful for scheduling, calendar problems, and range consolidation. Time is O(n log n) due to sorting.',
  timeComplexity: 'O(n log n)',
  spaceComplexity: 'O(n)',
  visualizationType: 'intervals',
  code: {
    javascript: `function merge(intervals) {
  // Sort intervals by start time
  intervals.sort((a, b) => a[0] - b[0]);

  // Initialize result with the first interval
  const merged = [intervals[0]];

  for (let i = 1; i < intervals.length; i++) {
    // Get the last interval in merged result
    const last = merged[merged.length - 1];
    const curr = intervals[i];

    if (curr[0] <= last[1]) {
      // Overlapping — extend the end of last interval
      last[1] = Math.max(last[1], curr[1]);
    } else {
      // No overlap — add current interval as-is
      merged.push(curr);
    }
  }

  return merged;
}`,
    python: `def merge(intervals):
    # Sort intervals by start time
    intervals.sort(key=lambda x: x[0])

    # Initialize result with the first interval
    merged = [intervals[0]]

    for i in range(1, len(intervals)):
        # Get the last interval in merged result
        last = merged[-1]
        curr = intervals[i]

        if curr[0] <= last[1]:
            # Overlapping — extend the end of last interval
            last[1] = max(last[1], curr[1])
        else:
            # No overlap — add current interval as-is
            merged.append(curr)

    return merged`,
    java: `public int[][] merge(int[][] intervals) {
    // Sort intervals by start time
    Arrays.sort(intervals, (a, b) -> a[0] - b[0]);

    // Initialize result with the first interval
    List<int[]> merged = new ArrayList<>();
    merged.add(intervals[0]);

    for (int i = 1; i < intervals.length; i++) {
        // Get the last interval in merged result
        int[] last = merged.get(merged.size() - 1);
        int[] curr = intervals[i];

        if (curr[0] <= last[1]) {
            // Overlapping — extend the end of last interval
            last[1] = Math.max(last[1], curr[1]);
        } else {
            // No overlap — add current interval as-is
            merged.add(curr);
        }
    }

    return merged.toArray(new int[merged.size()][]);
}`
  },
  steps: [
    {
      description: 'Input intervals: [[1,3], [2,6], [8,10], [15,18]]. First, sort by start time (already sorted here).',
      highlightLines: { javascript: [2], python: [2], java: [2] },
      state: {
        intervals: [[1, 3], [2, 6], [8, 10], [15, 18]],
        highlights: {},
        merged: [],
        current: null
      }
    },
    {
      description: 'Add the first interval [1,3] to the merged result.',
      highlightLines: { javascript: [5], python: [5], java: [5, 6] },
      state: {
        intervals: [[1, 3], [2, 6], [8, 10], [15, 18]],
        highlights: { 0: '#10B981' },
        merged: [[1, 3]],
        current: 0
      }
    },
    {
      description: 'i=1: Current interval [2,6]. Compare start 2 with last merged end 3: 2 ≤ 3 → overlap detected!',
      highlightLines: { javascript: [8, 9, 10, 12], python: [8, 9, 10, 12], java: [9, 10, 11, 13] },
      state: {
        intervals: [[1, 3], [2, 6], [8, 10], [15, 18]],
        highlights: { 0: '#F59E0B', 1: '#EF4444' },
        merged: [[1, 3]],
        current: 1
      }
    },
    {
      description: 'Merge: extend last interval\'s end to max(3, 6) = 6. Merged result: [[1,6]].',
      highlightLines: { javascript: [14], python: [14], java: [15] },
      state: {
        intervals: [[1, 3], [2, 6], [8, 10], [15, 18]],
        highlights: { 0: '#10B981', 1: '#10B981' },
        merged: [[1, 6]],
        current: 1
      }
    },
    {
      description: 'i=2: Current interval [8,10]. Compare start 8 with last merged end 6: 8 > 6 → no overlap.',
      highlightLines: { javascript: [12, 16, 17], python: [12, 16, 17], java: [13, 17, 18] },
      state: {
        intervals: [[1, 3], [2, 6], [8, 10], [15, 18]],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#00E5FF' },
        merged: [[1, 6]],
        current: 2
      }
    },
    {
      description: 'No overlap — add [8,10] as a new interval. Merged result: [[1,6], [8,10]].',
      highlightLines: { javascript: [17], python: [17], java: [18] },
      state: {
        intervals: [[1, 3], [2, 6], [8, 10], [15, 18]],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981' },
        merged: [[1, 6], [8, 10]],
        current: 2
      }
    },
    {
      description: 'i=3: Current interval [15,18]. Compare start 15 with last merged end 10: 15 > 10 → no overlap.',
      highlightLines: { javascript: [12, 16, 17], python: [12, 16, 17], java: [13, 17, 18] },
      state: {
        intervals: [[1, 3], [2, 6], [8, 10], [15, 18]],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981', 3: '#00E5FF' },
        merged: [[1, 6], [8, 10]],
        current: 3
      }
    },
    {
      description: 'No overlap — add [15,18]. Final merged result: [[1,6], [8,10], [15,18]]. Return.',
      highlightLines: { javascript: [21], python: [19], java: [22] },
      state: {
        intervals: [[1, 3], [2, 6], [8, 10], [15, 18]],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981', 3: '#10B981' },
        merged: [[1, 6], [8, 10], [15, 18]],
        current: null
      }
    }
  ]
});

// ============================================================================
// 5. IN-PLACE REVERSAL OF LINKED LIST
// ============================================================================
window.algorithmRegistry.push({
  id: 'reverse-linked-list',
  name: 'In-place Reversal of Linked List',
  category: 'Linked List',
  description: 'Reverses a singly linked list in-place by re-pointing each node\'s next pointer to the previous node. Uses three pointers (prev, curr, next) and runs in O(n) time with O(1) space. A fundamental technique used in many linked list problems.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(1)',
  visualizationType: 'linked-list',
  code: {
    javascript: `function reverseLinkedList(head) {
  // prev starts as null (new tail)
  let prev = null;
  // curr starts at head
  let curr = head;

  while (curr !== null) {
    // Save the next node
    let next = curr.next;
    // Reverse the pointer
    curr.next = prev;
    // Move prev forward
    prev = curr;
    // Move curr forward
    curr = next;
  }

  // prev is the new head
  return prev;
}`,
    python: `def reverse_linked_list(head):
    # prev starts as null (new tail)
    prev = None
    # curr starts at head
    curr = head

    while curr is not None:
        # Save the next node
        next_node = curr.next
        # Reverse the pointer
        curr.next = prev
        # Move prev forward
        prev = curr
        # Move curr forward
        curr = next_node

    # prev is the new head
    return prev`,
    java: `public ListNode reverseLinkedList(ListNode head) {
    // prev starts as null (new tail)
    ListNode prev = null;
    // curr starts at head
    ListNode curr = head;

    while (curr != null) {
        // Save the next node
        ListNode next = curr.next;
        // Reverse the pointer
        curr.next = prev;
        // Move prev forward
        prev = curr;
        // Move curr forward
        curr = next;
    }

    // prev is the new head
    return prev;
}`
  },
  steps: [
    {
      description: 'Linked list: 1 → 2 → 3 → 4. Initialize prev = null, curr = node 1.',
      highlightLines: { javascript: [2, 4], python: [2, 4], java: [2, 4] },
      state: {
        nodes: [
          { value: 'null', id: 'null' },
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' }
        ],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4']],
        highlights: { n1: '#00E5FF' },
        pointers: { prev: 'null', curr: 'n1' },
        type: 'singly'
      }
    },
    {
      description: 'Iteration 1: Save next = node 2. Reverse pointer: node 1.next = null. Move prev to node 1, curr to node 2.',
      highlightLines: { javascript: [8, 10, 12, 14], python: [8, 10, 12, 14], java: [8, 10, 12, 14] },
      state: {
        nodes: [
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' }
        ],
        links: [['n2', 'n3'], ['n3', 'n4']],
        highlights: { n1: '#10B981', n2: '#00E5FF' },
        pointers: { prev: 'n1', curr: 'n2' },
        type: 'singly'
      }
    },
    {
      description: 'Iteration 2: Save next = node 3. Reverse pointer: node 2.next = node 1. Move prev to node 2, curr to node 3.',
      highlightLines: { javascript: [8, 10, 12, 14], python: [8, 10, 12, 14], java: [8, 10, 12, 14] },
      state: {
        nodes: [
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' }
        ],
        links: [['n2', 'n1'], ['n3', 'n4']],
        highlights: { n1: '#10B981', n2: '#10B981', n3: '#00E5FF' },
        pointers: { prev: 'n2', curr: 'n3' },
        type: 'singly'
      }
    },
    {
      description: 'Iteration 3: Save next = node 4. Reverse pointer: node 3.next = node 2. Move prev to node 3, curr to node 4.',
      highlightLines: { javascript: [8, 10, 12, 14], python: [8, 10, 12, 14], java: [8, 10, 12, 14] },
      state: {
        nodes: [
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' }
        ],
        links: [['n2', 'n1'], ['n3', 'n2'], ['n4', 'n4']],
        highlights: { n1: '#10B981', n2: '#10B981', n3: '#10B981', n4: '#00E5FF' },
        pointers: { prev: 'n3', curr: 'n4' },
        type: 'singly'
      }
    },
    {
      description: 'Iteration 4: Save next = null. Reverse pointer: node 4.next = node 3. Move prev to node 4, curr = null.',
      highlightLines: { javascript: [8, 10, 12, 14], python: [8, 10, 12, 14], java: [8, 10, 12, 14] },
      state: {
        nodes: [
          { value: 1, id: 'n1' },
          { value: 2, id: 'n2' },
          { value: 3, id: 'n3' },
          { value: 4, id: 'n4' }
        ],
        links: [['n2', 'n1'], ['n3', 'n2'], ['n4', 'n3']],
        highlights: { n1: '#10B981', n2: '#10B981', n3: '#10B981', n4: '#10B981' },
        pointers: { prev: 'n4' },
        type: 'singly'
      }
    },
    {
      description: 'curr is null → loop ends. Return prev (node 4) as the new head. Reversed list: 4 → 3 → 2 → 1.',
      highlightLines: { javascript: [17], python: [17], java: [17] },
      state: {
        nodes: [
          { value: 4, id: 'n4' },
          { value: 3, id: 'n3' },
          { value: 2, id: 'n2' },
          { value: 1, id: 'n1' }
        ],
        links: [['n4', 'n3'], ['n3', 'n2'], ['n2', 'n1']],
        highlights: { n4: '#10B981', n3: '#10B981', n2: '#10B981', n1: '#10B981' },
        pointers: { 'head (prev)': 'n4' },
        type: 'singly'
      }
    }
  ]
});

// ============================================================================
// 6. BREADTH-FIRST SEARCH (BFS) ON A GRAPH
// ============================================================================
window.algorithmRegistry.push({
  id: 'bfs',
  name: 'Breadth-First Search (BFS)',
  category: 'Graph',
  description: 'BFS explores a graph level by level using a queue. Starting from a source node, it visits all neighbors before moving to the next level. BFS finds the shortest path in unweighted graphs and runs in O(V + E) time.',
  timeComplexity: 'O(V + E)',
  spaceComplexity: 'O(V)',
  visualizationType: 'graph',
  code: {
    javascript: `function bfs(graph, start) {
  // Track visited nodes
  const visited = new Set();
  // Initialize queue with start node
  const queue = [start];
  // Mark start as visited
  visited.add(start);
  // Store traversal order
  const result = [];

  while (queue.length > 0) {
    // Dequeue the front node
    const node = queue.shift();
    // Process the node
    result.push(node);

    // Visit all unvisited neighbors
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return result;
}`,
    python: `from collections import deque

def bfs(graph, start):
    # Track visited nodes
    visited = set()
    # Initialize queue with start node
    queue = deque([start])
    # Mark start as visited
    visited.add(start)
    # Store traversal order
    result = []

    while queue:
        # Dequeue the front node
        node = queue.popleft()
        # Process the node
        result.append(node)

        # Visit all unvisited neighbors
        for neighbor in graph[node]:
            if neighbor not in visited:
                visited.add(neighbor)
                queue.append(neighbor)

    return result`,
    java: `public List<Integer> bfs(Map<Integer, List<Integer>> graph, int start) {
    // Track visited nodes
    Set<Integer> visited = new HashSet<>();
    // Initialize queue with start node
    Queue<Integer> queue = new LinkedList<>();
    queue.offer(start);
    // Mark start as visited
    visited.add(start);
    // Store traversal order
    List<Integer> result = new ArrayList<>();

    while (!queue.isEmpty()) {
        // Dequeue the front node
        int node = queue.poll();
        // Process the node
        result.add(node);

        // Visit all unvisited neighbors
        for (int neighbor : graph.get(node)) {
            if (!visited.contains(neighbor)) {
                visited.add(neighbor);
                queue.offer(neighbor);
            }
        }
    }

    return result;
}`
  },
  steps: [
    {
      description: 'Graph with 6 nodes (0-5). Edges: 0-1, 0-2, 1-3, 2-4, 3-5, 4-5. Start BFS from node 0.',
      highlightLines: { javascript: [1], python: [3], java: [1] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: {},
        edgeHighlights: {},
        visited: []
      }
    },
    {
      description: 'Mark node 0 as visited and add to queue. Queue: [0]. Visited: {0}.',
      highlightLines: { javascript: [4, 6], python: [7, 9], java: [5, 7] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#00E5FF' },
        edgeHighlights: {},
        visited: ['0']
      }
    },
    {
      description: 'Dequeue node 0. Process it → result: [0]. Visit neighbors 1 and 2: mark visited, add to queue. Queue: [1, 2].',
      highlightLines: { javascript: [12, 14, 17, 18, 19, 20], python: [15, 17, 20, 21, 22, 23], java: [13, 15, 18, 19, 20, 21] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#F59E0B', '2': '#F59E0B' },
        edgeHighlights: { '0-1': '#00E5FF', '0-2': '#00E5FF' },
        visited: ['0', '1', '2']
      }
    },
    {
      description: 'Dequeue node 1. Process it → result: [0, 1]. Visit neighbor 3 (0 already visited). Queue: [2, 3].',
      highlightLines: { javascript: [12, 14, 17, 18, 19, 20], python: [15, 17, 20, 21, 22, 23], java: [13, 15, 18, 19, 20, 21] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#F59E0B', '3': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#00E5FF' },
        visited: ['0', '1', '2', '3']
      }
    },
    {
      description: 'Dequeue node 2. Process it → result: [0, 1, 2]. Visit neighbor 4 (0 already visited). Queue: [3, 4].',
      highlightLines: { javascript: [12, 14, 17, 18, 19, 20], python: [15, 17, 20, 21, 22, 23], java: [13, 15, 18, 19, 20, 21] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#10B981', '3': '#F59E0B', '4': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#10B981', '2-4': '#00E5FF' },
        visited: ['0', '1', '2', '3', '4']
      }
    },
    {
      description: 'Dequeue node 3. Process it → result: [0, 1, 2, 3]. Visit neighbor 5 (1 already visited). Queue: [4, 5].',
      highlightLines: { javascript: [12, 14, 17, 18, 19, 20], python: [15, 17, 20, 21, 22, 23], java: [13, 15, 18, 19, 20, 21] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#10B981', '3': '#10B981', '4': '#F59E0B', '5': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#10B981', '2-4': '#10B981', '3-5': '#00E5FF' },
        visited: ['0', '1', '2', '3', '4', '5']
      }
    },
    {
      description: 'Dequeue node 4. Process it → result: [0, 1, 2, 3, 4]. Neighbor 5 already visited. Queue: [5].',
      highlightLines: { javascript: [12, 14, 17, 18], python: [15, 17, 20, 21], java: [13, 15, 18, 19] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#10B981', '3': '#10B981', '4': '#10B981', '5': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#10B981', '2-4': '#10B981', '3-5': '#10B981' },
        visited: ['0', '1', '2', '3', '4', '5']
      }
    },
    {
      description: 'Dequeue node 5. Process it → result: [0, 1, 2, 3, 4, 5]. No unvisited neighbors. Queue empty → BFS complete!',
      highlightLines: { javascript: [12, 14, 24], python: [15, 17, 25], java: [13, 15, 25] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#10B981', '3': '#10B981', '4': '#10B981', '5': '#10B981' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#10B981', '2-4': '#10B981', '3-5': '#10B981', '4-5': '#10B981' },
        visited: ['0', '1', '2', '3', '4', '5']
      }
    }
  ]
});

// ============================================================================
// 7. DEPTH-FIRST SEARCH (DFS) ON A GRAPH
// ============================================================================
window.algorithmRegistry.push({
  id: 'dfs',
  name: 'Depth-First Search (DFS)',
  category: 'Graph',
  description: 'DFS explores a graph by going as deep as possible along each branch before backtracking. It uses a stack (or recursion) and is useful for topological sorting, cycle detection, and path finding. Runs in O(V + E) time.',
  timeComplexity: 'O(V + E)',
  spaceComplexity: 'O(V)',
  visualizationType: 'graph',
  code: {
    javascript: `function dfs(graph, start) {
  // Track visited nodes
  const visited = new Set();
  // Store traversal order
  const result = [];

  // Recursive helper function
  function dfsHelper(node) {
    // Mark current node as visited
    visited.add(node);
    // Process the node
    result.push(node);

    // Recurse on each unvisited neighbor
    for (const neighbor of graph[node]) {
      if (!visited.has(neighbor)) {
        dfsHelper(neighbor);
      }
    }
  }

  // Start DFS from the start node
  dfsHelper(start);
  return result;
}`,
    python: `def dfs(graph, start):
    # Track visited nodes
    visited = set()
    # Store traversal order
    result = []

    # Recursive helper function
    def dfs_helper(node):
        # Mark current node as visited
        visited.add(node)
        # Process the node
        result.append(node)

        # Recurse on each unvisited neighbor
        for neighbor in graph[node]:
            if neighbor not in visited:
                dfs_helper(neighbor)

    # Start DFS from the start node
    dfs_helper(start)
    return result`,
    java: `public List<Integer> dfs(Map<Integer, List<Integer>> graph, int start) {
    // Track visited nodes
    Set<Integer> visited = new HashSet<>();
    // Store traversal order
    List<Integer> result = new ArrayList<>();

    // Start DFS from the start node
    dfsHelper(graph, start, visited, result);
    return result;
}

// Recursive helper function
private void dfsHelper(Map<Integer, List<Integer>> graph,
                        int node, Set<Integer> visited,
                        List<Integer> result) {
    // Mark current node as visited
    visited.add(node);
    // Process the node
    result.add(node);

    // Recurse on each unvisited neighbor
    for (int neighbor : graph.get(node)) {
        if (!visited.contains(neighbor)) {
            dfsHelper(graph, neighbor, visited, result);
        }
    }
}`
  },
  steps: [
    {
      description: 'Graph with 6 nodes (0-5). Edges: 0-1, 0-2, 1-3, 2-4, 3-5, 4-5. Start DFS from node 0.',
      highlightLines: { javascript: [1], python: [1], java: [1] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: {},
        edgeHighlights: {},
        visited: []
      }
    },
    {
      description: 'Call dfsHelper(0). Mark node 0 as visited. Result: [0]. Recurse into first neighbor: node 1.',
      highlightLines: { javascript: [9, 11, 15], python: [9, 11, 14], java: [16, 18, 21] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#F59E0B' },
        edgeHighlights: { '0-1': '#00E5FF' },
        visited: ['0']
      }
    },
    {
      description: 'Call dfsHelper(1). Mark node 1 as visited. Result: [0, 1]. Recurse into neighbor 3 (0 already visited).',
      highlightLines: { javascript: [9, 11, 15, 16, 17], python: [9, 11, 14, 15, 16], java: [16, 18, 21, 22, 23] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '3': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '1-3': '#00E5FF' },
        visited: ['0', '1']
      }
    },
    {
      description: 'Call dfsHelper(3). Mark node 3 as visited. Result: [0, 1, 3]. Recurse into neighbor 5 (1 already visited).',
      highlightLines: { javascript: [9, 11, 15, 16, 17], python: [9, 11, 14, 15, 16], java: [16, 18, 21, 22, 23] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '3': '#10B981', '5': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '1-3': '#10B981', '3-5': '#00E5FF' },
        visited: ['0', '1', '3']
      }
    },
    {
      description: 'Call dfsHelper(5). Mark node 5 as visited. Result: [0, 1, 3, 5]. Neighbors 3 and 4: 3 visited, 4 not visited. Recurse into 4.',
      highlightLines: { javascript: [9, 11, 15, 16, 17], python: [9, 11, 14, 15, 16], java: [16, 18, 21, 22, 23] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '3': '#10B981', '5': '#10B981', '4': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '1-3': '#10B981', '3-5': '#10B981', '4-5': '#00E5FF' },
        visited: ['0', '1', '3', '5']
      }
    },
    {
      description: 'Call dfsHelper(4). Mark node 4 as visited. Result: [0, 1, 3, 5, 4]. Neighbors 2 and 5: 5 visited, recurse into 2.',
      highlightLines: { javascript: [9, 11, 15, 16, 17], python: [9, 11, 14, 15, 16], java: [16, 18, 21, 22, 23] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '3': '#10B981', '5': '#10B981', '4': '#10B981', '2': '#F59E0B' },
        edgeHighlights: { '0-1': '#10B981', '1-3': '#10B981', '3-5': '#10B981', '4-5': '#10B981', '2-4': '#00E5FF' },
        visited: ['0', '1', '3', '5', '4']
      }
    },
    {
      description: 'Call dfsHelper(2). Mark node 2 as visited. Result: [0, 1, 3, 5, 4, 2]. All neighbors visited. Backtrack.',
      highlightLines: { javascript: [9, 11], python: [9, 11], java: [16, 18] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#10B981', '3': '#10B981', '4': '#10B981', '5': '#10B981' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#10B981', '2-4': '#10B981', '3-5': '#10B981', '4-5': '#10B981' },
        visited: ['0', '1', '3', '5', '4', '2']
      }
    },
    {
      description: 'All recursive calls return. DFS complete! Traversal order: [0, 1, 3, 5, 4, 2]. Notice DFS went deep first.',
      highlightLines: { javascript: [23], python: [20], java: [9] },
      state: {
        nodes: [
          { id: '0', label: '0' },
          { id: '1', label: '1' },
          { id: '2', label: '2' },
          { id: '3', label: '3' },
          { id: '4', label: '4' },
          { id: '5', label: '5' }
        ],
        edges: [
          { from: '0', to: '1' },
          { from: '0', to: '2' },
          { from: '1', to: '3' },
          { from: '2', to: '4' },
          { from: '3', to: '5' },
          { from: '4', to: '5' }
        ],
        highlights: { '0': '#10B981', '1': '#10B981', '2': '#10B981', '3': '#10B981', '4': '#10B981', '5': '#10B981' },
        edgeHighlights: { '0-1': '#10B981', '0-2': '#10B981', '1-3': '#10B981', '2-4': '#10B981', '3-5': '#10B981', '4-5': '#10B981' },
        visited: ['0', '1', '3', '5', '4', '2']
      }
    }
  ]
});

// ============================================================================
// 8. FLOOD FILL — Matrix / Grid Traversal
// ============================================================================
window.algorithmRegistry.push({
  id: 'flood-fill',
  name: 'Matrix / Grid Traversal (Flood Fill)',
  category: 'Graph',
  description: 'Flood Fill explores connected cells in a grid starting from a given position, changing their color/value. It uses DFS or BFS to visit all reachable cells with the same original color. Used in paint-bucket tools and island-counting problems.',
  timeComplexity: 'O(m × n)',
  spaceComplexity: 'O(m × n)',
  visualizationType: 'matrix',
  code: {
    javascript: `function floodFill(image, sr, sc, newColor) {
  const oldColor = image[sr][sc];
  // If old color equals new, no work needed
  if (oldColor === newColor) return image;

  const rows = image.length;
  const cols = image[0].length;

  // DFS helper to fill connected cells
  function dfs(r, c) {
    // Check bounds and color match
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (image[r][c] !== oldColor) return;

    // Fill current cell with new color
    image[r][c] = newColor;

    // Recurse in all 4 directions
    dfs(r + 1, c);  // down
    dfs(r - 1, c);  // up
    dfs(r, c + 1);  // right
    dfs(r, c - 1);  // left
  }

  // Start DFS from (sr, sc)
  dfs(sr, sc);
  return image;
}`,
    python: `def flood_fill(image, sr, sc, new_color):
    old_color = image[sr][sc]
    # If old color equals new, no work needed
    if old_color == new_color:
        return image

    rows = len(image)
    cols = len(image[0])

    # DFS helper to fill connected cells
    def dfs(r, c):
        # Check bounds and color match
        if r < 0 or r >= rows or c < 0 or c >= cols:
            return
        if image[r][c] != old_color:
            return

        # Fill current cell with new color
        image[r][c] = new_color

        # Recurse in all 4 directions
        dfs(r + 1, c)  # down
        dfs(r - 1, c)  # up
        dfs(r, c + 1)  # right
        dfs(r, c - 1)  # left

    # Start DFS from (sr, sc)
    dfs(sr, sc)
    return image`,
    java: `public int[][] floodFill(int[][] image, int sr, int sc, int newColor) {
    int oldColor = image[sr][sc];
    // If old color equals new, no work needed
    if (oldColor == newColor) return image;

    int rows = image.length;
    int cols = image[0].length;

    // Start DFS from (sr, sc)
    dfs(image, sr, sc, oldColor, newColor, rows, cols);
    return image;
}

// DFS helper to fill connected cells
private void dfs(int[][] image, int r, int c,
                  int oldColor, int newColor,
                  int rows, int cols) {
    // Check bounds and color match
    if (r < 0 || r >= rows || c < 0 || c >= cols) return;
    if (image[r][c] != oldColor) return;

    // Fill current cell with new color
    image[r][c] = newColor;

    // Recurse in all 4 directions
    dfs(image, r + 1, c, oldColor, newColor, rows, cols);
    dfs(image, r - 1, c, oldColor, newColor, rows, cols);
    dfs(image, r, c + 1, oldColor, newColor, rows, cols);
    dfs(image, r, c - 1, oldColor, newColor, rows, cols);
}`
  },
  steps: [
    {
      description: 'Initial 5×5 grid. Value 1 = paintable (same color region), 0 = boundary. Start flood fill at (1,1) changing 1→2.',
      highlightLines: { javascript: [1, 2], python: [1, 2], java: [1, 2] },
      state: {
        grid: [
          [1, 1, 1, 0, 0],
          [1, 1, 0, 0, 0],
          [1, 0, 1, 1, 0],
          [0, 0, 1, 1, 1],
          [0, 0, 0, 1, 1]
        ],
        highlights: { '1_1': '#00E5FF' },
        current: { row: 1, col: 1 }
      }
    },
    {
      description: 'DFS at (1,1): oldColor=1. Fill (1,1) with newColor=2. Then recurse down to (2,1).',
      highlightLines: { javascript: [16, 19], python: [19, 22], java: [23, 26] },
      state: {
        grid: [
          [1, 1, 1, 0, 0],
          [1, 2, 0, 0, 0],
          [1, 0, 1, 1, 0],
          [0, 0, 1, 1, 1],
          [0, 0, 0, 1, 1]
        ],
        highlights: { '1_1': '#10B981', '2_1': '#F59E0B' },
        current: { row: 2, col: 1 }
      }
    },
    {
      description: 'DFS at (2,1): image[2][1]=0 ≠ oldColor(1) → return (boundary). Backtrack. Try up from (1,1): go to (0,1).',
      highlightLines: { javascript: [13], python: [16], java: [20] },
      state: {
        grid: [
          [1, 1, 1, 0, 0],
          [1, 2, 0, 0, 0],
          [1, 0, 1, 1, 0],
          [0, 0, 1, 1, 1],
          [0, 0, 0, 1, 1]
        ],
        highlights: { '1_1': '#10B981', '2_1': '#EF4444', '0_1': '#F59E0B' },
        current: { row: 0, col: 1 }
      }
    },
    {
      description: 'DFS at (0,1): Fill with 2. Recurse down→(1,1) already 2, skip. Up→out of bounds. Right→(0,2). Left→(0,0).',
      highlightLines: { javascript: [16, 19, 20, 21, 22], python: [19, 22, 23, 24, 25], java: [23, 26, 27, 28, 29] },
      state: {
        grid: [
          [1, 2, 1, 0, 0],
          [1, 2, 0, 0, 0],
          [1, 0, 1, 1, 0],
          [0, 0, 1, 1, 1],
          [0, 0, 0, 1, 1]
        ],
        highlights: { '0_1': '#10B981', '1_1': '#10B981', '0_2': '#F59E0B', '0_0': '#F59E0B' },
        current: { row: 0, col: 1 }
      }
    },
    {
      description: 'DFS at (0,2): Fill with 2. Recurse: right→(0,3)=0 skip. DFS at (0,0): Fill with 2. Recurse: left→out of bounds.',
      highlightLines: { javascript: [16, 12, 13], python: [19, 13, 16], java: [23, 19, 20] },
      state: {
        grid: [
          [2, 2, 2, 0, 0],
          [1, 2, 0, 0, 0],
          [1, 0, 1, 1, 0],
          [0, 0, 1, 1, 1],
          [0, 0, 0, 1, 1]
        ],
        highlights: { '0_0': '#10B981', '0_1': '#10B981', '0_2': '#10B981', '1_1': '#10B981' },
        current: { row: 0, col: 0 }
      }
    },
    {
      description: 'From (0,0), recurse down to (1,0): Fill with 2. From (1,0), recurse down to (2,0): Fill with 2.',
      highlightLines: { javascript: [16, 19], python: [19, 22], java: [23, 26] },
      state: {
        grid: [
          [2, 2, 2, 0, 0],
          [2, 2, 0, 0, 0],
          [2, 0, 1, 1, 0],
          [0, 0, 1, 1, 1],
          [0, 0, 0, 1, 1]
        ],
        highlights: { '0_0': '#10B981', '0_1': '#10B981', '0_2': '#10B981', '1_0': '#10B981', '1_1': '#10B981', '2_0': '#10B981' },
        current: { row: 2, col: 0 }
      }
    },
    {
      description: 'From (2,0), all neighbors are either 0 or out of bounds or already filled. Backtrack all the way up.',
      highlightLines: { javascript: [12, 13], python: [13, 16], java: [19, 20] },
      state: {
        grid: [
          [2, 2, 2, 0, 0],
          [2, 2, 0, 0, 0],
          [2, 0, 1, 1, 0],
          [0, 0, 1, 1, 1],
          [0, 0, 0, 1, 1]
        ],
        highlights: { '0_0': '#10B981', '0_1': '#10B981', '0_2': '#10B981', '1_0': '#10B981', '1_1': '#10B981', '2_0': '#10B981' },
        current: { row: 2, col: 0 }
      }
    },
    {
      description: 'Flood fill complete! All cells connected to (1,1) with value 1 have been changed to 2. The 0-boundaries blocked the fill from spreading to the bottom-right region.',
      highlightLines: { javascript: [26, 27], python: [29, 30], java: [10, 11] },
      state: {
        grid: [
          [2, 2, 2, 0, 0],
          [2, 2, 0, 0, 0],
          [2, 0, 1, 1, 0],
          [0, 0, 1, 1, 1],
          [0, 0, 0, 1, 1]
        ],
        highlights: { '0_0': '#10B981', '0_1': '#10B981', '0_2': '#10B981', '1_0': '#10B981', '1_1': '#10B981', '2_0': '#10B981' },
        current: null
      }
    }
  ]
});
