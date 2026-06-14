window.algorithmRegistry = window.algorithmRegistry || [];

// ============================================================
// 1. Array / String Manipulation — Rotate Array by K Positions
// ============================================================
window.algorithmRegistry.push({
  id: 'array-string',
  name: 'Rotate Array by K Positions',
  category: 'Array / String',
  description: 'Rotates an array to the right by k positions using the three-reversal technique. This in-place O(n) approach first reverses the entire array, then reverses the first k elements, and finally reverses the remaining elements.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(1)',
  visualizationType: 'array',
  code: {
    javascript: `function rotateArray(nums, k) {
  // Handle k greater than array length
  k = k % nums.length;
  // If k is 0, no rotation needed
  if (k === 0) return nums;
  // Step 1: Reverse the entire array
  reverse(nums, 0, nums.length - 1);
  // Step 2: Reverse first k elements
  reverse(nums, 0, k - 1);
  // Step 3: Reverse remaining elements
  reverse(nums, k, nums.length - 1);
  return nums;
}

function reverse(arr, left, right) {
  // Swap elements from both ends moving inward
  while (left < right) {
    // Swap arr[left] and arr[right]
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    // Move pointers inward
    left++;
    right--;
  }
}

// Example: rotate [1,2,3,4,5,6,7] by k=3
rotateArray([1, 2, 3, 4, 5, 6, 7], 3);
// Result: [5, 6, 7, 1, 2, 3, 4]`,
    python: `def rotate_array(nums, k):
    # Handle k greater than array length
    k = k % len(nums)
    # If k is 0, no rotation needed
    if k == 0:
        return nums
    # Step 1: Reverse the entire array
    reverse(nums, 0, len(nums) - 1)
    # Step 2: Reverse first k elements
    reverse(nums, 0, k - 1)
    # Step 3: Reverse remaining elements
    reverse(nums, k, len(nums) - 1)
    return nums

def reverse(arr, left, right):
    # Swap elements from both ends moving inward
    while left < right:
        # Swap arr[left] and arr[right]
        arr[left], arr[right] = arr[right], arr[left]
        # Move pointers inward
        left += 1
        right -= 1

# Example: rotate [1,2,3,4,5,6,7] by k=3
rotate_array([1, 2, 3, 4, 5, 6, 7], 3)
# Result: [5, 6, 7, 1, 2, 3, 4]`,
    java: `public int[] rotateArray(int[] nums, int k) {
    // Handle k greater than array length
    k = k % nums.length;
    // If k is 0, no rotation needed
    if (k == 0) return nums;
    // Step 1: Reverse the entire array
    reverse(nums, 0, nums.length - 1);
    // Step 2: Reverse first k elements
    reverse(nums, 0, k - 1);
    // Step 3: Reverse remaining elements
    reverse(nums, k, nums.length - 1);
    return nums;
}

private void reverse(int[] arr, int left, int right) {
    // Swap elements from both ends moving inward
    while (left < right) {
        // Swap arr[left] and arr[right]
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        // Move pointers inward
        left++;
        right--;
    }
}`
  },
  steps: [
    {
      description: 'Start with array [1,2,3,4,5,6,7] and k=3. We normalize k = 3 % 7 = 3. The goal is to move the last 3 elements to the front.',
      highlightLines: { javascript: [1, 2, 3], python: [1, 2, 3], java: [1, 2, 3] },
      state: {
        array: [1, 2, 3, 4, 5, 6, 7],
        highlights: {},
        pointers: { k: 3 },
        labels: { 0: 'start', 6: 'end' }
      }
    },
    {
      description: 'Step 1: Reverse the entire array. We call reverse(nums, 0, 6). Start by swapping elements at left=0 and right=6.',
      highlightLines: { javascript: [5, 6, 15, 16, 17, 18, 19], python: [7, 8, 15, 16, 17], java: [5, 6, 14, 15, 16, 17, 18] },
      state: {
        array: [1, 2, 3, 4, 5, 6, 7],
        highlights: { 0: '#EF4444', 6: '#EF4444' },
        pointers: { left: 0, right: 6 },
        labels: { 0: 'swap', 6: 'swap' }
      }
    },
    {
      description: 'Full reverse complete: [1,2,3,4,5,6,7] → [7,6,5,4,3,2,1]. The entire array is now reversed.',
      highlightLines: { javascript: [5, 6], python: [7, 8], java: [5, 6] },
      state: {
        array: [7, 6, 5, 4, 3, 2, 1],
        highlights: { 0: '#F59E0B', 1: '#F59E0B', 2: '#F59E0B', 3: '#F59E0B', 4: '#F59E0B', 5: '#F59E0B', 6: '#F59E0B' },
        pointers: {},
        labels: {}
      }
    },
    {
      description: 'Step 2: Reverse the first k=3 elements (indices 0 to 2). Swap elements at left=0 and right=2.',
      highlightLines: { javascript: [7, 8], python: [9, 10], java: [7, 8] },
      state: {
        array: [7, 6, 5, 4, 3, 2, 1],
        highlights: { 0: '#EF4444', 2: '#EF4444' },
        pointers: { left: 0, right: 2 },
        labels: { 0: 'swap', 2: 'swap' }
      }
    },
    {
      description: 'First k elements reversed: [7,6,5] → [5,6,7]. These are now in their correct final positions!',
      highlightLines: { javascript: [7, 8], python: [9, 10], java: [7, 8] },
      state: {
        array: [5, 6, 7, 4, 3, 2, 1],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981' },
        pointers: {},
        labels: { 0: '✓', 1: '✓', 2: '✓' }
      }
    },
    {
      description: 'Step 3: Reverse the remaining elements from index k=3 to end (index 6). Swap elements at left=3 and right=6.',
      highlightLines: { javascript: [9, 10], python: [11, 12], java: [9, 10] },
      state: {
        array: [5, 6, 7, 4, 3, 2, 1],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981', 3: '#EF4444', 6: '#EF4444' },
        pointers: { left: 3, right: 6 },
        labels: { 3: 'swap', 6: 'swap' }
      }
    },
    {
      description: 'Continue reversing: swap indices 4 and 5.',
      highlightLines: { javascript: [17, 18, 19, 20, 21, 22], python: [17, 18, 19], java: [16, 17, 18, 19, 20, 21] },
      state: {
        array: [5, 6, 7, 1, 3, 2, 4],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981', 3: '#10B981', 4: '#EF4444', 5: '#EF4444', 6: '#10B981' },
        pointers: { left: 4, right: 5 },
        labels: { 4: 'swap', 5: 'swap' }
      }
    },
    {
      description: 'Rotation complete! [1,2,3,4,5,6,7] rotated right by 3 gives [5,6,7,1,2,3,4]. The three-reversal trick runs in O(n) time and O(1) space.',
      highlightLines: { javascript: [11], python: [13], java: [11] },
      state: {
        array: [5, 6, 7, 1, 2, 3, 4],
        highlights: { 0: '#10B981', 1: '#10B981', 2: '#10B981', 3: '#10B981', 4: '#10B981', 5: '#10B981', 6: '#10B981' },
        pointers: {},
        labels: { 0: '✓', 1: '✓', 2: '✓', 3: '✓', 4: '✓', 5: '✓', 6: '✓' }
      }
    }
  ]
});

