/* Lessons 6–10 — content data */
(function () {
  "use strict";

  window.LESSONS = (window.LESSONS || []).concat([
    /* ============================================================
       LESSON 6
       ============================================================ */
    {
      id: 6,
      title: "Complexity Theory of Algorithms",
      tag: "Analysis",
      summary: "Classifying algorithms by their growth behaviour, including worst, best, average and amortised time — and why constant factors are ignored.",
      duration: "50 min",
      outcomes: [
        "Explain what algorithm complexity measures.",
        "Match common complexity classes to typical algorithms.",
        "Distinguish worst, best, average and amortised analysis.",
        "Explain amortised constant time using a dynamic array."
      ],
      bigIdea: "Complexity theory compares algorithms as ideas, not as programs. It predicts how an algorithm behaves when the input doubles — the single most useful question in scalable software.",
      sections: [
        {
          type: "text",
          title: "What complexity analysis is for",
          body: [
            "**Algorithm complexity** compares algorithms at the level of ideas, ignoring programming language, hardware and instruction set. Counting milliseconds cannot do this, because the same algorithm can be fast on one machine and slow on another.",
            "Complexity analysis answers scaling questions: if an algorithm handles 1,000 users in one second, what happens at 2,000 users? Will it take the same time, twice as long, or four times as long? That prediction is what makes capacity planning possible."
          ]
        },
        {
          type: "callout",
          variant: "key",
          title: "Working definition",
          body: "Complexity analysis measures how the number of computational steps grows as the input size grows. It deliberately ignores low-level details that do not change the growth rate."
        },
        {
          type: "text",
          title: "From exact counts to growth classes",
          body: [
            "Analysis often produces an exact-looking formula such as T(n) = n² + 3n − 4 array accesses for selection sort. For large n, the 3n − 4 part is insignificant beside n², and the constant multiplier on n² is also unimportant.",
            "For example, 100n² is still faster than n³ once n exceeds 100. Asymptotic notation captures this long-run behaviour."
          ]
        },
        {
          type: "table",
          title: "Common complexity classes",
          head: ["Class", "Name", "Typical operations"],
          rows: [
            ["O(1)", "Constant", "Array indexing; push/pop on a fixed-size stack; enqueue/dequeue on a fixed-size queue"],
            ["O(log n)", "Logarithmic", "Binary search; the 'twenty questions' strategy"],
            ["O(n)", "Linear", "Linear search; traversal; finding a minimum; contains() on a list"],
            ["O(n log n)", "Linearithmic", "Merge sort; efficient comparison sorting"],
            ["O(n²)", "Quadratic", "Bubble sort, selection sort, insertion sort"],
            ["O(2ⁿ)", "Exponential", "Naive Fibonacci; exhaustive subset enumeration"],
            ["O(n!)", "Factorial", "Brute-force travelling salesman"]
          ]
        },
        {
          type: "callout",
          variant: "note",
          title: "Logarithmic algorithms do not read everything",
          body: "Since log n grows much more slowly than n, an O(log n) algorithm cannot be examining every input element. Binary search ignores half the remaining data at each step."
        },
        {
          type: "text",
          title: "Four kinds of runtime analysis",
          body: [
            "Worst-case complexity is the maximum number of steps on any instance of size n. Best-case is the minimum. Average-case is the expected number over a stated distribution of inputs. Amortised complexity averages the cost of a sequence of operations over time, giving a worst-case guarantee for the sequence rather than for one operation."
          ]
        },
        {
          type: "table",
          title: "Analysis types applied to sequential search",
          head: ["Analysis", "Result", "Reason"],
          rows: [
            ["Worst case", "O(n)", "Target is last or absent"],
            ["Best case", "O(1)", "Target is the first element"],
            ["Average case", "O(n/2) = O(n)", "Target is equally likely to be anywhere"],
            ["Amortised", "Not applicable here", "No sequence-dependent resizing behaviour"]
          ]
        },
        {
          type: "steps",
          title: "Amortised analysis of a dynamic array stack",
          items: [
            { title: "Start with capacity 1", body: "The first push is cheap." },
            { title: "Double when full", body: "When space runs out, allocate twice the capacity and copy all elements." },
            { title: "Count copies over 2ⁿ + 1 pushes", body: "Copies total 1 + 2 + 4 + … + 2ⁿ = 2ⁿ⁺¹ − 1." },
            { title: "Compare copies with pushes", body: "(2ⁿ⁺¹ − 1) / (2ⁿ + 1) tends to 2 as n grows." },
            { title: "Conclude", body: "The copying cost is proportional to the number of pushes, so push takes amortised O(1) time." }
          ]
        },
        {
          type: "text",
          title: "Amortised versus average",
          body: [
            "Average-case analysis assumes a probability distribution over inputs. Amortised analysis makes no such assumption: it is a worst-case guarantee over a sequence of operations. An individual push may cost O(n) when resizing, but any sequence of n pushes costs O(n) in total.",
            "This is why dynamic arrays — and the resizing-array implementations of bags, stacks and queues — are described as having amortised constant-time operations."
          ]
        },
        {
          type: "callout",
          variant: "tip",
          title: "Exam distinction",
          body: "Average case = expected cost of one operation under an input distribution. Amortised cost = total cost of a sequence divided by the number of operations, with no probability assumptions."
        },
        {
          type: "text",
          title: "Space complexity",
          body: [
            "Space complexity counts the memory an algorithm needs as a function of input size. It includes the input itself, auxiliary data structures, and — importantly for recursion — the call stack.",
            "An algorithm can often trade space for time: caching Fibonacci values uses O(n) memory but reduces exponential time to linear time. The right trade-off depends on the application's constraints."
          ]
        }
      ],
      takeaways: [
        "Complexity compares algorithms independently of hardware and language.",
        "O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ) < O(n!).",
        "Worst case bounds every input; average case assumes a distribution; amortised averages a sequence.",
        "A dynamic array's push is amortised O(1) even though occasional resizes cost O(n).",
        "Space complexity includes recursion-stack usage."
      ],
      questions: [
        {
          q: "Algorithm complexity is designed to compare algorithms while ignoring:",
          options: [
            "their correctness",
            "low-level details such as language and hardware",
            "their input size",
            "their output"
          ],
          answer: 1,
          explain: "Complexity analysis compares the ideas and their growth, not implementations or machines."
        },
        {
          q: "Which complexity class grows slowest?",
          options: ["O(n)", "O(n log n)", "O(log n)", "O(n²)"],
          answer: 2,
          explain: "Logarithmic growth is slower than linear, linearithmic and quadratic growth."
        },
        {
          q: "Binary search is typically:",
          options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
          answer: 1,
          explain: "Each comparison halves the remaining search interval, so about log₂ n comparisons are needed."
        },
        {
          q: "Bubble sort, selection sort and insertion sort are usually classified as:",
          options: ["O(1)", "O(log n)", "O(n log n)", "O(n²)"],
          answer: 3,
          explain: "Their standard implementations use nested loops, giving quadratic time in the worst case."
        },
        {
          q: "The worst-case complexity of sequential search is:",
          options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
          answer: 2,
          explain: "In the worst case the target is last or absent, so all n elements are examined."
        },
        {
          q: "The best-case complexity of sequential search is:",
          options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
          answer: 0,
          explain: "If the first element is the target, only one comparison is needed."
        },
        {
          q: "Amortised analysis is different from average-case analysis because it:",
          options: [
            "assumes a probability distribution",
            "gives a worst-case guarantee over a sequence of operations",
            "only applies to sorting",
            "ignores the input size"
          ],
          answer: 1,
          explain: "Amortised analysis bounds total work over a sequence without assuming random inputs."
        },
        {
          q: "In a dynamic array that doubles when full, a single push can cost O(n), but a sequence of n pushes costs:",
          options: ["O(n)", "O(n log n)", "O(n²)", "O(2ⁿ)"],
          answer: 0,
          explain: "Total copying is 1 + 2 + 4 + … ≈ 2n, so the sequence is linear and each push is amortised O(1)."
        },
        {
          q: "T(n) = n² + 3n − 4 is asymptotically:",
          options: ["O(n)", "Θ(n²)", "Θ(n³)", "O(log n)"],
          answer: 1,
          explain: "The quadratic term dominates, so the tight bound is Θ(n²)."
        },
        {
          q: "Space complexity of a recursive algorithm must account for:",
          options: [
            "only global variables",
            "the recursion stack",
            "only the input size",
            "the compiler version"
          ],
          answer: 1,
          explain: "Each active recursive call occupies stack space, so recursion depth contributes to memory use."
        }
      ]
    },

    /* ============================================================
       LESSON 7
       ============================================================ */
    {
      id: 7,
      title: "Sorting and Searching Techniques",
      tag: "Algorithms",
      summary: "The classic internal sorts, their trade-offs, and the two fundamental searches — with the preconditions that make each one valid.",
      duration: "65 min",
      outcomes: [
        "Distinguish internal from external sorting.",
        "Trace insertion, selection, bubble, merge and quick sort.",
        "State the time and space complexity of each sort.",
        "Apply sequential and binary search correctly."
      ],
      bigIdea: "Sorting is not one algorithm but a family of trade-offs. Searching is faster when the data is ordered — provided you maintain that order.",
      sections: [
        {
          type: "text",
          title: "The sorting problem",
          body: [
            "Sorting arranges a collection into a defined order, usually ascending. **Internal sorting** keeps all data in main memory; **external sorting** handles data too large to fit, using disk or tape and merging sorted runs.",
            "The choice of algorithm depends on input size, data distribution, memory limits and whether stability or minimal extra space is required."
          ]
        },
        {
          type: "compare",
          title: "Internal versus external sorting",
          left: {
            title: "Internal",
            items: [
              "All records fit in RAM",
              "Direct random access is cheap",
              "Examples: insertion, selection, bubble, merge, quick",
              "Focus: comparison count and extra memory"
            ]
          },
          right: {
            title: "External",
            items: [
              "Data lives on disk or tape",
              "I/O cost dominates",
              "Sort chunks, then merge runs",
              "Focus: number of passes and buffer space"
            ]
          }
        },
        {
          type: "text",
          title: "Insertion sort",
          body: [
            "Insertion sort grows a sorted prefix. For each new element, shift larger elements one position right and insert the element into the gap. It is efficient for small or nearly sorted data, and it is stable."
          ]
        },
        {
          type: "code",
          label: "Insertion sort",
          code: "for m = 2 to n do\n    temp <- A[m]\n    ptr  <- m - 1\n    while ptr >= 1 and temp < A[ptr] do\n        A[ptr + 1] <- A[ptr]\n        ptr <- ptr - 1\n    end while\n    A[ptr + 1] <- temp\nend for"
        },
        {
          type: "table",
          title: "Insertion sort costs",
          head: ["Case", "Comparisons", "Time"],
          rows: [
            ["Best (already sorted)", "n − 1", "O(n)"],
            ["Average", "About n²/4", "O(n²)"],
            ["Worst (reverse sorted)", "n(n − 1)/2", "O(n²)"]
          ],
          caption: "Space: O(1) extra. Stable: yes."
        },
        {
          type: "text",
          title: "Selection sort",
          body: [
            "Selection sort repeatedly finds the minimum of the unsorted suffix and swaps it into the next position. It always performs about n(n − 1)/2 comparisons, regardless of the input order, so its best and worst cases are both quadratic. It uses O(1) extra space and is not stable in its simple swap-based form."
          ]
        },
        {
          type: "code",
          label: "Selection sort",
          code: "for m = 1 to n - 1 do\n    min <- m\n    for j = m + 1 to n do\n        if A[j] < A[min] then\n            min <- j\n        end if\n    end for\n    swap A[m] and A[min]\nend for"
        },
        {
          type: "text",
          title: "Bubble sort",
          body: [
            "Bubble sort repeatedly compares adjacent elements and swaps them if they are out of order. After each pass the largest remaining element 'bubbles' to the end. With an early-exit flag it achieves O(n) on already-sorted data; otherwise it is O(n²) in the worst and average cases."
          ]
        },
        {
          type: "text",
          title: "Merge sort",
          body: [
            "Merge sort is divide and conquer: split the array in half, sort each half recursively, then merge the two sorted halves in linear time. The merge is the key operation — it repeatedly takes the smaller front element from the two halves.",
            "Merge sort guarantees O(n log n) in all cases, but it needs O(n) auxiliary space for the merge. It is stable and is the basis of many external sorting algorithms."
          ]
        },
        {
          type: "diagram",
          key: "mergeSort",
          title: "Figure 7.1 — Merge sort: divide down, merge up",
          caption: "Splitting takes O(log n) levels; merging all subproblems at one level costs O(n), giving O(n log n) total."
        },
        {
          type: "text",
          title: "Quick sort",
          body: [
            "Quick sort chooses a pivot, partitions the array so that smaller elements are on one side and larger on the other, then recursively sorts the partitions. Its average case is O(n log n) and it is often faster in practice than merge sort because partitioning is cache-friendly and happens in place.",
            "Its worst case is O(n²), which occurs when the pivot is consistently the smallest or largest element — for example, when the first element is chosen as pivot on already-sorted input. Randomised or median-of-three pivot selection makes this unlikely."
          ]
        },
        {
          type: "table",
          title: "Comparison of internal sorting algorithms",
          head: ["Algorithm", "Best", "Average", "Worst", "Space", "Stable"],
          rows: [
            ["Insertion sort", "O(n)", "O(n²)", "O(n²)", "O(1)", "Yes"],
            ["Selection sort", "O(n²)", "O(n²)", "O(n²)", "O(1)", "No"],
            ["Bubble sort", "O(n)", "O(n²)", "O(n²)", "O(1)", "Yes"],
            ["Merge sort", "O(n log n)", "O(n log n)", "O(n log n)", "O(n)", "Yes"],
            ["Quick sort", "O(n log n)", "O(n log n)", "O(n²)", "O(log n) stack", "No"]
          ]
        },
        {
          type: "text",
          title: "Sequential search",
          body: [
            "Sequential (linear) search examines elements one by one until it finds the target or reaches the end. It works on unsorted data and needs no preprocessing. Worst and average cases are O(n); the best case is O(1)."
          ]
        },
        {
          type: "code",
          label: "Sequential search",
          code: "for i = 1 to n do\n    if A[i] = target then\n        return i\n    end if\nend for\nreturn NOT_FOUND"
        },
        {
          type: "text",
          title: "Binary search",
          body: [
            "Binary search requires a **sorted** array with direct access to the middle element. Compare the target with the middle element: if equal, stop; if smaller, search the left half; if larger, search the right half. Each comparison eliminates half the remaining elements.",
            "With indices BEG and END, compute MID = ⌊(BEG + END)/2⌋. Stop when the target is found or BEG exceeds END. The running time is O(log n)."
          ]
        },
        {
          type: "diagram",
          key: "binarySearch",
          title: "Figure 7.2 — Binary search for 40",
          caption: "13 elements → 6 → 3 → found in three comparisons. The search interval halves each time."
        },
        {
          type: "code",
          label: "Binary search",
          code: "beg <- 1\nend <- n\nwhile beg <= end do\n    mid <- floor((beg + end) / 2)\n    if A[mid] = target then\n        return mid\n    else if target < A[mid] then\n        end <- mid - 1\n    else\n        beg <- mid + 1\n    end if\nend while\nreturn NOT_FOUND"
        },
        {
          type: "callout",
          variant: "warn",
          title: "Preconditions are part of the algorithm",
          body: "Binary search is only correct on sorted data with random access. On an unsorted array it can miss the target entirely. A linked list has the right order but not the right access time, so binary search is impractical there."
        },
        {
          type: "steps",
          title: "External sorting with disks",
          items: [
            { title: "Create sorted runs", body: "Read chunks that fit in memory, sort each in memory, and write it back as a run." },
            { title: "Merge pairs of runs", body: "Read one buffer from each of two runs, merge into an output buffer, and write full blocks to disk." },
            { title: "Repeat passes", body: "Merge the resulting longer runs until one sorted run remains." }
          ]
        },
        {
          type: "table",
          title: "Searching comparison",
          head: ["Search", "Precondition", "Best", "Worst", "Space"],
          rows: [
            ["Sequential", "None", "O(1)", "O(n)", "O(1)"],
            ["Binary", "Sorted + random access", "O(1)", "O(log n)", "O(1) iterative"]
          ]
        }
      ],
      takeaways: [
        "Insertion and bubble sort are O(n) on sorted data; selection sort is always O(n²).",
        "Merge sort is O(n log n) in all cases but needs O(n) extra space.",
        "Quick sort is average O(n log n) and worst O(n²); pivot choice matters.",
        "Sequential search needs no order but is O(n).",
        "Binary search is O(log n) only on sorted, directly accessible data.",
        "External sorting sorts chunks that fit in memory, then merges runs."
      ],
      questions: [
        {
          q: "Which sorting algorithm is O(n log n) in the best, average and worst cases?",
          options: ["Insertion sort", "Selection sort", "Merge sort", "Bubble sort"],
          answer: 2,
          explain: "Merge sort always splits and merges in the same pattern, so all cases are O(n log n)."
        },
        {
          q: "Selection sort's number of comparisons is:",
          options: [
            "always about n(n − 1)/2",
            "always n − 1",
            "always n log n",
            "dependent on whether the input is sorted"
          ],
          answer: 0,
          explain: "It scans the entire unsorted suffix to find the minimum on every pass, regardless of order."
        },
        {
          q: "Which algorithm performs best on an already-sorted array?",
          options: ["Selection sort", "Insertion sort", "Quick sort with first-element pivot", "Merge sort"],
          answer: 1,
          explain: "Insertion sort's inner while loop does not execute, so it takes O(n) time on sorted input."
        },
        {
          q: "The worst-case time complexity of quick sort is:",
          options: ["O(n)", "O(n log n)", "O(n²)", "O(log n)"],
          answer: 2,
          explain: "Adversarial or sorted input with a poor pivot choice produces maximally unbalanced partitions."
        },
        {
          q: "Merge sort's main disadvantage compared with quick sort is:",
          options: [
            "it is not stable",
            "it requires O(n) extra space",
            "it cannot sort numbers",
            "it always runs in O(n²)"
          ],
          answer: 1,
          explain: "Merging needs an auxiliary array; quick sort partitions in place."
        },
        {
          q: "Binary search requires the input to be:",
          options: [
            "sorted and directly accessible",
            "stored in a linked list",
            "free of duplicate values",
            "of even length"
          ],
          answer: 0,
          explain: "Without sorted order the halving logic is invalid; without random access, finding the middle is expensive."
        },
        {
          q: "How many comparisons does binary search need in the worst case for n elements?",
          options: ["n", "n/2", "⌈log₂ n⌉ + 1", "n²"],
          answer: 2,
          explain: "Each step halves the interval, so the number of steps is logarithmic."
        },
        {
          q: "The best-case complexity of sequential search is:",
          options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
          answer: 0,
          explain: "If the first element is the target, the search stops after one comparison."
        },
        {
          q: "External sorting is used when:",
          options: [
            "the data is already sorted",
            "the data is too large to fit in main memory",
            "the data contains only integers",
            "the array has fewer than 100 elements"
          ],
          answer: 1,
          explain: "External sorting processes data in chunks and merges runs stored on disk or tape."
        },
        {
          q: "Which statement about bubble sort is correct?",
          options: [
            "It is always faster than merge sort",
            "With an early-exit flag it can achieve O(n) on sorted input",
            "It requires O(n) extra memory",
            "It is the only stable sort"
          ],
          answer: 1,
          explain: "If a pass makes no swaps, the array is sorted and the algorithm can stop early."
        }
      ]
    },

    /* ============================================================
       LESSON 8
       ============================================================ */
    {
      id: 8,
      title: "Algorithm Design Techniques",
      tag: "Techniques",
      summary: "Four reusable strategies — divide and conquer, backtracking, dynamic programming and greedy — with the problems each one fits.",
      duration: "65 min",
      outcomes: [
        "Match a problem to an appropriate design technique.",
        "Explain optimal substructure and overlapping subproblems.",
        "Trace a backtracking search and a greedy choice.",
        "Contrast greedy and dynamic-programming solutions."
      ],
      bigIdea: "Most algorithms are variations on four ideas. Recognising the idea behind a problem is more valuable than memorising any single algorithm.",
      sections: [
        {
          type: "text",
          title: "Four families of strategies",
          body: [
            "**Divide and conquer** splits a problem into independent subproblems, solves them recursively, and combines the results. **Backtracking** explores choices depth-first and abandons a branch as soon as it cannot lead to a solution. **Dynamic programming** also combines subproblems, but stores their answers to avoid recomputation. **Greedy** builds a solution by making the locally best choice at each step, hoping it leads to a global optimum."
          ]
        },
        {
          type: "table",
          title: "When to reach for each technique",
          head: ["Technique", "Key idea", "Classic examples"],
          rows: [
            ["Divide and conquer", "Split, solve independently, combine", "Merge sort, quick sort, binary search"],
            ["Backtracking", "Try a choice, recurse, undo on failure", "N-queens, subsets, maze solving"],
            ["Dynamic programming", "Store solutions to overlapping subproblems", "Fibonacci, LCS, Floyd–Warshall"],
            ["Greedy", "Take the best local option, never reconsider", "MST, Dijkstra, activity scheduling"]
          ]
        },
        {
          type: "text",
          title: "Divide and conquer",
          body: [
            "A divide-and-conquer algorithm has three stages at every level: **divide** the input into smaller instances, **conquer** each instance recursively, and **combine** the sub-results. The base case is a subproblem small enough to solve directly.",
            "Binary search divides by choosing one half; merge sort divides the array in two and merges the sorted halves; the max/min algorithm splits the array and combines by comparing the two partial answers."
          ]
        },
        {
          type: "diagram",
          key: "divideConquer",
          title: "Figure 8.1 — The divide-and-conquer recursion tree",
          caption: "Work flows down as the problem splits and back up as partial solutions are combined."
        },
        {
          type: "example",
          title: "Finding the maximum and minimum",
          body: [
            "The straightforward scan makes 2(n − 1) comparisons: n − 1 to find the maximum and n − 1 to find the minimum. A divide-and-conquer version splits the array, finds the max and min of each half, then compares the two maxima and the two minima. It uses about 3n/2 − 2 comparisons — a genuine improvement."
          ]
        },
        {
          type: "text",
          title: "Backtracking",
          body: [
            "Backtracking is a systematic way to search a **state space** — the set of all partial and complete candidate solutions. At each node, try a choice; if it violates the constraints, prune that branch immediately; otherwise recurse. When a branch fails, undo the choice and try the next one.",
            "The recursion stack automatically remembers the choices on the current path. This makes backtracking a natural fit for puzzles, constraint satisfaction and combinatorial search."
          ]
        },
        {
          type: "steps",
          title: "The generic backtracking template",
          items: [
            { title: "Test for a complete solution", body: "If the current state is a valid answer, report it and return." },
            { title: "Enumerate feasible choices", body: "For each choice that can legally extend the current state, make that choice." },
            { title: "Recurse", body: "Search from the new state." },
            { title: "Undo", body: "Restore the previous state so that the next choice starts cleanly." },
            { title: "Return failure", body: "If no choice works, signal failure to the caller, which tries its next option." }
          ]
        },
        {
          type: "diagram",
          key: "backtrackingTree",
          title: "Figure 8.2 — Backtracking over 3-bit strings",
          caption: "The search explores one branch at a time and abandons branches that violate the constraint. Valid leaves are highlighted."
        },
        {
          type: "text",
          title: "Dynamic programming",
          body: [
            "Dynamic programming applies when a problem has **optimal substructure** — an optimal solution contains optimal solutions to subproblems — and **overlapping subproblems** — the same subproblems recur many times. Instead of recomputing, store each answer in a table.",
            "The method usually follows four steps: characterise the structure of an optimal solution, define its value recursively, compute values bottom-up, then reconstruct the solution from the stored information."
          ]
        },
        {
          type: "diagram",
          key: "dpFib",
          title: "Figure 8.3 — Bottom-up Fibonacci",
          caption: "Each value is computed once from the two previous values. The table replaces the exponential recursion tree."
        },
        {
          type: "callout",
          variant: "key",
          title: "The two DP ingredients",
          body: "Optimal substructure makes a recursive formulation possible. Overlapping subproblems make caching worthwhile. Without overlap, divide and conquer is simpler; without optimal substructure, DP does not apply."
        },
        {
          type: "text",
          title: "Greedy algorithms",
          body: [
            "A greedy algorithm builds a solution one choice at a time, always taking the option that looks best right now and never reconsidering. It is fast and simple, but it is correct only when the problem has the **greedy-choice property**: a locally optimal choice can be extended to a globally optimal solution.",
            "Minimum spanning tree and Dijkstra's shortest path are classic greedy successes. The travelling salesman problem is the classic failure: choosing the nearest unvisited city at each step can produce a tour much longer than optimal."
          ]
        },
        {
          type: "steps",
          title: "Prim's minimum spanning tree",
          items: [
            { title: "Start anywhere", body: "Add any vertex to the tree." },
            { title: "Find the cheapest crossing edge", body: "Among edges with one endpoint in the tree and one outside, pick the least weight." },
            { title: "Add the edge and vertex", body: "Grow the tree by one vertex." },
            { title: "Repeat", body: "Stop when all vertices are in the tree." }
          ]
        },
        {
          type: "diagram",
          key: "mst",
          title: "Figure 8.4 — A minimum spanning tree",
          caption: "The highlighted edges connect all vertices with total cost 12; dashed edges were rejected because they would create cycles or cost more."
        },
        {
          type: "compare",
          title: "Greedy versus dynamic programming",
          left: {
            title: "Greedy",
            items: [
              "One choice at each step",
              "Never revisits a decision",
              "Usually faster and simpler",
              "Needs a proof of the greedy-choice property",
              "Can fail on some inputs"
            ]
          },
          right: {
            title: "Dynamic programming",
            items: [
              "Considers many subproblem solutions",
              "Builds a table of answers",
              "Usually more time and space",
              "Needs optimal substructure and overlap",
              "Systematically correct when applicable"
            ]
          }
        },
        {
          type: "example",
          title: "Why greedy fails for the travelling salesman",
          body: [
            "A salesperson must visit every city once and return to the start with minimum total distance. Greedily taking the nearest unvisited city can commit to an expensive edge later because the remaining choices have been constrained.",
            "For example, a nearest-neighbour tour may cost 14 while an optimal tour costs 11. The greedy choice was locally best but globally poor — there is no greedy-choice property here."
          ]
        },
        {
          type: "text",
          title: "Dijkstra's shortest-path algorithm",
          body: [
            "Dijkstra's algorithm maintains a set of vertices whose shortest distance is known. It repeatedly selects the unknown vertex with the smallest tentative distance, marks it known, and relaxes its outgoing edges: if the distance through the new vertex is smaller, update the neighbour's distance.",
            "This is greedy — always finalise the closest unknown vertex — and it is correct because all edge weights are non-negative. Negative edges break the reasoning and require Bellman–Ford instead."
          ]
        }
      ],
      takeaways: [
        "Divide and conquer needs independent subproblems; combine their answers.",
        "Backtracking = depth-first search plus pruning and undo.",
        "DP needs optimal substructure and overlapping subproblems.",
        "Greedy needs a proof that local choices extend to a global optimum.",
        "Prim and Dijkstra are greedy; TSP defeats naive greedy.",
        "Merge sort, binary search and max/min are divide and conquer."
      ],
      questions: [
        {
          q: "Which technique splits a problem into independent subproblems, solves them recursively, and combines the results?",
          options: ["Greedy", "Backtracking", "Divide and conquer", "Dynamic programming"],
          answer: 2,
          explain: "Divide and conquer explicitly divides, conquers recursively, then combines."
        },
        {
          q: "Which two properties are required for dynamic programming to help?",
          options: [
            "Sorted input and unique keys",
            "Optimal substructure and overlapping subproblems",
            "Negative weights and cycles",
            "Randomised pivots and balanced trees"
          ],
          answer: 1,
          explain: "Optimal substructure permits recursion; overlapping subproblems make memoisation valuable."
        },
        {
          q: "Backtracking abandons a branch when:",
          options: [
            "the branch is too long",
            "the partial solution cannot possibly satisfy the constraints",
            "the recursion stack is empty",
            "the input is sorted"
          ],
          answer: 1,
          explain: "Pruning removes branches that cannot lead to a valid solution, avoiding useless exploration."
        },
        {
          q: "A greedy algorithm is correct when the problem has:",
          options: [
            "overlapping subproblems",
            "the greedy-choice property",
            "negative edge weights",
            "no constraints"
          ],
          answer: 1,
          explain: "The greedy-choice property guarantees that a locally optimal choice can be part of a globally optimal solution."
        },
        {
          q: "Prim's algorithm builds a minimum spanning tree by repeatedly:",
          options: [
            "adding the cheapest edge that crosses from the tree to a new vertex",
            "sorting all edges and adding them arbitrarily",
            "removing the most expensive edge",
            "choosing the nearest city"
          ],
          answer: 0,
          explain: "Prim grows one tree by always taking the minimum-weight crossing edge."
        },
        {
          q: "Why does greedy nearest-neighbour fail for the travelling salesman problem?",
          options: [
            "It always finds the optimal tour",
            "A locally short edge can force a very long tour later",
            "It requires negative weights",
            "It cannot handle more than three cities"
          ],
          answer: 1,
          explain: "TSP lacks the greedy-choice property; early commitments can make the remaining tour expensive."
        },
        {
          q: "Which algorithm is an example of divide and conquer?",
          options: ["Prim's MST", "Merge sort", "Dijkstra's algorithm", "Linear search"],
          answer: 1,
          explain: "Merge sort divides the array, sorts each half recursively, and merges the results."
        },
        {
          q: "The recursion stack in backtracking is useful because it:",
          options: [
            "stores the table of subproblem answers",
            "remembers the choices on the current path so they can be undone",
            "sorts the input",
            "guarantees polynomial time"
          ],
          answer: 1,
          explain: "Each frame records the state before a choice, so returning from recursion restores the previous state."
        },
        {
          q: "Dynamic programming improves naive Fibonacci mainly by:",
          options: [
            "using a better pivot",
            "storing computed values instead of recomputing them",
            "sorting the inputs",
            "using negative weights"
          ],
          answer: 1,
          explain: "Memoisation or bottom-up tabulation removes the exponential duplication of subproblems."
        },
        {
          q: "Dijkstra's algorithm requires which condition on edge weights?",
          options: ["All weights equal", "Non-negative weights", "Negative weights allowed", "Weights must be integers"],
          answer: 1,
          explain: "With negative edges, a vertex finalised as closest might later be reachable by a shorter path."
        }
      ]
    },

    /* ============================================================
       LESSON 9
       ============================================================ */
    {
      id: 9,
      title: "Expression of Algorithms",
      tag: "Foundations",
      summary: "How to write algorithms so other people — and eventually compilers — can follow them: pseudocode conventions, control structures, functions and flowcharts.",
      duration: "45 min",
      outcomes: [
        "Write clear pseudocode using standard control structures.",
        "Distinguish functions from procedures.",
        "Apply the rules of flowchart construction.",
        "Translate a word problem into pseudocode and a flowchart."
      ],
      bigIdea: "An algorithm that cannot be communicated cannot be implemented, tested or analysed. Expression is part of the algorithm, not an afterthought.",
      sections: [
        {
          type: "text",
          title: "Why expression matters",
          body: [
            "The same algorithm can be expressed as pseudocode, a flowchart, a programming language, or a formal specification. Each notation hides some details and exposes others. Pseudocode exposes logic; flowcharts expose control flow; code exposes data types and machine details.",
            "This lesson focuses on the two notations used throughout the course — **pseudocode** and **flowcharts** — and on the conventions that keep them unambiguous."
          ]
        },
        {
          type: "callout",
          variant: "key",
          title: "Pseudocode",
          body: "A language-independent description of an algorithm that resembles real code but cannot be executed. It borrows syntax from languages such as C, Pascal or Java while using natural language where details are unimportant."
        },
        {
          type: "code",
          label: "Variable declaration and assignment",
          code: "Integer u, j;\ndouble I, h;\nBoolean b, s;\nDatatype g;          // general form\n\nx <- 8 + 0;          // assignment (also written :=)\nC := Expression;"
        },
        {
          type: "code",
          label: "Input and output",
          code: "Read(x);             // read a value into x\nPrint(sum);          // display a result\nPrint('Average = ', avg);"
        },
        {
          type: "text",
          title: "Control structures",
          body: [
            "Every algorithm can be built from a small set of control structures: sequence, selection and iteration. Pseudocode names them in plain words: **if/then/else**, **while/do**, **repeat/until**, **for**, **case**, and **goto**."
          ]
        },
        {
          type: "code",
          label: "Selection and iteration",
          code: "if condition then\n    sequence of statements\nelse\n    sequence of statements\nend if\n\nwhile condition do\n    sequence of statements\nend while\n\nrepeat\n    sequence of statements\nuntil condition\n\nfor i = 1 to n do\n    sequence of statements\nend for\n\ncase\n    condition 1: statements 1\n    condition 2: statements 2\n    default: statements\nend case"
        },
        {
          type: "callout",
          variant: "note",
          title: "Choosing a loop",
          body: "Use while when the number of iterations is unknown and may be zero. Use repeat/until when the body must run at least once. Use for when the number of iterations is known in advance."
        },
        {
          type: "text",
          title: "Functions and procedures",
          body: [
            "A **function** is an algorithm that returns a value. A **procedure** performs a job but does not return a value. Both group a sequence of statements under a name, take parameters, and may declare local variables."
          ]
        },
        {
          type: "compare",
          title: "Function versus procedure",
          left: {
            title: "Function",
            items: [
              "Returns a value",
              "Used inside expressions",
              "Example: largest(A, n) returns a number",
              "Ends with return(value)"
            ]
          },
          right: {
            title: "Procedure",
            items: [
              "Performs an action",
              "Called as a statement",
              "Example: printReport(A, n)",
              "No value returned to the caller"
            ]
          }
        },
        {
          type: "code",
          label: "Function to find the largest value",
          code: "Function largest(A[1:n])\nbegin\n    integer i, j;\n    j <- A[1];\n    for i = 2 to n do\n        if A[i] > j then\n            j <- A[i];\n        end if\n    end for\n    return j;\nend largest"
        },
        {
          type: "text",
          title: "Flowcharts",
          body: [
            "A flowchart shows the steps of a process as shapes joined by arrows. A rectangle is a process, a parallelogram is input/output, a diamond is a decision, and a rounded terminal marks start or stop. Connectors join breaks in the flow."
          ]
        },
        {
          type: "diagram",
          key: "flowchartSymbols",
          title: "Figure 9.1 — Flowchart symbols",
          caption: "The six basic symbols cover nearly every algorithm you will write in this course."
        },
        {
          type: "list",
          ordered: true,
          title: "Rules for drawing flowcharts",
          items: [
            "Join boxes with arrows, not plain lines.",
            "Each symbol has one entry at the top and one exit at the bottom — except decisions.",
            "A decision has two exits, usually labelled Yes and No.",
            "Flow normally goes downward; upward flows should stay short.",
            "Use connectors for page breaks and long jumps.",
            "Give subroutines their own independent flowcharts.",
            "Begin with a terminal or predefined-process symbol.",
            "End with a terminal or a deliberate continuous loop."
          ]
        },
        {
          type: "example",
          title: "Worked example — average of three numbers",
          body: [
            "Problem: read three integers and print their average.",
            "Pseudocode: declare sum and the three numbers; read n1, n2, n3; sum ← n1 + n2 + n3; average ← sum / 3; print average.",
            "The corresponding flowchart is a straight line: terminal → three input parallelograms (or one) → process for the sum → process for the average → output parallelogram → terminal. No decision is needed because there is no branch."
          ]
        },
        {
          type: "code",
          label: "Average of three numbers",
          code: "integer n1, n2, n3, sum;\ndouble average;\n\nRead(n1, n2, n3);\nsum <- n1 + n2 + n3;\naverage <- sum / 3;\nPrint(average);"
        },
        {
          type: "example",
          title: "Worked example — sum of a list of scores",
          body: [
            "This problem needs a loop because the number of scores is not fixed in advance. Initialise sum to zero, read a score, add it, and repeat while more scores remain. Finally print the sum.",
            "The flowchart's decision diamond is the loop control. The Yes branch returns to the read step; the No branch exits to output."
          ]
        },
        {
          type: "diagram",
          key: "flowchartSum",
          title: "Figure 9.2 — Flowchart for summing scores",
          caption: "A decision diamond implements the loop condition. The upward arrow is allowed because it is short and clearly labelled."
        },
        {
          type: "steps",
          title: "From problem statement to executable program",
          items: [
            { title: "State inputs and outputs", body: "What data is given, and what result is required?" },
            { title: "Write the steps in plain English", body: "Number them; keep each step small and definite." },
            { title: "Convert to pseudocode", body: "Add declarations, control structures and indentation." },
            { title: "Check correctness by hand", body: "Trace a small example and an edge case." },
            { title: "Translate to a programming language", body: "Choose data types, handle input/output, and test." }
          ]
        },
        {
          type: "callout",
          variant: "tip",
          title: "Writing readable pseudocode",
          body: "Indent every block, use meaningful names, keep one statement per line, and avoid language-specific tricks. If a reader can trace the algorithm without knowing your favourite language, the pseudocode is doing its job."
        }
      ],
      takeaways: [
        "Pseudocode is executable-looking but language-independent and not runnable.",
        "Sequence, selection and iteration are enough to express any algorithm.",
        "Functions return a value; procedures perform an action.",
        "Flowcharts use standard symbols and have strict entry/exit rules.",
        "Decision diamonds are the only symbols with two exits.",
        "Good expression makes correctness and analysis easier."
      ],
      questions: [
        {
          q: "Pseudocode is:",
          options: [
            "executable machine code",
            "a language-independent description that resembles real code",
            "a type of flowchart",
            "a formal mathematical proof"
          ],
          answer: 1,
          explain: "It models programming code but is not tied to a particular language and cannot be executed directly."
        },
        {
          q: "Which control structure executes its body at least once?",
          options: ["while", "for", "repeat/until", "if/then"],
          answer: 2,
          explain: "repeat/until tests the condition after the body, so the body always runs at least once."
        },
        {
          q: "A function differs from a procedure because a function:",
          options: [
            "takes no parameters",
            "returns a value",
            "cannot contain loops",
            "must be written in C"
          ],
          answer: 1,
          explain: "Functions return a value; procedures perform an action without returning one."
        },
        {
          q: "In a flowchart, the only symbol with two exits is the:",
          options: ["terminal", "process", "decision", "connector"],
          answer: 2,
          explain: "A decision diamond branches into Yes and No paths."
        },
        {
          q: "Which pseudocode statement assigns 8 to x?",
          options: ["Read(x);", "x <- 8;", "Print(x);", "if x = 8 then"],
          answer: 1,
          explain: "The arrow (or :=) denotes assignment."
        },
        {
          q: "Flowcharts should generally flow:",
          options: [
            "from bottom to top",
            "from top to bottom",
            "in a circle",
            "right to left only"
          ],
          answer: 1,
          explain: "Top-to-bottom flow is the standard; short upward flows are permitted for loops."
        },
        {
          q: "Which loop is most appropriate when the number of iterations is known in advance?",
          options: ["while", "repeat/until", "for", "goto"],
          answer: 2,
          explain: "A for loop expresses a known iteration count directly."
        },
        {
          q: "The main purpose of a connector in a flowchart is to:",
          options: [
            "perform arithmetic",
            "join breaks in the flow across pages or long jumps",
            "mark a decision",
            "read input"
          ],
          answer: 1,
          explain: "Connectors keep the diagram readable when lines would otherwise be long or cross pages."
        },
        {
          q: "Which is NOT a good pseudocode practice?",
          options: [
            "Indenting blocks",
            "Using meaningful variable names",
            "Relying on compiler-specific syntax",
            "Keeping one statement per line"
          ],
          answer: 2,
          explain: "Pseudocode should be language-independent, so compiler-specific tricks defeat its purpose."
        },
        {
          q: "A flowchart for the average of three numbers needs no decision symbol because:",
          options: [
            "the problem has no branch",
            "averages are always integers",
            "decisions are optional in every flowchart",
            "the numbers are read from a keyboard"
          ],
          answer: 0,
          explain: "The algorithm is a straight sequence of read, compute and print steps, with no conditional path."
        }
      ]
    },

    /* ============================================================
       LESSON 10
       ============================================================ */
    {
      id: 10,
      title: "Complexity of Problems: NP-Completeness",
      tag: "Theory",
      summary: "Why some problems seem inherently hard: the classes P and NP, decision versus optimisation, and how NP-completeness is proved by reduction.",
      duration: "60 min",
      outcomes: [
        "Distinguish decision problems from optimisation problems.",
        "Define the classes P, NP and NP-complete.",
        "Explain polynomial-time reduction and its direction.",
        "Outline the proof that travelling salesman is NP-complete."
      ],
      bigIdea: "Some problems are not merely unsolved — they are all connected. Solve one NP-complete problem efficiently and you solve them all.",
      sections: [
        {
          type: "text",
          title: "Problem complexity, not algorithm complexity",
          body: [
            "So far we have analysed particular algorithms. The **computational complexity of a problem** is the complexity of the most efficient algorithm that solves it. This is a property of the problem itself, independent of any one method.",
            "Some problems have polynomial-time algorithms and are called **tractable**. Others appear to require exponential or worse time and are called **intractable**. NP-completeness is the theory of the hardest problems in a large, important class."
          ]
        },
        {
          type: "callout",
          variant: "key",
          title: "Tractable versus intractable",
          body: "A problem is tractable if an algorithm solves it in O(nᵏ) time for some fixed k. It is intractable if no polynomial-time algorithm is known — and, for NP-complete problems, none is expected to exist unless P = NP."
        },
        {
          type: "compare",
          title: "Decision versus optimisation",
          left: {
            title: "Decision problem",
            items: [
              "Answer is yes or no",
              "Example: Is graph G 3-colourable?",
              "Example: Is there a tour of length ≤ k?",
              "Easier to study formally"
            ]
          },
          right: {
            title: "Optimisation problem",
            items: [
              "Find the best value",
              "Example: What is the chromatic number of G?",
              "Example: What is the shortest tour?",
              "Often solved via a decision subroutine"
            ]
          }
        },
        {
          type: "text",
          title: "Why decision problems are enough",
          body: [
            "If we can solve a decision problem efficiently, we can usually solve its optimisation version with a polynomial number of extra calls — often by binary search on the answer. For graph colouring, the chromatic number lies between 1 and n, so binary search needs only O(log n) calls to a 3-colouring-style decision routine.",
            "Since a logarithmic factor does not change polynomial-time solvability, complexity theory usually restricts attention to decision problems."
          ]
        },
        {
          type: "text",
          title: "The class P",
          body: [
            "A **deterministic** algorithm has only one possible action at every step; running it again on the same input always produces the same output. **P** is the class of decision problems that a deterministic algorithm can solve in polynomial time, O(nᵏ).",
            "Examples in P include: checking whether a list is sorted, set disjointness, shortest path with non-negative weights, 2-colouring (bipartiteness), and 2-SAT."
          ]
        },
        {
          type: "callout",
          variant: "note",
          title: "P is closed under complementation",
          body: "If a decision problem is in P, so is its complement: run the polynomial-time algorithm and reverse its yes/no answer. This is not known to hold for NP."
        },
        {
          type: "text",
          title: "The class NP",
          body: [
            "**NP** is the class of decision problems for which a claimed yes-solution can be **verified** in polynomial time by a deterministic algorithm. Equivalently, a non-deterministic algorithm can guess a candidate solution and check it in polynomial time.",
            "A non-deterministic algorithm has two phases: a **guessing phase**, which produces an arbitrary string y of polynomial length, and a **verification phase**, which checks that y is properly formatted and is a valid solution. If any guess leads to yes, the algorithm accepts the instance."
          ]
        },
        {
          type: "steps",
          title: "Verifying a graph colouring in NP",
          items: [
            { title: "Guess an assignment", body: "Assign one of k colours to every vertex — an arbitrary string of polynomial length." },
            { title: "Check the format", body: "Confirm that every vertex has exactly one colour from the allowed set." },
            { title: "Check the constraint", body: "For every edge, confirm the endpoints have different colours." },
            { title: "Answer", body: "If all checks pass, answer yes; otherwise answer no. Verification is polynomial." }
          ]
        },
        {
          type: "diagram",
          key: "npVenn",
          title: "Figure 10.1 — P, NP and NP-complete",
          caption: "Every problem in P is also in NP. NP-complete problems are the hardest problems in NP. Whether P = NP is the famous open question."
        },
        {
          type: "callout",
          variant: "key",
          title: "NP-complete",
          body: "A decision problem Q is NP-complete if (1) Q is in NP, and (2) every problem in NP can be reduced to Q in polynomial time. If any NP-complete problem is in P, then P = NP."
        },
        {
          type: "text",
          title: "Reductions",
          body: [
            "A **polynomial-time reduction** from problem A to problem B transforms every instance of A into an instance of B in polynomial time, preserving the yes/no answer. If B is easy, then A is easy; equivalently, if A is hard, then B is hard.",
            "To prove a new problem Q is NP-complete, first show Q is in NP, then choose a known NP-complete problem P and reduce P to Q. The direction matters: we reduce the known hard problem **to** the new problem, not the other way round."
          ]
        },
        {
          type: "diagram",
          key: "reduction",
          title: "Figure 10.2 — Reducing Hamiltonian cycle to travelling salesman",
          caption: "A polynomial transformation turns every Hamiltonian-cycle instance into a TSP instance with the same yes/no answer."
        },
        {
          type: "steps",
          title: "Proving travelling salesman NP-complete",
          items: [
            { title: "Show TSP is in NP", body: "Guess an ordering of cities and verify in polynomial time that it is a tour and that its length is at most k." },
            { title: "Choose a known NP-complete problem", body: "Hamiltonian cycle is known to be NP-complete." },
            { title: "Reduce Hamiltonian cycle to TSP", body: "Build a complete graph where existing edges have weight 1 and missing edges have a large weight; set the bound k equal to the number of vertices." },
            { title: "Argue equivalence", body: "A Hamiltonian cycle exists exactly when the TSP instance has a tour of length at most k." },
            { title: "Conclude", body: "TSP is in NP and a known NP-complete problem reduces to it, so TSP is NP-complete." }
          ]
        },
        {
          type: "example",
          title: "Other NP-complete problems",
          body: [
            "Hundreds of natural problems are NP-complete: graph colouring, clique, vertex cover, independent set, subset sum, Boolean satisfiability (SAT), and the Hamiltonian cycle problem. They arise in scheduling, routing, circuit design, timetabling and resource allocation.",
            "Their common property is remarkable: a polynomial-time algorithm for any one of them would immediately yield polynomial-time algorithms for all of them."
          ]
        },
        {
          type: "text",
          title: "What to do when a problem is NP-complete",
          body: [
            "In practice, NP-completeness is not a dead end. Exact algorithms can still work on small instances; approximation algorithms guarantee answers within a known factor of optimal; heuristics find good solutions quickly; and special cases may be tractable.",
            "The theory tells you where to aim: do not waste effort searching for a fast exact algorithm for a large NP-complete instance — exploit structure, accept approximation, or reduce the problem size."
          ]
        }
      ],
      takeaways: [
        "Problem complexity describes the best possible algorithm, not a particular one.",
        "P = problems solvable in polynomial time; NP = problems verifiable in polynomial time.",
        "Decision problems have yes/no answers; optimisation problems seek a best value.",
        "NP-complete problems are the hardest in NP: one fast solution solves all.",
        "To prove NP-completeness, show membership in NP and reduce a known NP-complete problem to it.",
        "Hamiltonian cycle reduces to travelling salesman, proving TSP NP-complete."
      ],
      questions: [
        {
          q: "The class P contains decision problems that can be:",
          options: [
            "solved by a deterministic algorithm in polynomial time",
            "verified by any algorithm in exponential time",
            "solved only by a non-deterministic algorithm",
            "solved only for small inputs"
          ],
          answer: 0,
          explain: "P is deterministic polynomial-time solvability."
        },
        {
          q: "The class NP contains decision problems whose yes-solutions can be:",
          options: [
            "solved in constant time",
            "verified in polynomial time",
            "guaranteed optimal",
            "solved without an algorithm"
          ],
          answer: 1,
          explain: "NP is about efficient verification of a claimed solution, not necessarily efficient discovery."
        },
        {
          q: "A problem whose answer is only yes or no is called a:",
          options: ["optimisation problem", "decision problem", "search problem", "tractable problem"],
          answer: 1,
          explain: "Decision problems ask a yes/no question. Optimisation problems seek a minimum or maximum value."
        },
        {
          q: "Which is an example of an optimisation problem?",
          options: [
            "Is graph G 3-colourable?",
            "Is there a path from s to t of length at most k?",
            "What is the shortest tour visiting all cities?",
            "Are all elements of S distinct?"
          ],
          answer: 2,
          explain: "The shortest-tour question asks for a best value; the others are yes/no questions."
        },
        {
          q: "If any NP-complete problem is shown to be in P, then:",
          options: ["P = NP", "NP becomes empty", "all problems become intractable", "P and NP are unrelated"],
          answer: 0,
          explain: "Every NP problem reduces to an NP-complete problem, so a polynomial solution for one solves all."
        },
        {
          q: "To prove that a new problem Q is NP-complete, you must show Q is in NP and:",
          options: [
            "reduce Q to a problem in P",
            "reduce a known NP-complete problem to Q",
            "show Q has no algorithm",
            "show Q is an optimisation problem"
          ],
          answer: 1,
          explain: "The known hard problem reduces to Q; this transfers hardness to Q."
        },
        {
          q: "Which problem is used in the lesson as the known NP-complete problem reduced to travelling salesman?",
          options: ["Sorting", "Hamiltonian cycle", "2-SAT", "Shortest path"],
          answer: 1,
          explain: "Hamiltonian cycle is known NP-complete; a polynomial reduction to TSP proves TSP NP-complete."
        },
        {
          q: "A deterministic algorithm is one that:",
          options: [
            "uses random numbers",
            "has exactly one action at each step and always produces the same output for the same input",
            "runs in exponential time",
            "cannot be implemented"
          ],
          answer: 1,
          explain: "Determinism means no choice points: the same input always yields the same execution and output."
        },
        {
          q: "Which of these decision problems is in P?",
          options: [
            "Is an arbitrary graph 3-colourable?",
            "Is there a Hamiltonian cycle?",
            "Is a graph 2-colourable (bipartite)?",
            "Is there a clique of size k?"
          ],
          answer: 2,
          explain: "2-colourability is equivalent to bipartiteness and can be checked in polynomial time by BFS/DFS."
        },
        {
          q: "NP-completeness is best described as:",
          options: [
            "a single algorithm",
            "a class of the hardest decision problems in NP",
            "a proof that P = NP",
            "a sorting technique"
          ],
          answer: 1,
          explain: "NP-complete problems are those in NP to which every NP problem reduces; they are the hardest members of NP."
        }
      ]
    }
  ]);
})();