// ============================================================
// 2. Singly Linked List — Insert and Traverse
// ============================================================
window.algorithmRegistry.push({
  id: 'singly-linked-list',
  name: 'Singly Linked List — Insert & Traverse',
  category: 'Linked List',
  description: 'A singly linked list stores elements in nodes where each node points to the next. This demonstrates appending nodes to the tail and traversing the list to print all values. It is the foundation for many linked list interview problems.',
  timeComplexity: 'O(n) for traversal, O(1) for insert at head',
  spaceComplexity: 'O(n)',
  visualizationType: 'linked-list',
  code: {
    javascript: `class ListNode {
  constructor(val) {
    this.val = val;   // Store the value
    this.next = null; // Pointer to next node
  }
}

function buildAndTraverse() {
  // Create the head node with value 1
  let head = new ListNode(1);
  // Create second node and link it
  let second = new ListNode(2);
  head.next = second;
  // Create third node and link it
  let third = new ListNode(3);
  second.next = third;
  // Append a new node with value 4
  let newNode = new ListNode(4);
  third.next = newNode;
  // Traverse and print all values
  let current = head;
  while (current !== null) {
    console.log(current.val);
    current = current.next;
  }
  return head;
}

buildAndTraverse();
// Output: 1 -> 2 -> 3 -> 4`,
    python: `class ListNode:
    def __init__(self, val):
        self.val = val     # Store the value
        self.next = None   # Pointer to next node

def build_and_traverse():
    # Create the head node with value 1
    head = ListNode(1)
    # Create second node and link it
    second = ListNode(2)
    head.next = second
    # Create third node and link it
    third = ListNode(3)
    second.next = third
    # Append a new node with value 4
    new_node = ListNode(4)
    third.next = new_node
    # Traverse and print all values
    current = head
    while current is not None:
        print(current.val)
        current = current.next
    return head

build_and_traverse()
# Output: 1 -> 2 -> 3 -> 4`,
    java: `class ListNode {
    int val;
    ListNode next;
    ListNode(int val) {
        this.val = val;   // Store the value
        this.next = null; // Pointer to next node
    }
}

public ListNode buildAndTraverse() {
    // Create the head node with value 1
    ListNode head = new ListNode(1);
    // Create second node and link it
    ListNode second = new ListNode(2);
    head.next = second;
    // Create third node and link it
    ListNode third = new ListNode(3);
    second.next = third;
    // Append a new node with value 4
    ListNode newNode = new ListNode(4);
    third.next = newNode;
    // Traverse and print all values
    ListNode current = head;
    while (current != null) {
        System.out.println(current.val);
        current = current.next;
    }
    return head;
}`
  },
  steps: [
    {
      description: 'Create the head node with value 1. This is the first node in our singly linked list.',
      highlightLines: { javascript: [9, 10], python: [7, 8], java: [11, 12] },
      state: {
        nodes: [{ value: 1, id: 'n1' }],
        links: [],
        highlights: { n1: '#00E5FF' },
        pointers: { head: 'n1' },
        type: 'singly'
      }
    },
    {
      description: 'Create a second node with value 2 and link head.next to it. Now we have 1 → 2.',
      highlightLines: { javascript: [11, 12, 13], python: [9, 10, 11], java: [13, 14, 15] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }],
        links: [['n1', 'n2']],
        highlights: { n1: '#10B981', n2: '#00E5FF' },
        pointers: { head: 'n1', second: 'n2' },
        type: 'singly'
      }
    },
    {
      description: 'Create a third node with value 3 and link second.next to it. List is now 1 → 2 → 3.',
      highlightLines: { javascript: [14, 15, 16], python: [12, 13, 14], java: [16, 17, 18] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }],
        links: [['n1', 'n2'], ['n2', 'n3']],
        highlights: { n1: '#10B981', n2: '#10B981', n3: '#00E5FF' },
        pointers: { head: 'n1', third: 'n3' },
        type: 'singly'
      }
    },
    {
      description: 'Append a new node with value 4 at the tail. Link third.next to it. List is now 1 → 2 → 3 → 4.',
      highlightLines: { javascript: [17, 18, 19], python: [15, 16, 17], java: [19, 20, 21] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4']],
        highlights: { n1: '#10B981', n2: '#10B981', n3: '#10B981', n4: '#00E5FF' },
        pointers: { head: 'n1', newNode: 'n4' },
        type: 'singly'
      }
    },
    {
      description: 'Begin traversal. Set current = head (node 1). We will visit every node by following next pointers.',
      highlightLines: { javascript: [20, 21], python: [18, 19], java: [22, 23] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4']],
        highlights: { n1: '#00E5FF' },
        pointers: { head: 'n1', current: 'n1' },
        type: 'singly'
      }
    },
    {
      description: 'Visit node 1 (print its value). Move current to the next node (node 2).',
      highlightLines: { javascript: [22, 23], python: [20, 21], java: [24, 25] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4']],
        highlights: { n1: '#10B981', n2: '#00E5FF' },
        pointers: { head: 'n1', current: 'n2' },
        type: 'singly'
      }
    },
    {
      description: 'Visit node 2, then node 3. Move current forward each time.',
      highlightLines: { javascript: [22, 23], python: [20, 21], java: [24, 25] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4']],
        highlights: { n1: '#10B981', n2: '#10B981', n3: '#10B981', n4: '#00E5FF' },
        pointers: { head: 'n1', current: 'n4' },
        type: 'singly'
      }
    },
    {
      description: 'Visit node 4 (the last node). current.next is null, so the while loop ends. Traversal complete! Output: 1, 2, 3, 4.',
      highlightLines: { javascript: [22, 23, 24, 25], python: [20, 21, 22, 23], java: [24, 25, 26, 27] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4']],
        highlights: { n1: '#10B981', n2: '#10B981', n3: '#10B981', n4: '#10B981' },
        pointers: { head: 'n1' },
        type: 'singly'
      }
    }
  ]
});

// ============================================================
// 3. Doubly Linked List — Insert Node
// ============================================================
window.algorithmRegistry.push({
  id: 'doubly-linked-list',
  name: 'Doubly Linked List — Insert Node',
  category: 'Linked List',
  description: 'A doubly linked list has nodes with both next and prev pointers, allowing traversal in both directions. This demonstrates inserting a new node at a specific position, which requires updating four pointers (prev and next on both the new node and its neighbors).',
  timeComplexity: 'O(n) to find position, O(1) to insert',
  spaceComplexity: 'O(n)',
  visualizationType: 'linked-list',
  code: {
    javascript: `class DLLNode {
  constructor(val) {
    this.val = val;    // Store the value
    this.next = null;  // Pointer to next node
    this.prev = null;  // Pointer to previous node
  }
}

function insertAtPosition(head, val, position) {
  // Create the new node to insert
  let newNode = new DLLNode(val);
  // Special case: insert at head (position 0)
  if (position === 0) {
    newNode.next = head;     // New node points forward
    if (head) head.prev = newNode; // Old head points back
    return newNode;          // New node is the new head
  }
  // Traverse to the node before the target position
  let current = head;
  for (let i = 0; i < position - 1 && current; i++) {
    current = current.next;
  }
  // Insert newNode after current
  newNode.next = current.next;  // New node points forward
  newNode.prev = current;       // New node points backward
  if (current.next) {
    current.next.prev = newNode; // Next node points back to new
  }
  current.next = newNode;       // Current points forward to new
  return head;
}

// Build list: 1 <-> 2 <-> 4
// Insert 3 at position 2
// Result: 1 <-> 2 <-> 3 <-> 4`,
    python: `class DLLNode:
    def __init__(self, val):
        self.val = val      # Store the value
        self.next = None    # Pointer to next node
        self.prev = None    # Pointer to previous node

def insert_at_position(head, val, position):
    # Create the new node to insert
    new_node = DLLNode(val)
    # Special case: insert at head (position 0)
    if position == 0:
        new_node.next = head       # New node points forward
        if head:
            head.prev = new_node   # Old head points back
        return new_node            # New node is the new head
    # Traverse to the node before the target position
    current = head
    for i in range(position - 1):
        if current is None:
            break
        current = current.next
    # Insert new_node after current
    new_node.next = current.next    # New node points forward
    new_node.prev = current         # New node points backward
    if current.next:
        current.next.prev = new_node # Next node points back
    current.next = new_node          # Current points forward
    return head

# Build list: 1 <-> 2 <-> 4
# Insert 3 at position 2
# Result: 1 <-> 2 <-> 3 <-> 4`,
    java: `class DLLNode {
    int val;
    DLLNode next, prev;
    DLLNode(int val) {
        this.val = val;     // Store the value
        this.next = null;   // Pointer to next node
        this.prev = null;   // Pointer to previous node
    }
}

public DLLNode insertAtPosition(DLLNode head, int val, int pos) {
    // Create the new node to insert
    DLLNode newNode = new DLLNode(val);
    // Special case: insert at head (position 0)
    if (pos == 0) {
        newNode.next = head;      // New node points forward
        if (head != null) head.prev = newNode; // Old head back
        return newNode;           // New node is the new head
    }
    // Traverse to the node before the target position
    DLLNode current = head;
    for (int i = 0; i < pos - 1 && current != null; i++) {
        current = current.next;
    }
    // Insert newNode after current
    newNode.next = current.next;   // New node points forward
    newNode.prev = current;        // New node points backward
    if (current.next != null) {
        current.next.prev = newNode; // Next node points back
    }
    current.next = newNode;        // Current points forward
    return head;
}`
  },
  steps: [
    {
      description: 'Start with doubly linked list: 1 ↔ 2 ↔ 4. We want to insert value 3 at position 2 (between nodes 2 and 4).',
      highlightLines: { javascript: [9, 10, 11], python: [7, 8, 9], java: [10, 11, 12] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n1'], ['n2', 'n4'], ['n4', 'n2']],
        highlights: {},
        pointers: { head: 'n1' },
        type: 'doubly'
      }
    },
    {
      description: 'Create a new node with value 3. Position is 2 (not 0), so we skip the head-insertion case.',
      highlightLines: { javascript: [10, 11, 12, 13], python: [8, 9, 10, 11], java: [11, 12, 13, 14] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 4, id: 'n4' }, { value: 3, id: 'n3' }],
        links: [['n1', 'n2'], ['n2', 'n1'], ['n2', 'n4'], ['n4', 'n2']],
        highlights: { n3: '#F59E0B' },
        pointers: { head: 'n1', newNode: 'n3' },
        type: 'doubly'
      }
    },
    {
      description: 'Traverse to find the node before position 2. Start current at head (node 1).',
      highlightLines: { javascript: [19, 20, 21], python: [17, 18, 19, 20], java: [20, 21, 22] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 4, id: 'n4' }, { value: 3, id: 'n3' }],
        links: [['n1', 'n2'], ['n2', 'n1'], ['n2', 'n4'], ['n4', 'n2']],
        highlights: { n1: '#00E5FF', n3: '#F59E0B' },
        pointers: { head: 'n1', current: 'n1', newNode: 'n3' },
        type: 'doubly'
      }
    },
    {
      description: 'Move current to node 2 (i=0, need i < position-1 = 1). current is now at the node just before the insertion point.',
      highlightLines: { javascript: [20, 21], python: [19, 20], java: [21, 22] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 4, id: 'n4' }, { value: 3, id: 'n3' }],
        links: [['n1', 'n2'], ['n2', 'n1'], ['n2', 'n4'], ['n4', 'n2']],
        highlights: { n2: '#00E5FF', n3: '#F59E0B' },
        pointers: { head: 'n1', current: 'n2', newNode: 'n3' },
        type: 'doubly'
      }
    },
    {
      description: 'Set newNode.next = current.next (node 4). Set newNode.prev = current (node 2). The new node now has both its pointers set.',
      highlightLines: { javascript: [23, 24, 25], python: [22, 23, 24], java: [24, 25, 26] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n1'], ['n2', 'n4'], ['n4', 'n2'], ['n3', 'n4'], ['n3', 'n2']],
        highlights: { n2: '#00E5FF', n3: '#F59E0B', n4: '#8B5CF6' },
        pointers: { current: 'n2', newNode: 'n3' },
        type: 'doubly'
      }
    },
    {
      description: 'Update the back-pointer: current.next.prev (node 4\'s prev) now points to newNode. Then set current.next = newNode. All four pointers are updated!',
      highlightLines: { javascript: [26, 27, 28, 29], python: [25, 26, 27], java: [27, 28, 29, 30] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n1'], ['n2', 'n3'], ['n3', 'n2'], ['n3', 'n4'], ['n4', 'n3']],
        highlights: { n2: '#10B981', n3: '#10B981', n4: '#10B981' },
        pointers: { head: 'n1' },
        type: 'doubly'
      }
    },
    {
      description: 'Insertion complete! The list is now 1 ↔ 2 ↔ 3 ↔ 4. Each node correctly points both forward (next) and backward (prev).',
      highlightLines: { javascript: [30], python: [28], java: [31] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n1'], ['n2', 'n3'], ['n3', 'n2'], ['n3', 'n4'], ['n4', 'n3']],
        highlights: { n1: '#10B981', n2: '#10B981', n3: '#10B981', n4: '#10B981' },
        pointers: { head: 'n1' },
        type: 'doubly'
      }
    }
  ]
});

// ============================================================
// 4. Circular Linked List — Detect Cycle (Floyd's Algorithm)
// ============================================================
window.algorithmRegistry.push({
  id: 'circular-linked-list',
  name: 'Circular Linked List — Cycle Detection',
  category: 'Linked List',
  description: 'Floyd\'s Tortoise and Hare algorithm detects a cycle in a linked list using two pointers: a slow pointer (moves 1 step) and a fast pointer (moves 2 steps). If they meet, a cycle exists. This is a classic O(n) time, O(1) space solution used in many interview problems.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(1)',
  visualizationType: 'linked-list',
  code: {
    javascript: `class ListNode {
  constructor(val) {
    this.val = val;
    this.next = null;
  }
}

function hasCycle(head) {
  // Edge case: empty list or single node
  if (!head || !head.next) return false;
  // Initialize slow pointer (tortoise)
  let slow = head;
  // Initialize fast pointer (hare)
  let fast = head;
  // Move slow by 1, fast by 2
  while (fast !== null && fast.next !== null) {
    slow = slow.next;       // Slow moves 1 step
    fast = fast.next.next;  // Fast moves 2 steps
    // If they meet, cycle detected!
    if (slow === fast) {
      return true;
    }
  }
  // Fast reached end — no cycle
  return false;
}

// Example: 1 -> 2 -> 3 -> 4 -> 2 (cycle!)
// hasCycle(head) returns true`,
    python: `class ListNode:
    def __init__(self, val):
        self.val = val
        self.next = None

def has_cycle(head):
    # Edge case: empty list or single node
    if not head or not head.next:
        return False
    # Initialize slow pointer (tortoise)
    slow = head
    # Initialize fast pointer (hare)
    fast = head
    # Move slow by 1, fast by 2
    while fast is not None and fast.next is not None:
        slow = slow.next           # Slow moves 1 step
        fast = fast.next.next      # Fast moves 2 steps
        # If they meet, cycle detected!
        if slow == fast:
            return True
    # Fast reached end — no cycle
    return False

# Example: 1 -> 2 -> 3 -> 4 -> 2 (cycle!)
# has_cycle(head) returns True`,
    java: `class ListNode {
    int val;
    ListNode next;
    ListNode(int val) {
        this.val = val;
        this.next = null;
    }
}

public boolean hasCycle(ListNode head) {
    // Edge case: empty list or single node
    if (head == null || head.next == null) return false;
    // Initialize slow pointer (tortoise)
    ListNode slow = head;
    // Initialize fast pointer (hare)
    ListNode fast = head;
    // Move slow by 1, fast by 2
    while (fast != null && fast.next != null) {
        slow = slow.next;          // Slow moves 1 step
        fast = fast.next.next;     // Fast moves 2 steps
        // If they meet, cycle detected!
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
      description: 'We have a linked list: 1 → 2 → 3 → 4, where node 4 points back to node 2, creating a cycle. Initialize both slow and fast pointers at the head (node 1).',
      highlightLines: { javascript: [8, 9, 10, 11, 12, 13, 14], python: [6, 7, 8, 9, 10, 11, 12], java: [9, 10, 11, 12, 13, 14, 15] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n2']],
        highlights: { n1: '#00E5FF' },
        pointers: { slow: 'n1', fast: 'n1' },
        type: 'circular'
      }
    },
    {
      description: 'Iteration 1: slow moves 1 step to node 2. fast moves 2 steps to node 3. They have not met yet.',
      highlightLines: { javascript: [16, 17, 18], python: [14, 15, 16], java: [17, 18, 19] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n2']],
        highlights: { n1: '#8B5CF6', n2: '#EF4444', n3: '#00E5FF' },
        pointers: { slow: 'n2', fast: 'n3' },
        type: 'circular'
      }
    },
    {
      description: 'Check if slow === fast? No (node 2 ≠ node 3). Continue the loop.',
      highlightLines: { javascript: [19, 20], python: [17, 18], java: [20, 21] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n2']],
        highlights: { n2: '#EF4444', n3: '#00E5FF' },
        pointers: { slow: 'n2', fast: 'n3' },
        type: 'circular'
      }
    },
    {
      description: 'Iteration 2: slow moves 1 step to node 3. fast moves 2 steps: 3→4→2, landing on node 2.',
      highlightLines: { javascript: [17, 18], python: [15, 16], java: [18, 19] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n2']],
        highlights: { n3: '#EF4444', n2: '#00E5FF' },
        pointers: { slow: 'n3', fast: 'n2' },
        type: 'circular'
      }
    },
    {
      description: 'Check if slow === fast? No (node 3 ≠ node 2). Continue the loop.',
      highlightLines: { javascript: [19, 20], python: [17, 18], java: [20, 21] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n2']],
        highlights: { n3: '#EF4444', n2: '#00E5FF' },
        pointers: { slow: 'n3', fast: 'n2' },
        type: 'circular'
      }
    },
    {
      description: 'Iteration 3: slow moves 1 step to node 4. fast moves 2 steps: 2→3→4, landing on node 4.',
      highlightLines: { javascript: [17, 18], python: [15, 16], java: [18, 19] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n2']],
        highlights: { n4: '#F59E0B' },
        pointers: { slow: 'n4', fast: 'n4' },
        type: 'circular'
      }
    },
    {
      description: 'Check if slow === fast? YES! Both are at node 4. Cycle detected — return true! Floyd\'s algorithm confirms a cycle exists in O(n) time and O(1) space.',
      highlightLines: { javascript: [19, 20, 21], python: [17, 18, 19], java: [20, 21, 22] },
      state: {
        nodes: [{ value: 1, id: 'n1' }, { value: 2, id: 'n2' }, { value: 3, id: 'n3' }, { value: 4, id: 'n4' }],
        links: [['n1', 'n2'], ['n2', 'n3'], ['n3', 'n4'], ['n4', 'n2']],
        highlights: { n4: '#10B981', n2: '#F59E0B', n3: '#F59E0B' },
        pointers: { 'slow=fast': 'n4' },
        type: 'circular'
      }
    }
  ]
});

// ============================================================
// 5. Stack (LIFO) — Valid Parentheses
// ============================================================
window.algorithmRegistry.push({
  id: 'stack-lifo',
  name: 'Stack (LIFO) — Valid Parentheses',
  category: 'Stack',
  description: 'The Valid Parentheses problem checks if a string of brackets is properly nested and matched. We use a stack: push opening brackets, and for each closing bracket, pop and verify the match. If the stack is empty at the end, the string is valid.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(n)',
  visualizationType: 'stack',
  code: {
    javascript: `function isValid(s) {
  // Stack to track opening brackets
  const stack = [];
  // Map closing brackets to their opening pair
  const map = { ')': '(', '}': '{', ']': '[' };
  // Iterate through each character
  for (let i = 0; i < s.length; i++) {
    const char = s[i];
    // If it's an opening bracket, push to stack
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else {
      // It's a closing bracket
      // Pop the top and check if it matches
      const top = stack.pop();
      if (top !== map[char]) {
        return false; // Mismatch found
      }
    }
  }
  // Valid only if stack is empty
  return stack.length === 0;
}

// Example: isValid("({[]})") → true
isValid("({[]})");`,
    python: `def is_valid(s):
    # Stack to track opening brackets
    stack = []
    # Map closing brackets to their opening pair
    bracket_map = {')': '(', '}': '{', ']': '['}
    # Iterate through each character
    for char in s:
        # If it's an opening bracket, push to stack
        if char in '({[':
            stack.append(char)
        else:
            # It's a closing bracket
            # Pop the top and check if it matches
            if not stack:
                return False
            top = stack.pop()
            if top != bracket_map[char]:
                return False  # Mismatch found
    # Valid only if stack is empty
    return len(stack) == 0

# Example: is_valid("({[]})") → True
is_valid("({[]})")`,
    java: `public boolean isValid(String s) {
    // Stack to track opening brackets
    Stack<Character> stack = new Stack<>();
    // Iterate through each character
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        // If it's an opening bracket, push to stack
        if (c == '(' || c == '{' || c == '[') {
            stack.push(c);
        } else {
            // It's a closing bracket
            if (stack.isEmpty()) return false;
            // Pop the top and check if it matches
            char top = stack.pop();
            if (c == ')' && top != '(') return false;
            if (c == '}' && top != '{') return false;
            if (c == ']' && top != '[') return false;
        }
    }
    // Valid only if stack is empty
    return stack.isEmpty();
}`
  },
  steps: [
    {
      description: 'Input string: "({[]})". Initialize an empty stack. We\'ll process each character one by one.',
      highlightLines: { javascript: [1, 2, 3, 4, 5], python: [1, 2, 3, 4, 5], java: [1, 2, 3] },
      state: {
        items: [],
        highlights: {},
        top: -1,
        operation: null
      }
    },
    {
      description: 'Character "(": It\'s an opening bracket — push it onto the stack.',
      highlightLines: { javascript: [9, 10, 11], python: [8, 9, 10], java: [7, 8, 9] },
      state: {
        items: ['('],
        highlights: { 0: '#00E5FF' },
        top: 0,
        operation: 'push'
      }
    },
    {
      description: 'Character "{": It\'s an opening bracket — push it onto the stack.',
      highlightLines: { javascript: [9, 10, 11], python: [8, 9, 10], java: [7, 8, 9] },
      state: {
        items: ['(', '{'],
        highlights: { 1: '#00E5FF' },
        top: 1,
        operation: 'push'
      }
    },
    {
      description: 'Character "[": It\'s an opening bracket — push it onto the stack. Stack now has three items.',
      highlightLines: { javascript: [9, 10, 11], python: [8, 9, 10], java: [7, 8, 9] },
      state: {
        items: ['(', '{', '['],
        highlights: { 2: '#00E5FF' },
        top: 2,
        operation: 'push'
      }
    },
    {
      description: 'Character "]": It\'s a closing bracket. Pop the top ("[") and check: does "[" match "]"? Yes! Valid so far.',
      highlightLines: { javascript: [12, 13, 14, 15], python: [11, 12, 13, 14, 15], java: [10, 11, 12, 13, 14] },
      state: {
        items: ['(', '{'],
        highlights: { 1: '#10B981' },
        top: 1,
        operation: 'pop'
      }
    },
    {
      description: 'Character "}": It\'s a closing bracket. Pop the top ("{") and check: does "{" match "}"? Yes! Valid so far.',
      highlightLines: { javascript: [12, 13, 14, 15], python: [11, 12, 13, 14, 15], java: [10, 11, 12, 13, 14] },
      state: {
        items: ['('],
        highlights: { 0: '#10B981' },
        top: 0,
        operation: 'pop'
      }
    },
    {
      description: 'Character ")": It\'s a closing bracket. Pop the top ("(") and check: does "(" match ")"? Yes! Stack is now empty.',
      highlightLines: { javascript: [12, 13, 14, 15], python: [11, 12, 13, 14, 15], java: [10, 11, 12, 13, 14] },
      state: {
        items: [],
        highlights: {},
        top: -1,
        operation: 'pop'
      }
    },
    {
      description: 'All characters processed. Stack is empty → the string "({[]})" is valid! Return true. Every opening bracket had a matching closing bracket in the correct order.',
      highlightLines: { javascript: [19, 20], python: [18, 19], java: [19, 20] },
      state: {
        items: [],
        highlights: {},
        top: -1,
        operation: null
      }
    }
  ]
});

// ============================================================
// 6. Queue (FIFO) — Basic Operations
// ============================================================
window.algorithmRegistry.push({
  id: 'queue-fifo',
  name: 'Queue (FIFO) — Basic Operations',
  category: 'Queue',
  description: 'A queue is a First-In-First-Out data structure where elements are added at the rear (enqueue) and removed from the front (dequeue). This demonstrates enqueue, dequeue, and peek operations that are fundamental to BFS, scheduling, and buffering problems.',
  timeComplexity: 'O(1) per operation',
  spaceComplexity: 'O(n)',
  visualizationType: 'queue',
  code: {
    javascript: `class Queue {
  constructor() {
    this.items = [];  // Array to store elements
    this.front = 0;   // Index of front element
  }

  // Add element to the rear of the queue
  enqueue(val) {
    this.items.push(val);
  }

  // Remove and return front element
  dequeue() {
    if (this.isEmpty()) return null;
    // Get front element and advance pointer
    const val = this.items[this.front];
    this.front++;
    return val;
  }

  // View front element without removing
  peek() {
    if (this.isEmpty()) return null;
    return this.items[this.front];
  }

  // Check if queue is empty
  isEmpty() {
    return this.front >= this.items.length;
  }
}

// Demo: enqueue 10, 20, 30, then dequeue twice
const q = new Queue();
q.enqueue(10);
q.enqueue(20);
q.enqueue(30);
q.dequeue();  // returns 10
q.dequeue();  // returns 20
q.peek();     // returns 30`,
    python: `from collections import deque

class Queue:
    def __init__(self):
        self.items = deque()  # Deque for O(1) operations

    # Add element to the rear of the queue
    def enqueue(self, val):
        self.items.append(val)

    # Remove and return front element
    def dequeue(self):
        if self.is_empty():
            return None
        # Pop from front of deque
        return self.items.popleft()

    # View front element without removing
    def peek(self):
        if self.is_empty():
            return None
        return self.items[0]

    # Check if queue is empty
    def is_empty(self):
        return len(self.items) == 0

# Demo: enqueue 10, 20, 30, then dequeue twice
q = Queue()
q.enqueue(10)
q.enqueue(20)
q.enqueue(30)
q.dequeue()   # returns 10
q.dequeue()   # returns 20
q.peek()      # returns 30`,
    java: `import java.util.LinkedList;

class Queue<T> {
    private LinkedList<T> items;

    Queue() {
        items = new LinkedList<>(); // List for O(1) ops
    }

    // Add element to the rear of the queue
    public void enqueue(T val) {
        items.addLast(val);
    }

    // Remove and return front element
    public T dequeue() {
        if (isEmpty()) return null;
        // Remove from front of list
        return items.removeFirst();
    }

    // View front element without removing
    public T peek() {
        if (isEmpty()) return null;
        return items.getFirst();
    }

    // Check if queue is empty
    public boolean isEmpty() {
        return items.isEmpty();
    }
}

// Demo: enqueue 10, 20, 30, then dequeue twice
Queue<Integer> q = new Queue<>();
q.enqueue(10);
q.enqueue(20);
q.enqueue(30);
q.dequeue();   // returns 10
q.dequeue();   // returns 20
q.peek();      // returns 30`
  },
  steps: [
    {
      description: 'Create an empty queue. We will demonstrate enqueue (add to rear) and dequeue (remove from front) operations.',
      highlightLines: { javascript: [1, 2, 3, 4, 5], python: [3, 4, 5], java: [3, 4, 5, 6, 7, 8] },
      state: {
        items: [],
        highlights: {},
        front: 0,
        rear: -1,
        operation: null
      }
    },
    {
      description: 'Enqueue 10: Add 10 to the rear of the queue. The queue now contains [10].',
      highlightLines: { javascript: [7, 8, 9, 10], python: [7, 8, 9], java: [10, 11, 12] },
      state: {
        items: [10],
        highlights: { 0: '#00E5FF' },
        front: 0,
        rear: 0,
        operation: 'enqueue'
      }
    },
    {
      description: 'Enqueue 20: Add 20 to the rear. The queue now contains [10, 20].',
      highlightLines: { javascript: [7, 8, 9, 10], python: [7, 8, 9], java: [10, 11, 12] },
      state: {
        items: [10, 20],
        highlights: { 1: '#00E5FF' },
        front: 0,
        rear: 1,
        operation: 'enqueue'
      }
    },
    {
      description: 'Enqueue 30: Add 30 to the rear. The queue now contains [10, 20, 30]. Front is 10, rear is 30.',
      highlightLines: { javascript: [7, 8, 9, 10], python: [7, 8, 9], java: [10, 11, 12] },
      state: {
        items: [10, 20, 30],
        highlights: { 2: '#00E5FF' },
        front: 0,
        rear: 2,
        operation: 'enqueue'
      }
    },
    {
      description: 'Dequeue: Remove and return the front element (10). FIFO order means the first element added is the first removed.',
      highlightLines: { javascript: [12, 13, 14, 15, 16, 17, 18], python: [11, 12, 13, 14, 15, 16], java: [14, 15, 16, 17, 18, 19] },
      state: {
        items: [20, 30],
        highlights: { 0: '#EF4444' },
        front: 0,
        rear: 1,
        operation: 'dequeue'
      }
    },
    {
      description: 'Dequeue: Remove and return the front element (20). The queue now contains just [30].',
      highlightLines: { javascript: [12, 13, 14, 15, 16, 17, 18], python: [11, 12, 13, 14, 15, 16], java: [14, 15, 16, 17, 18, 19] },
      state: {
        items: [30],
        highlights: { 0: '#EF4444' },
        front: 0,
        rear: 0,
        operation: 'dequeue'
      }
    },
    {
      description: 'Peek: View the front element (30) without removing it. The queue still contains [30]. Peek is useful for checking the next item to process.',
      highlightLines: { javascript: [20, 21, 22, 23, 24], python: [18, 19, 20, 21], java: [21, 22, 23, 24] },
      state: {
        items: [30],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 0,
        operation: null
      }
    },
    {
      description: 'Queue operations complete! We demonstrated FIFO behavior: items are processed in the order they arrive. Enqueue/dequeue both run in O(1) time.',
      highlightLines: { javascript: [26, 27, 28, 29], python: [23, 24, 25, 26], java: [27, 28, 29, 30] },
      state: {
        items: [30],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 0,
        operation: null
      }
    }
  ]
});

// ============================================================
// 7. Deque / Priority Queue — Sliding Window Maximum
// ============================================================
window.algorithmRegistry.push({
  id: 'priority-queue',
  name: 'Sliding Window Maximum (Monotonic Deque)',
  category: 'Deque / Priority Queue',
  description: 'Finds the maximum value in every sliding window of size k using a monotonic deque. The deque stores indices in decreasing order of their values, so the front always holds the index of the current window\'s maximum. This achieves O(n) time instead of the naive O(n*k) approach.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(k)',
  visualizationType: 'queue',
  code: {
    javascript: `function maxSlidingWindow(nums, k) {
  const result = [];
  const deque = []; // Stores indices, not values
  for (let i = 0; i < nums.length; i++) {
    // Remove indices outside the current window
    while (deque.length && deque[0] < i - k + 1) {
      deque.shift(); // Remove from front
    }
    // Remove indices of smaller elements from back
    // (they'll never be the max in this window)
    while (deque.length && nums[deque[deque.length - 1]] < nums[i]) {
      deque.pop(); // Remove from back
    }
    // Add current index to deque
    deque.push(i);
    // Once we have a full window, record the max
    if (i >= k - 1) {
      result.push(nums[deque[0]]); // Front is the max
    }
  }
  return result;
}

// Example: nums = [1,3,-1,-3,5,3], k = 3
// Result: [3, 3, 5, 5]
maxSlidingWindow([1, 3, -1, -3, 5, 3], 3);`,
    python: `from collections import deque

def max_sliding_window(nums, k):
    result = []
    dq = deque()  # Stores indices, not values
    for i in range(len(nums)):
        # Remove indices outside the current window
        while dq and dq[0] < i - k + 1:
            dq.popleft()  # Remove from front
        # Remove indices of smaller elements from back
        # (they'll never be the max in this window)
        while dq and nums[dq[-1]] < nums[i]:
            dq.pop()  # Remove from back
        # Add current index to deque
        dq.append(i)
        # Once we have a full window, record the max
        if i >= k - 1:
            result.append(nums[dq[0]])  # Front is max
    return result

# Example: nums = [1,3,-1,-3,5,3], k = 3
# Result: [3, 3, 5, 5]
max_sliding_window([1, 3, -1, -3, 5, 3], 3)`,
    java: `public int[] maxSlidingWindow(int[] nums, int k) {
    int n = nums.length;
    int[] result = new int[n - k + 1];
    int idx = 0;
    Deque<Integer> deque = new ArrayDeque<>(); // Indices
    for (int i = 0; i < n; i++) {
        // Remove indices outside the current window
        while (!deque.isEmpty() && deque.peekFirst() < i - k + 1) {
            deque.pollFirst(); // Remove from front
        }
        // Remove indices of smaller elements from back
        // (they'll never be the max in this window)
        while (!deque.isEmpty() && nums[deque.peekLast()] < nums[i]) {
            deque.pollLast(); // Remove from back
        }
        // Add current index to deque
        deque.offerLast(i);
        // Once we have a full window, record the max
        if (i >= k - 1) {
            result[idx++] = nums[deque.peekFirst()]; // Front max
        }
    }
    return result;
}`
  },
  steps: [
    {
      description: 'Input: nums = [1, 3, -1, -3, 5, 3], k = 3. We\'ll find the max in every window of size 3. Initialize an empty deque (stores indices) and result array.',
      highlightLines: { javascript: [1, 2, 3], python: [3, 4, 5], java: [1, 2, 3, 4, 5] },
      state: {
        items: [],
        highlights: {},
        front: 0,
        rear: -1,
        operation: null
      }
    },
    {
      description: 'i=0, nums[0]=1: Deque is empty, push index 0. Deque: [0]. Window not full yet (i < k-1).',
      highlightLines: { javascript: [13, 14], python: [15, 16], java: [16, 17] },
      state: {
        items: ['idx:0 (val:1)'],
        highlights: { 0: '#00E5FF' },
        front: 0,
        rear: 0,
        operation: 'enqueue'
      }
    },
    {
      description: 'i=1, nums[1]=3: Remove smaller elements from back. nums[0]=1 < 3, so pop index 0. Push index 1. Deque: [1]. Window still not full.',
      highlightLines: { javascript: [9, 10, 11, 12, 13, 14], python: [11, 12, 13, 14, 15, 16], java: [12, 13, 14, 15, 16, 17] },
      state: {
        items: ['idx:1 (val:3)'],
        highlights: { 0: '#00E5FF' },
        front: 0,
        rear: 0,
        operation: 'enqueue'
      }
    },
    {
      description: 'i=2, nums[2]=-1: -1 < 3 so no removal from back. Push index 2. Deque: [1, 2]. Window [1,3,-1] is full! Max = nums[1] = 3. Result: [3].',
      highlightLines: { javascript: [13, 14, 15, 16, 17], python: [15, 16, 17, 18], java: [16, 17, 18, 19] },
      state: {
        items: ['idx:1 (val:3)', 'idx:2 (val:-1)'],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 1,
        operation: 'enqueue'
      }
    },
    {
      description: 'i=3, nums[3]=-3: -3 < -1 so no removal. Push index 3. Deque: [1, 2, 3]. But index 1 is still in window [3,-1,-3]. Max = nums[1] = 3. Result: [3, 3].',
      highlightLines: { javascript: [5, 6, 7, 8, 13, 14, 15, 16, 17], python: [7, 8, 9, 15, 16, 17, 18], java: [7, 8, 9, 16, 17, 18, 19] },
      state: {
        items: ['idx:1 (val:3)', 'idx:2 (val:-1)', 'idx:3 (val:-3)'],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 2,
        operation: 'enqueue'
      }
    },
    {
      description: 'i=4, nums[4]=5: First, index 1 is outside window [i-k+1=2, 4] — remove it from front. Then remove smaller elements from back: -3 < 5 (pop), -1 < 5 (pop). Push index 4. Deque: [4]. Max = 5. Result: [3, 3, 5].',
      highlightLines: { javascript: [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17], python: [7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18], java: [7, 8, 9, 12, 13, 14, 15, 16, 17, 18, 19] },
      state: {
        items: ['idx:4 (val:5)'],
        highlights: { 0: '#10B981' },
        front: 0,
        rear: 0,
        operation: 'dequeue'
      }
    },
    {
      description: 'i=5, nums[5]=3: 3 < 5 so no removal from back. Push index 5. Deque: [4, 5]. Window [-3, 5, 3]. Max = nums[4] = 5. Result: [3, 3, 5, 5].',
      highlightLines: { javascript: [13, 14, 15, 16, 17], python: [15, 16, 17, 18], java: [16, 17, 18, 19] },
      state: {
        items: ['idx:4 (val:5)', 'idx:5 (val:3)'],
        highlights: { 0: '#10B981', 1: '#00E5FF' },
        front: 0,
        rear: 1,
        operation: 'enqueue'
      }
    },
    {
      description: 'Done! Final result: [3, 3, 5, 5]. The monotonic deque kept the window\'s max at the front at all times, giving us O(n) performance — each element is pushed/popped at most once.',
      highlightLines: { javascript: [19, 20], python: [19, 20], java: [21, 22] },
      state: {
        items: ['idx:4 (val:5)', 'idx:5 (val:3)'],
        highlights: { 0: '#10B981', 1: '#10B981' },
        front: 0,
        rear: 1,
        operation: null
      }
    }
  ]
});

// ============================================================
// 8. Hash Table / Hash Map — Two Sum
// ============================================================
window.algorithmRegistry.push({
  id: 'hash-table',
  name: 'Hash Table — Two Sum',
  category: 'Hash Table / Hash Map',
  description: 'The classic Two Sum problem: given an array and a target, find two numbers that add up to the target. We use a hash map to store each number\'s index as we iterate. For each number, we check if its complement (target - num) exists in the map. This gives O(n) time vs O(n²) brute force.',
  timeComplexity: 'O(n)',
  spaceComplexity: 'O(n)',
  visualizationType: 'hash-table',
  code: {
    javascript: `function twoSum(nums, target) {
  // Hash map: value -> index
  const map = new Map();
  // Iterate through the array
  for (let i = 0; i < nums.length; i++) {
    // Calculate the complement we need
    const complement = target - nums[i];
    // Check if complement exists in map
    if (map.has(complement)) {
      // Found! Return both indices
      return [map.get(complement), i];
    }
    // Store current number and its index
    map.set(nums[i], i);
  }
  // No solution found
  return [];
}

// Example: nums = [2, 7, 11, 15], target = 9
// Output: [0, 1] (because nums[0] + nums[1] = 2 + 7 = 9)
twoSum([2, 7, 11, 15], 9);`,
    python: `def two_sum(nums, target):
    # Hash map: value -> index
    hash_map = {}
    # Iterate through the array
    for i, num in enumerate(nums):
        # Calculate the complement we need
        complement = target - num
        # Check if complement exists in map
        if complement in hash_map:
            # Found! Return both indices
            return [hash_map[complement], i]
        # Store current number and its index
        hash_map[num] = i
    # No solution found
    return []

# Example: nums = [2, 7, 11, 15], target = 9
# Output: [0, 1] (because nums[0] + nums[1] = 2 + 7 = 9)
two_sum([2, 7, 11, 15], 9)`,
    java: `public int[] twoSum(int[] nums, int target) {
    // Hash map: value -> index
    Map<Integer, Integer> map = new HashMap<>();
    // Iterate through the array
    for (int i = 0; i < nums.length; i++) {
        // Calculate the complement we need
        int complement = target - nums[i];
        // Check if complement exists in map
        if (map.containsKey(complement)) {
            // Found! Return both indices
            return new int[]{map.get(complement), i};
        }
        // Store current number and its index
        map.put(nums[i], i);
    }
    // No solution found
    return new int[]{};
}`
  },
  steps: [
    {
      description: 'Input: nums = [2, 7, 11, 15], target = 9. We need to find two numbers that add up to 9. Initialize an empty hash map.',
      highlightLines: { javascript: [1, 2, 3], python: [1, 2, 3], java: [1, 2, 3] },
      state: {
        buckets: [[], [], [], [], [], [], [], []],
        highlights: {},
        hashFn: 'key % 8',
        currentKey: null
      }
    },
    {
      description: 'i=0, nums[0]=2. Complement = 9 - 2 = 7. Check if 7 is in the map — NO. Store (2 → 0) in the hash map.',
      highlightLines: { javascript: [5, 6, 7, 8, 9, 13, 14], python: [5, 6, 7, 8, 9, 12, 13], java: [5, 6, 7, 8, 9, 13, 14] },
      state: {
        buckets: [[], [], [{ key: 2, value: 'idx:0' }], [], [], [], [], []],
        highlights: { 2: '#00E5FF' },
        hashFn: 'key % 8',
        currentKey: '2'
      }
    },
    {
      description: 'i=1, nums[1]=7. Complement = 9 - 7 = 2. Check if 2 is in the map — YES! map[2] = 0. We found our pair!',
      highlightLines: { javascript: [5, 6, 7, 8, 9, 10, 11], python: [5, 6, 7, 8, 9, 10, 11], java: [5, 6, 7, 8, 9, 10, 11] },
      state: {
        buckets: [[], [], [{ key: 2, value: 'idx:0' }], [], [], [], [], []],
        highlights: { 2: '#10B981' },
        hashFn: 'key % 8',
        currentKey: '7 (complement: 2 ✓)'
      }
    },
    {
      description: 'Return [0, 1] — nums[0]=2 and nums[1]=7 add up to 9. The hash map let us find the complement in O(1) lookup time.',
      highlightLines: { javascript: [10, 11], python: [10, 11], java: [10, 11] },
      state: {
        buckets: [[], [], [{ key: 2, value: 'idx:0' }], [], [], [], [], [{ key: 7, value: 'idx:1' }]],
        highlights: { 2: '#10B981', 7: '#10B981' },
        hashFn: 'key % 8',
        currentKey: 'Found: [0, 1]'
      }
    },
    {
      description: 'Let\'s also trace what would happen with nums[2]=11. Complement = 9-11 = -2. Check map for -2 — not found. Store (11 → 2). This shows the general pattern.',
      highlightLines: { javascript: [5, 6, 7, 8, 9, 13, 14], python: [5, 6, 7, 8, 9, 12, 13], java: [5, 6, 7, 8, 9, 13, 14] },
      state: {
        buckets: [[], [], [{ key: 2, value: 'idx:0' }], [{ key: 11, value: 'idx:2' }], [], [], [], [{ key: 7, value: 'idx:1' }]],
        highlights: { 3: '#F59E0B' },
        hashFn: 'key % 8',
        currentKey: '11 (complement: -2 ✗)'
      }
    },
    {
      description: 'And nums[3]=15: complement = 9-15 = -6. Not in map. Store (15 → 3). No more elements. If we hadn\'t found the answer earlier, we\'d return [].',
      highlightLines: { javascript: [13, 14, 16, 17], python: [12, 13, 14, 15], java: [13, 14, 16, 17] },
      state: {
        buckets: [[], [], [{ key: 2, value: 'idx:0' }], [{ key: 11, value: 'idx:2' }], [], [], [], [{ key: 7, value: 'idx:1' }, { key: 15, value: 'idx:3' }]],
        highlights: { 7: '#F59E0B' },
        hashFn: 'key % 8',
        currentKey: '15 (complement: -6 ✗)'
      }
    },
    {
      description: 'Summary: The hash map approach solves Two Sum in O(n) time and O(n) space. For each element, we do one O(1) lookup and one O(1) insert. The answer was found at i=1: indices [0, 1].',
      highlightLines: { javascript: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14], python: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], java: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14] },
      state: {
        buckets: [[], [], [{ key: 2, value: 'idx:0' }], [], [], [], [], [{ key: 7, value: 'idx:1' }]],
        highlights: { 2: '#10B981', 7: '#10B981' },
        hashFn: 'key % 8',
        currentKey: 'Result: [0, 1] ✓'
      }
    }
  ]
});
