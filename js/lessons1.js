/* Lessons 1–5 — content data */
(function () {
  "use strict";

  window.LESSONS = (window.LESSONS || []).concat([
    /* ============================================================
       LESSON 1
       ============================================================ */
    {
      id: 1,
      title: "Introduction to Algorithms",
      tag: "Foundations",
      summary: "What an algorithm is, how it differs from a program, and the two classic tools for expressing one: pseudocode and flowcharts.",
      duration: "45 min",
      outcomes: [
        "State the difference between an algorithm and a program.",
        "Identify the characteristics every algorithm must satisfy.",
        "Use pseudocode and flowcharts as algorithm design tools.",
        "Read and construct a simple flowchart from a word problem."
      ],
      bigIdea: "An algorithm is the idea; a program is one concrete realisation of that idea. Good analysis compares ideas, not implementations.",
      sections: [
        {
          type: "text",
          title: "What is an algorithm?",
          body: [
            "An **algorithm** is a finite, step-by-step procedure that takes some input, performs definite operations, and produces a required result. It is precise enough that another person could follow it mechanically, yet abstract enough to be implemented in any programming language.",
            "The word comes from the ninth-century scholar al-Khwarizmi, but the most famous early algorithm is **Euclid's algorithm** for the greatest common divisor of two integers — still one of the most efficient algorithms in use today."
          ]
        },
        {
          type: "callout",
          variant: "key",
          title: "Definition",
          body: "An algorithm is an abstraction of a program to be executed on a physical machine. It is a finite sequence of definite instructions that solves a problem for every valid input."
        },
        {
          type: "compare",
          title: "Algorithm versus program",
          left: {
            title: "Algorithm",
            items: [
              "Abstract solution idea",
              "Written in pseudocode or a flowchart",
              "Independent of language and hardware",
              "Judged by correctness and complexity",
              "May have many implementations"
            ]
          },
          right: {
            title: "Program",
            items: [
              "Concrete implementation",
              "Written in a specific language",
              "Depends on compiler and machine",
              "Judged by tests and profiling",
              "One realisation of an algorithm"
            ]
          }
        },
        {
          type: "text",
          title: "Characteristics of a correct algorithm",
          body: [
            "Every algorithm must satisfy a small set of properties. Correctness comes first: a fast wrong answer is worthless. Only after correctness do we ask how **efficient** the algorithm is."
          ]
        },
        {
          type: "list",
          ordered: false,
          items: [
            "**Correctness** — it solves the problem for every valid input, including already-sorted data or repeated values.",
            "**Definiteness** — each operation is precisely defined, with no room for interpretation.",
            "**Unambiguity** — each step has exactly one meaning.",
            "**Effectiveness** — each step is basic enough to be carried out in finite time.",
            "**Finiteness** — the procedure terminates after a finite number of steps.",
            "**Inputs and outputs** — zero or more inputs, and one or more outputs."
          ]
        },
        {
          type: "callout",
          variant: "warn",
          title: "Correctness before speed",
          body: "A sorting algorithm must still work when the input is already sorted, reverse sorted, or contains duplicates. Efficiency is only meaningful once correctness is established."
        },
        {
          type: "text",
          title: "Designing and analysing algorithms",
          body: [
            "**Algorithmics** is the branch of computer science concerned with designing and analysing algorithms. Design means describing the method abstractly and proving it correct. Analysis means measuring the time and space it needs as a function of input size.",
            "Most algorithms are built from a handful of recurring strategies: divide and conquer, the greedy method, dynamic programming, graph search, backtracking, and branch and bound. You will meet each of these later in the course."
          ]
        },
        {
          type: "steps",
          title: "The analysis workflow",
          items: [
            { title: "Define the model of computation", body: "Usually the Random Access Machine (RAM) model: simple operations such as comparisons and assignments cost one unit." },
            { title: "Describe the algorithm", body: "Use a pseudocode whose syntax is close to C or Java but which is not executable." },
            { title: "Count the dominant operations", body: "Identify the basic operation inside the innermost loop and express its count as a function of n." },
            { title: "Express the result asymptotically", body: "Use Big-O, Big-Theta or Big-Omega to ignore constants and lower-order terms." }
          ]
        },
        {
          type: "text",
          title: "Expressing algorithms: pseudocode",
          body: [
            "**Pseudocode** is a generic way of describing an algorithm without the strict syntax of a programming language. It cannot be executed, but it models real code at roughly the same level of detail, so programmers who know different languages can still read it."
          ]
        },
        {
          type: "code",
          label: "Pseudocode conventions",
          code: "Integer u, j; double I, h; Boolean b, s;\n\nx <- 8 + 0;          // assignment (also written :=)\nRead(x);             // input\nPrint(sum);          // output\n\nif condition then\n    sequence of statements\nelse\n    sequence of statements\nend if\n\nwhile condition do\n    sequence of statements\nend while\n\nfor i = 1 to n do\n    sequence of statements\nend for\n\nrepeat\n    sequence of statements\nuntil condition"
        },
        {
          type: "text",
          title: "Expressing algorithms: flowcharts",
          body: [
            "A **flowchart** is a diagram of boxes, diamonds and arrows. Each shape represents a kind of step, and the arrows show the order in which steps occur. Flowcharts are excellent for communicating control flow to non-programmers."
          ]
        },
        {
          type: "diagram",
          key: "flowchartSymbols",
          title: "Figure 1.1 — The six basic flowchart symbols",
          caption: "Terminal, process, input/output, decision, connector and predefined process. These are enough for most algorithms in this course."
        },
        {
          type: "list",
          ordered: true,
          title: "General rules for flowcharting",
          items: [
            "Connect all boxes with arrows, not plain lines.",
            "Each symbol has one entry point at the top; exits are at the bottom — except for the decision symbol.",
            "A decision symbol has two exits, labelled Yes and No.",
            "Flow generally goes top to bottom; short upward flows are allowed.",
            "Use connectors to join breaks in the flow: across pages, or from bottom to top.",
            "Subroutines and interrupt programs have their own independent flowcharts.",
            "Start with a terminal or predefined-process symbol.",
            "End with a terminal symbol or a continuous loop."
          ]
        },
        {
          type: "example",
          title: "Worked example — adding six test scores",
          body: [
            "Problem: read a series of scores one at a time and print their total.",
            "Algorithm: (1) Start. (2) Set sum = 0. (3) Get a value. (4) sum = sum + value. (5) Go to step 3 for the next value. (6) Output sum. (7) Stop.",
            "Step 5 is the loop. In a real program the loop needs a stopping condition, such as 'while there are more scores' or 'for each of the six scores'."
          ]
        },
        {
          type: "diagram",
          key: "flowchartSum",
          title: "Figure 1.2 — Flowchart for summing scores",
          caption: "The decision diamond controls the loop: Yes returns to reading another score, No exits to print the total."
        },
        {
          type: "code",
          label: "Pseudocode for the same task",
          code: "sum <- 0\nread score\nwhile more scores do\n    sum <- sum + score\n    read score\nend while\nprint sum"
        },
        {
          type: "callout",
          variant: "tip",
          title: "Exam tip",
          body: "If asked to 'design an algorithm', state inputs, outputs, and numbered steps before drawing anything. The steps make the logic visible; the flowchart or pseudocode is just a notation for those steps."
        }
      ],
      takeaways: [
        "An algorithm is a finite, definite, effective procedure; a program is one implementation of it.",
        "Correctness and efficiency are separate questions — settle correctness first.",
        "Pseudocode and flowcharts are language-independent design tools.",
        "Flowcharts use six basic symbols; decision diamonds have two exits."
      ],
      questions: [
        {
          q: "Which statement best describes the difference between an algorithm and a program?",
          options: [
            "An algorithm is written in a programming language; a program is written in pseudocode.",
            "An algorithm is an abstract solution method; a program is a concrete implementation of it.",
            "A program is always more efficient than an algorithm.",
            "An algorithm must run on a computer; a program need not."
          ],
          answer: 1,
          explain: "An algorithm is the language-independent idea. A program is one implementation of that idea in a specific language, on a specific machine."
        },
        {
          q: "Which property requires that every step of an algorithm have exactly one meaning?",
          options: ["Finiteness", "Effectiveness", "Unambiguity", "Correctness"],
          answer: 2,
          explain: "Unambiguity means each step can be interpreted in only one way. Definiteness is closely related: each operation is precisely specified."
        },
        {
          q: "An algorithm is required to have:",
          options: [
            "at least one input and exactly one output",
            "zero or more inputs and one or more outputs",
            "exactly one input and zero or more outputs",
            "no inputs and no outputs"
          ],
          answer: 1,
          explain: "The standard definition allows zero or more inputs but requires one or more outputs — otherwise the algorithm produces no result."
        },
        {
          q: "Pseudocode is best characterised as:",
          options: [
            "machine code that can be executed directly",
            "a language-independent description that resembles real code",
            "a flowchart drawn with standard symbols",
            "a formal proof of correctness"
          ],
          answer: 1,
          explain: "Pseudocode is not executable; it borrows syntax from real languages so that the logic is easy to read and translate."
        },
        {
          q: "In a flowchart, which symbol has two exit points?",
          options: ["Terminal", "Process", "Decision", "Connector"],
          answer: 2,
          explain: "The decision diamond branches into Yes and No. Every other symbol normally has one exit at the bottom."
        },
        {
          q: "What is the purpose of a connector symbol in a flowchart?",
          options: [
            "To perform a calculation",
            "To join breaks in the flow, such as across pages",
            "To mark the start or end of the algorithm",
            "To read input from the user"
          ],
          answer: 1,
          explain: "Connectors let one flowchart continue elsewhere without drawing a long line — for example, from the bottom of a page to the top of the next."
        },
        {
          q: "Which of these is NOT one of the six basic flowchart symbols listed in the lesson?",
          options: ["Terminal", "Predefined process", "Database cylinder", "Connector"],
          answer: 2,
          explain: "The six basic symbols are terminal, process, input/output, decision, connector and predefined process. A database cylinder is a specialised symbol."
        },
        {
          q: "The statement 'sum <- 0' in pseudocode is an example of:",
          options: ["input", "assignment", "a decision", "a loop"],
          answer: 1,
          explain: "The arrow (or :=) assigns the value on the right to the variable on the left."
        },
        {
          q: "Why is correctness checked before efficiency?",
          options: [
            "Because a fast algorithm is always correct",
            "Because an incorrect algorithm gives a wrong answer even if it runs quickly",
            "Because efficiency is impossible to measure",
            "Because correctness guarantees logarithmic time"
          ],
          answer: 1,
          explain: "Efficiency only matters for an algorithm that solves the problem. A fast wrong answer is still wrong."
        },
        {
          q: "Which pair are both algorithm design strategies listed in the lesson?",
          options: [
            "Divide and conquer; dynamic programming",
            "Compiling; linking",
            "Sorting; debugging",
            "Encapsulation; inheritance"
          ],
          answer: 0,
          explain: "The lesson lists divide and conquer, greedy, dynamic programming, graph search, backtracking and branch and bound as design techniques."
        }
      ]
    },

    /* ============================================================
       LESSON 2
       ============================================================ */
    {
      id: 2,
      title: "Recurrence Relations: The Recursive Case",
      tag: "Analysis",
      summary: "How to describe the running time of a recursive algorithm, and three reliable ways to solve the resulting recurrence.",
      duration: "55 min",
      outcomes: [
        "Explain what a recurrence relation is and why recursion produces one.",
        "Identify the base case and recursive case of a recurrence.",
        "Solve recurrences by substitution, recursion trees and the master theorem.",
        "Analyse the Towers of Hanoi and Fibonacci algorithms."
      ],
      bigIdea: "If an algorithm calls itself, its cost calls itself too. A recurrence records that self-reference; solving it turns the record into a closed-form growth rate.",
      sections: [
        {
          type: "text",
          title: "Why recurrences appear",
          body: [
            "Many algorithms are **recursive**: they break a problem into smaller instances of the same problem. To analyse the running time of such an algorithm we write an equation in which T(n) appears on both sides. That equation is a **recurrence relation** — a recursive definition of a function.",
            "For example, T(n) = 2T(n/2) + n says: to solve a problem of size n, solve two problems of size n/2, then spend n steps combining them. That is exactly merge sort."
          ]
        },
        {
          type: "callout",
          variant: "key",
          title: "Definition",
          body: "A recurrence relation for a sequence expresses each term aₖ in terms of earlier terms aₖ₋₁, aₖ₋₂, … . The initial conditions fix the first few values; together they determine the whole sequence."
        },
        {
          type: "list",
          ordered: false,
          title: "Facts about a recursive solution",
          items: [
            "A recursive function calls itself.",
            "Each call solves an identical but smaller problem.",
            "The solution to at least one smallest problem — the **base case** — is known.",
            "Recursive calls must eventually reach the base case, or the recursion never stops."
          ]
        },
        {
          type: "steps",
          title: "Four questions for constructing a recursive solution",
          items: [
            { title: "How can the problem be defined in terms of a smaller problem of the same type?", body: "This gives the recursive case." },
            { title: "How does each call diminish the problem size?", body: "For example, n becomes n − 1, or n becomes n/2." },
            { title: "What instance can serve as the base case?", body: "Usually the smallest meaningful input, such as n = 0 or n = 1." },
            { title: "Will the diminishing sizes actually reach the base case?", body: "If not, the recursion is infinite." }
          ]
        },
        {
          type: "text",
          title: "Two classic recurrences",
          body: [
            "The factorial function satisfies factorial(n) = n × factorial(n − 1), with factorial(0) = 1. The Fibonacci sequence satisfies fib(n) = fib(n − 1) + fib(n − 2), with fib(0) = fib(1) = 1 in these notes.",
            "Both are mathematically elegant, but the naive recursive Fibonacci implementation is disastrously slow because it recomputes the same values again and again."
          ]
        },
        {
          type: "code",
          label: "Naive recursive Fibonacci",
          code: "fib(n):\n    if n <= 1 then\n        return 1\n    else\n        return fib(n - 1) + fib(n - 2)\n    end if"
        },
        {
          type: "diagram",
          key: "recursionTreeFib",
          title: "Figure 2.1 — Recursion tree for fib(5)",
          caption: "The highlighted fib(3) nodes are computed twice. Naive recursion takes exponential time; storing results takes linear time."
        },
        {
          type: "callout",
          variant: "tip",
          title: "Memoisation",
          body: "Keep an array of computed values. Before recursing, check whether the value is already known. This turns Fibonacci from O(2ⁿ) into O(n) and is the simplest example of dynamic programming."
        },
        {
          type: "text",
          title: "Towers of Hanoi",
          body: [
            "Three pegs hold N disks, each smaller than the one below it. Move the whole stack to another peg, one disk at a time, never placing a larger disk on a smaller one.",
            "The recursive strategy has three phases: move the top N − 1 disks to a spare peg, move the largest disk to the target, then move the N − 1 disks onto it. If T(N) is the number of moves, then T(1) = 1 and T(N) = 2T(N − 1) + 1."
          ]
        },
        {
          type: "diagram",
          key: "hanoi",
          title: "Figure 2.2 — The three phases of Towers of Hanoi",
          caption: "Solving N disks requires solving N − 1 disks twice, plus one move for the largest disk."
        },
        {
          type: "example",
          title: "Solving the Hanoi recurrence",
          body: [
            "T(1) = 1, T(2) = 3, T(3) = 7, T(4) = 15, T(5) = 31. The pattern is T(N) = 2ᴺ − 1.",
            "Proof by substitution: assume T(N − 1) = 2ᴺ⁻¹ − 1. Then T(N) = 2(2ᴺ⁻¹ − 1) + 1 = 2ᴺ − 2 + 1 = 2ᴺ − 1.",
            "So Hanoi takes exponential time. Even N = 64 would require about 584 billion years at one move per second — the legend's point exactly."
          ]
        },
        {
          type: "text",
          title: "Three ways to solve a recurrence",
          body: [
            "The course presents three standard methods. Use them in this order: try the master theorem first because it is fastest; use a recursion tree when the theorem does not apply; use substitution when you need to verify a guess or pin down constants."
          ]
        },
        {
          type: "table",
          title: "Comparison of solution methods",
          head: ["Method", "Idea", "Best used when"],
          rows: [
            ["Substitution", "Guess a closed form, then prove it by induction", "You already suspect the answer, or need exact constants"],
            ["Recursion tree", "Expand the recurrence into levels and sum each level", "The recurrence has an irregular or non-standard form"],
            ["Master theorem", "Apply a formula to T(n) = aT(n/b) + f(n)", "The recurrence is a standard divide-and-conquer form"]
          ]
        },
        {
          type: "text",
          title: "The master theorem",
          body: [
            "For T(n) = aT(n/b) + f(n), compare f(n) with n^(log_b a). There are three cases:"
          ]
        },
        {
          type: "table",
          head: ["Case", "Condition", "Solution"],
          rows: [
            ["1", "f(n) = Θ(n^(log_b a))", "T(n) = Θ(n^(log_b a) · log n)"],
            ["2", "f(n) = O(n^(log_b a − ε)) for some ε > 0", "T(n) = Θ(n^(log_b a))"],
            ["3", "f(n) = Ω(n^(log_b a + ε)) for some ε > 0, and the regularity condition holds", "T(n) = Θ(f(n))"]
          ],
          caption: "The theorem only applies when the recurrence has the form T(n) = aT(n/b) + f(n)."
        },
        {
          type: "example",
          title: "Worked example — merge sort",
          body: [
            "T(n) = 2T(n/2) + n. Here a = 2, b = 2, so n^(log_b a) = n¹ = n. The non-recursive term f(n) = n matches case 1.",
            "Therefore T(n) = Θ(n log n). A recursion tree shows the same thing: each of the log n levels sums to n."
          ]
        },
        {
          type: "callout",
          variant: "note",
          title: "Base cases matter",
          body: "When a recurrence does not state a base case, the course assumes T(1) = O(1). For time or space complexity of an algorithm this is a reasonable convention."
        }
      ],
      takeaways: [
        "A recurrence expresses the cost of a recursive algorithm in terms of smaller costs.",
        "Every recursion needs a base case and a strictly diminishing recursive case.",
        "Hanoi costs T(n) = 2T(n − 1) + 1 = 2ⁿ − 1 moves.",
        "Master theorem: compare f(n) with n^(log_b a); the larger term dominates.",
        "Merge sort's T(n) = 2T(n/2) + n solves to Θ(n log n)."
      ],
      questions: [
        {
          q: "A recurrence relation must include which two ingredients?",
          options: [
            "A base case and a recursive case",
            "A loop and a conditional",
            "An input array and an output array",
            "A compiler and a debugger"
          ],
          answer: 0,
          explain: "The base case anchors the sequence; the recursive case defines later terms from earlier ones."
        },
        {
          q: "For Towers of Hanoi, T(1) = 1 and T(n) = 2T(n − 1) + 1. What is T(5)?",
          options: ["15", "16", "31", "32"],
          answer: 2,
          explain: "T(2)=3, T(3)=7, T(4)=15, T(5)=31. The closed form is 2ⁿ − 1."
        },
        {
          q: "The closed form for the Hanoi recurrence is:",
          options: ["T(n) = n²", "T(n) = n log n", "T(n) = 2ⁿ − 1", "T(n) = 2n − 1"],
          answer: 2,
          explain: "Unrolling gives 1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1."
        },
        {
          q: "Why is naive recursive Fibonacci inefficient?",
          options: [
            "It uses too much stack space only",
            "It recomputes the same subproblems many times",
            "It cannot handle n = 1",
            "It requires a sorted input"
          ],
          answer: 1,
          explain: "The recursion tree contains many duplicate calls, such as fib(3) appearing more than once, giving exponential time."
        },
        {
          q: "Which method solves a recurrence by expanding it level by level and summing the work on each level?",
          options: ["Substitution", "Recursion tree", "Master theorem", "Binary search"],
          answer: 1,
          explain: "The recursion-tree method draws the recursive calls as a tree and adds the cost of each level."
        },
        {
          q: "For T(n) = 2T(n/2) + n, the master theorem gives:",
          options: ["Θ(n)", "Θ(n log n)", "Θ(n²)", "Θ(log n)"],
          answer: 1,
          explain: "a = 2, b = 2, so n^(log_b a) = n. Since f(n) = n, case 1 applies: Θ(n log n)."
        },
        {
          q: "The master theorem applies directly to which form?",
          options: [
            "T(n) = T(n − 1) + 1",
            "T(n) = 2T(n/2) + n",
            "T(n) = T(n − 1) + T(n − 2)",
            "T(n) = n² + 3n"
          ],
          answer: 1,
          explain: "The required form is T(n) = aT(n/b) + f(n). Only the second option matches it."
        },
        {
          q: "In a recurrence, the base case is important because it:",
          options: [
            "makes the algorithm run faster",
            "stops the recursion and anchors the sequence",
            "guarantees the algorithm uses no memory",
            "removes the need for analysis"
          ],
          answer: 1,
          explain: "Without a base case the recursive calls never terminate, and the sequence has no starting values."
        },
        {
          q: "Which recurrence describes merge sort?",
          options: [
            "T(n) = T(n − 1) + n",
            "T(n) = 2T(n/2) + n",
            "T(n) = 2T(n − 1) + 1",
            "T(n) = T(n/2) + 1"
          ],
          answer: 1,
          explain: "Merge sort solves two halves of size n/2 and merges them in linear time."
        },
        {
          q: "Memoising the recursive Fibonacci computation changes its time complexity from:",
          options: ["O(n) to O(log n)", "O(2ⁿ) to O(n)", "O(n²) to O(n log n)", "O(n log n) to O(n)"],
          answer: 1,
          explain: "Each value is computed once and stored, so the exponential number of repeated calls collapses to linear work."
        }
      ]
    },

    /* ============================================================
       LESSON 3
       ============================================================ */
    {
      id: 3,
      title: "Binary Search Trees and Hash Tables",
      tag: "Data Structures",
      summary: "Two ways to store a dynamic dictionary: ordered trees that support range queries, and hash tables that trade order for constant-time access.",
      duration: "60 min",
      outcomes: [
        "Define binary tree, BST, height, full and complete trees.",
        "Perform search, insertion and deletion in a BST.",
        "Explain hashing, collisions, load factor and probing.",
        "Choose between a BST and a hash table for a given task."
      ],
      bigIdea: "A BST keeps keys ordered and gives O(log n) search when balanced. A hash table gives O(1) expected search by computing the address instead of searching for it.",
      sections: [
        {
          type: "text",
          title: "Tree vocabulary",
          body: [
            "A **binary tree** consists of nodes and branches. One special node, the **root**, is the starting point. Each node has at most two children, called the left child and the right child; a node with no children is a **leaf**, and a non-leaf is an **internal node**.",
            "The **depth** of a node is its distance in branches from the root; the root has depth 0. The **height** of a tree is the maximum depth at which a node occurs — equivalently, the distance from the root to the farthest leaf."
          ]
        },
        {
          type: "list",
          ordered: false,
          title: "Useful tree definitions",
          items: [
            "**Full** — every node above the last level has two children; no missing nodes.",
            "**Complete** — full down to the second-last level, with the last level filled from left to right.",
            "**Balanced** — at every node, the heights of the left and right subtrees differ by at most 1.",
            "**Skewed** — every node has only a left child, or only a right child; the tree behaves like a linked list."
          ]
        },
        {
          type: "callout",
          variant: "key",
          title: "Binary search tree property",
          body: "For every node N, all values in the left subtree are less than N, and all values in the right subtree are greater than N. This must hold for every node, not just the root."
        },
        {
          type: "diagram",
          key: "bst",
          title: "Figure 3.1 — A binary search tree",
          caption: "Inserting 20 compares against 38, 14, 23 and 18 before attaching it as a new leaf."
        },
        {
          type: "text",
          title: "Searching and inserting",
          body: [
            "Search and insertion follow the same path. Start at the root: if the target equals the node, stop; if it is smaller, go left; if it is larger, go right. Search ends when the key is found or an empty subtree is reached. Insertion places the new key exactly where that empty subtree was."
          ]
        },
        {
          type: "code",
          label: "Recursive insert",
          code: "insert(node, item):\n    if node is null then\n        return new node(item)\n    if item = node.data then\n        error: duplicate key\n    else if item < node.data then\n        node.left  <- insert(node.left, item)\n    else\n        node.right <- insert(node.right, item)\n    return node"
        },
        {
          type: "text",
          title: "Deleting from a BST",
          body: [
            "Deletion has three cases. A leaf is simply removed. A node with one child is bypassed: its parent points directly to that child. A node with two children is replaced by its **inorder successor** — the smallest key in its right subtree, found by going right once and then left as far as possible."
          ]
        },
        {
          type: "diagram",
          key: "bstDelete",
          title: "Figure 3.2 — The three deletion cases",
          caption: "Case 3 preserves the ordering: the successor is the next-largest key, so it can occupy the deleted node's position."
        },
        {
          type: "steps",
          title: "Deleting a node with two children",
          items: [
            { title: "Locate the node", body: "Search as usual." },
            { title: "Find its inorder successor", body: "Go to the right child, then keep going left until there is no left child." },
            { title: "Copy the successor's key", body: "Overwrite the deleted node's key with the successor's key." },
            { title: "Remove the successor", body: "The successor has no left child, so it can be removed using case 1 or case 2." }
          ]
        },
        {
          type: "table",
          title: "BST operation costs",
          head: ["Operation", "Balanced tree", "Skewed tree"],
          rows: [
            ["Search", "O(log n)", "O(n)"],
            ["Insert", "O(log n)", "O(n)"],
            ["Delete", "O(log n)", "O(n)"],
            ["Inorder traversal", "O(n)", "O(n)"]
          ],
          caption: "An inorder traversal of a BST visits keys in ascending order."
        },
        {
          type: "callout",
          variant: "warn",
          title: "Sorted input is the enemy",
          body: "Inserting keys in ascending order produces a right-skewed tree whose height is n. Searching then degenerates to a linear scan. Balanced variants such as AVL and red-black trees rebalance after each update to keep height O(log n)."
        },
        {
          type: "text",
          title: "Hash tables",
          body: [
            "A **hash table** stores data in an array and uses a **hash function** to map each key to an array index. Because computing hash(key) and indexing an array are constant-time operations, hashing can support constant-time search in the ideal case.",
            "Keys may be integers, strings or more complex objects, but a hash value is always an integer. The division-remainder method, h(k) = k mod m, is a simple and common choice."
          ]
        },
        {
          type: "callout",
          variant: "key",
          title: "Collision",
          body: "A collision occurs when two different keys hash to the same table position. Direct addressing — a perfect one-to-one mapping — is rare in practice, so every real hash table needs a collision-resolution strategy."
        },
        {
          type: "list",
          ordered: false,
          title: "Common hash functions",
          items: [
            "**Division remainder** — h(k) = k mod m; fast and uniform when m is chosen well.",
            "**Folding** — split a long key into pieces and add the pieces, optionally reversing some digits.",
            "**Mid-square** — square the key and take middle digits.",
            "**Random hashing** — use a seeded generator and normalise its output."
          ]
        },
        {
          type: "diagram",
          key: "hashChaining",
          title: "Figure 3.3 — Separate chaining",
          caption: "Each bucket is the head of a linked list. Colliding keys are appended to the chain instead of displacing one another."
        },
        {
          type: "text",
          title: "Load factor",
          body: [
            "The **load factor** is α = n / m, where n is the number of stored elements and m is the number of buckets. It estimates the average chain length under uniform hashing. With m = 130 buckets and n = 260 elements, α = 2, so a search examines about two elements on average.",
            "When α grows too large, performance degrades. Real implementations resize the table — usually doubling m and rehashing every key — to keep α near a constant such as 0.75."
          ]
        },
        {
          type: "diagram",
          key: "linearProbing",
          title: "Figure 3.4 — Linear probing",
          caption: "On collision, step forward one slot at a time, wrapping around at the end of the table."
        },
        {
          type: "steps",
          title: "Inserting keys 28, 19, 59, 68, 89 with linear probing (m = 10)",
          items: [
            { title: "28 mod 10 = 8", body: "Slot 8 is free, so 28 goes there." },
            { title: "19 mod 10 = 9", body: "Slot 9 is free, so 19 goes there." },
            { title: "59 mod 10 = 9", body: "Occupied; try 0, which is free. Place 59 in slot 0." },
            { title: "68 mod 10 = 8", body: "Occupied; 9 is occupied; place 68 in slot 1." },
            { title: "89 mod 10 = 9", body: "9, 0 and 1 are occupied; place 89 in slot 2." }
          ]
        },
        {
          type: "compare",
          title: "Linear probing versus chaining",
          left: {
            title: "Linear probing",
            items: [
              "All entries live in the array",
              "No extra pointers",
              "Suffers from primary clustering",
              "Deletion needs tombstones",
              "Cache-friendly"
            ]
          },
          right: {
            title: "Separate chaining",
            items: [
              "Each bucket points to a list",
              "Handles high load gracefully",
              "Extra memory for links",
              "Simple deletion",
              "Performance depends on chain length"
            ]
          }
        },
        {
          type: "text",
          title: "Quadratic probing",
          body: [
            "Instead of trying slots f(k)+1, f(k)+2, f(k)+3, …, quadratic probing tries f(k)+1², f(k)+2², f(k)+3², … . The jumps reduce primary clustering, although a milder secondary clustering remains. With the earlier keys, 89 would jump from 9 to 0 (occupied) and then to 3, skipping the cluster at 1 and 2."
          ]
        },
        {
          type: "table",
          title: "BST versus hash table",
          head: ["Criterion", "Binary search tree", "Hash table"],
          rows: [
            ["Average search", "O(log n)", "O(1) expected"],
            ["Worst-case search", "O(n) if skewed", "O(n) if all keys collide"],
            ["Ordered traversal", "Yes, inorder is sorted", "No"],
            ["Range queries", "Natural", "Poor"],
            ["Memory overhead", "Two child pointers per node", "Array plus collision structure"],
            ["Best for", "Ordered data, ranges", "Exact-key lookup"]
          ]
        }
      ],
      takeaways: [
        "The BST property must hold at every node: left < node < right.",
        "Inorder traversal of a BST produces sorted output.",
        "Deletion has three cases; the two-child case uses the inorder successor.",
        "A BST is O(log n) only when balanced; sorted insertions make it O(n).",
        "Hash tables use a hash function plus collision resolution; α = n/m measures fullness.",
        "Hashing is ideal for exact lookups; BSTs are better when order matters."
      ],
      questions: [
        {
          q: "In a binary search tree, the left subtree of a node contains:",
          options: [
            "values greater than the node",
            "values less than the node",
            "values equal to the node only",
            "no values"
          ],
          answer: 1,
          explain: "The defining property is left subtree < node < right subtree, at every node."
        },
        {
          q: "An inorder traversal of a BST visits the keys in:",
          options: ["random order", "descending order", "ascending order", "level order"],
          answer: 2,
          explain: "Inorder means left subtree, then node, then right subtree — which yields sorted ascending order."
        },
        {
          q: "When deleting a node with two children, it is replaced by its:",
          options: ["left child", "right child", "inorder successor", "root"],
          answer: 2,
          explain: "The inorder successor is the next-largest key and preserves the BST ordering."
        },
        {
          q: "A BST built by inserting keys in ascending order becomes:",
          options: ["perfectly balanced", "a skewed tree with O(n) search", "a complete tree", "a hash table"],
          answer: 1,
          explain: "Each new key is larger than all previous ones, so it always goes right, producing a linked-list-shaped tree."
        },
        {
          q: "The load factor of a hash table is defined as:",
          options: ["m / n", "n / m", "n × m", "n − m"],
          answer: 1,
          explain: "α = n/m, the number of elements divided by the number of buckets."
        },
        {
          q: "A hash table with 130 buckets and 260 elements has load factor:",
          options: ["0.5", "1", "2", "130"],
          answer: 2,
          explain: "α = 260 / 130 = 2, so chains average two elements under uniform hashing."
        },
        {
          q: "With m = 10 and linear probing, where does key 68 go if slots 8 and 9 are occupied?",
          options: ["Slot 6", "Slot 7", "Slot 0", "Slot 1"],
          answer: 3,
          explain: "68 mod 10 = 8. Slots 8 and 9 are full, so probe 0 (already holding 59), then 1, which is free."
        },
        {
          q: "Quadratic probing differs from linear probing because it:",
          options: [
            "uses a linked list for collisions",
            "tries offsets 1, 4, 9, … instead of 1, 2, 3, …",
            "never has collisions",
            "requires the table to be sorted"
          ],
          answer: 1,
          explain: "Quadratic probing steps by squares, which reduces primary clustering."
        },
        {
          q: "Which task is a hash table generally WORSE at than a BST?",
          options: [
            "Exact-key lookup",
            "Inserting a new key",
            "Returning all keys in sorted order",
            "Deleting a key"
          ],
          answer: 2,
          explain: "Hashing destroys ordering. A BST supports ordered traversal and range queries naturally."
        },
        {
          q: "A complete binary tree of height h is one in which:",
          options: [
            "every leaf is at level h",
            "all levels except possibly the last are full, and the last is filled left to right",
            "every node has exactly one child",
            "the left and right subtrees have equal height at every node"
          ],
          answer: 1,
          explain: "Completeness fills levels top to bottom and left to right. 'Every leaf at level h' describes a full/perfect tree."
        }
      ]
    },

    /* ============================================================
       LESSON 4
       ============================================================ */
    {
      id: 4,
      title: "Performance and Analysis of Algorithms",
      tag: "Analysis",
      summary: "How to compare algorithms independently of hardware, language and data — using asymptotic notation and case analysis.",
      duration: "50 min",
      outcomes: [
        "Distinguish time complexity from space complexity.",
        "State the formal definitions of O, Θ and Ω.",
        "Perform worst-case, best-case and average-case analysis.",
        "Explain why implementation timings are a poor basis for comparison."
      ],
      bigIdea: "Measure the algorithm, not the machine. Asymptotic notation strips away hardware, language and constant factors so that the underlying growth can be compared.",
      sections: [
        {
          type: "text",
          title: "Two dimensions of performance",
          body: [
            "The effectiveness of an algorithm is characterised by its **time complexity** — how the number of operations grows with input size — and its **space complexity** — how much extra memory it needs. Time is usually the scarcer resource, so most of this course focuses on it.",
            "For modern machines, memory is often cheap, but time still determines whether a solution is practical at scale."
          ]
        },
        {
          type: "compare",
          title: "Time versus space",
          left: {
            title: "Time complexity",
            items: [
              "Counts steps or basic operations",
              "Affected by loops and recursion",
              "Measured as a function of n",
              "Often traded for extra memory"
            ]
          },
          right: {
            title: "Space complexity",
            items: [
              "Counts memory cells used",
              "Includes arrays, objects and recursion stack",
              "Also measured as a function of n",
              "Can be reduced by recomputing instead of storing"
            ]
          }
        },
        {
          type: "text",
          title: "Counting operations",
          body: [
            "A **basic operation** is the operation that contributes most to total running time — typically the comparison or arithmetic inside the innermost loop. We count how many times it executes rather than timing the program.",
            "For example, `count = count + 1` costs a constant c₁, `sum = sum + count` costs c₂, and the pair costs c₁ + c₂. Summing such costs over loops gives a cost function T(n)."
          ]
        },
        {
          type: "callout",
          variant: "warn",
          title: "Why not just run both programs?",
          body: "Timing compares implementations, not algorithms. Results change with programming style, compiler optimisations, CPU speed, cache size and the particular test data. Mathematical analysis avoids all of these confounds."
        },
        {
          type: "text",
          title: "Asymptotic notation",
          body: [
            "Asymptotic analysis describes behaviour as n grows without bound. It ignores constant factors and lower-order terms, keeping only the dominant growth. Three notations are standard: O for an upper bound, Ω for a lower bound, and Θ for a tight bound."
          ]
        },
        {
          type: "diagram",
          key: "asymptoticBounds",
          title: "Figure 4.1 — O, Θ and Ω graphically",
          caption: "Beyond n₀, O stays below c·g, Ω stays above c·g, and Θ stays between c₁·g and c₂·g."
        },
        {
          type: "table",
          title: "Formal definitions",
          head: ["Notation", "Meaning", "Condition"],
          rows: [
            ["f(n) = O(g(n))", "g is an asymptotic upper bound", "0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀"],
            ["f(n) = Ω(g(n))", "g is an asymptotic lower bound", "0 ≤ c·g(n) ≤ f(n) for all n ≥ n₀"],
            ["f(n) = Θ(g(n))", "g is an asymptotically tight bound", "0 ≤ c₁·g(n) ≤ f(n) ≤ c₂·g(n) for all n ≥ n₀"]
          ],
          caption: "c, c₁, c₂ and n₀ are positive constants. Θ is both O and Ω."
        },
        {
          type: "example",
          title: "Reading the definitions",
          body: [
            "2n² = O(n²): choose c = 1 and n₀ = 2. For every n ≥ 2, 2n² ≤ 1 · n² is false — so a larger c is needed; with c = 2 it holds for all n ≥ 1. The point is that some constant must exist, not that any particular one works.",
            "n²/2 − 2n = Θ(n²): choose c₁ = 1/4, c₂ = 1/2 and n₀ = 8. Beyond n₀ the quadratic term dominates the linear term, so the function is trapped between two constant multiples of n².",
            "√n = Ω(log n): choose c = 1 and n₀ = 16. Every sufficiently large square root eventually exceeds the logarithm."
          ]
        },
        {
          type: "callout",
          variant: "key",
          title: "Θ is stronger than O",
          body: "If f(n) = Θ(g(n)), then f(n) = O(g(n)) and f(n) = Ω(g(n)). A Θ bound pins the growth rate; an O bound only caps it. Saying 'n = O(n²)' is technically true but loose."
        },
        {
          type: "text",
          title: "Best, worst and average case",
          body: [
            "The same algorithm can take different amounts of time on different inputs of the same size. Sequential search finds the target immediately in the best case, after n comparisons in the worst case, and after about n/2 comparisons on average.",
            "Worst-case analysis is the most common because it gives a guarantee: the algorithm will never take longer than this. Average-case analysis requires assumptions about the distribution of inputs, which are often hard to justify."
          ]
        },
        {
          type: "table",
          head: ["Analysis", "Question answered", "Example: sequential search"],
          rows: [
            ["Worst case", "Maximum steps over all inputs of size n", "Target absent or last → O(n)"],
            ["Best case", "Minimum steps over all inputs of size n", "Target first → O(1)"],
            ["Average case", "Expected steps over a stated input distribution", "About n/2 → O(n)"]
          ]
        },
        {
          type: "steps",
          title: "The scientific method for performance",
          items: [
            { title: "Observe", body: "Measure running time precisely for several input sizes." },
            { title: "Hypothesise", body: "Propose a growth model consistent with the measurements." },
            { title: "Predict", body: "Use the model to predict times at new input sizes." },
            { title: "Verify", body: "Measure again and compare with the prediction." },
            { title: "Validate", body: "Repeat until the model and observations agree." }
          ]
        },
        {
          type: "text",
          title: "Memory usage",
          body: [
            "On a typical 64-bit machine, an object has about 16 bytes of overhead, references occupy 8 bytes, and arrays add header information. Counting variables and weighting them by their type gives an estimate of space complexity.",
            "Space analysis matters most for recursive algorithms, where every pending call occupies stack space, and for algorithms that build auxiliary arrays or tables."
          ]
        },
        {
          type: "list",
          ordered: false,
          title: "Practical rules of thumb",
          items: [
            "A sequence of constant-time statements is still constant time.",
            "A loop that runs n times multiplies the cost of its body by n.",
            "Nested loops multiply their iteration counts.",
            "Halving the problem each iteration produces a logarithmic factor.",
            "Recursion adds stack space proportional to the depth of recursion."
          ]
        }
      ],
      takeaways: [
        "Time and space complexity describe different resources; both matter.",
        "O is an upper bound, Ω a lower bound, and Θ a tight two-sided bound.",
        "Worst-case analysis gives the most useful guarantee for practical systems.",
        "Constants and lower-order terms are ignored because they do not affect long-run growth.",
        "Counting basic operations is more portable than timing programs."
      ],
      questions: [
        {
          q: "Which notation gives an asymptotically tight bound?",
          options: ["O", "Ω", "Θ", "Ω and O separately"],
          answer: 2,
          explain: "Θ(g(n)) means f(n) is bounded both above and below by constant multiples of g(n)."
        },
        {
          q: "f(n) = O(g(n)) formally means there exist positive constants c and n₀ such that:",
          options: [
            "f(n) ≥ c·g(n) for all n ≥ n₀",
            "0 ≤ f(n) ≤ c·g(n) for all n ≥ n₀",
            "f(n) = c·g(n) for all n",
            "f(n) ≤ g(n) for all n"
          ],
          answer: 1,
          explain: "O provides an upper bound within a constant factor, eventually."
        },
        {
          q: "If f(n) = Θ(g(n)), which statement is guaranteed?",
          options: [
            "f(n) = O(g(n)) and f(n) = Ω(g(n))",
            "f(n) = O(g(n)) but not Ω(g(n))",
            "f(n) = Ω(g(n)) but not O(g(n))",
            "f(n) grows faster than g(n)"
          ],
          answer: 0,
          explain: "Θ is the intersection of O and Ω: both bounds hold."
        },
        {
          q: "Worst-case analysis reports the:",
          options: [
            "minimum time over all inputs of size n",
            "maximum time over all inputs of size n",
            "average time over random inputs",
            "time on the programmer's test data"
          ],
          answer: 1,
          explain: "Worst case is an upper bound on running time for any input of size n."
        },
        {
          q: "For sequential search on an unsorted array of n items, the worst case is:",
          options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
          answer: 2,
          explain: "The target may be last or absent, requiring all n comparisons."
        },
        {
          q: "Why is timing two implementations a poor way to compare algorithms?",
          options: [
            "Timing is always wrong",
            "Results depend on hardware, language, compiler and test data",
            "Algorithms cannot be implemented",
            "Running time is not related to complexity"
          ],
          answer: 1,
          explain: "Implementation and environment differences can mask the underlying algorithmic efficiency."
        },
        {
          q: "Which is the basic operation in a simple loop that finds the maximum of an array?",
          options: [
            "Declaring the array",
            "Comparing the current element with the running maximum",
            "Printing the result",
            "Allocating the array"
          ],
          answer: 1,
          explain: "The comparison executes once per element and dominates the running time."
        },
        {
          q: "A loop runs n times and each iteration performs a constant number of operations. The complexity is:",
          options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
          answer: 2,
          explain: "Total work is a constant times n, which is O(n)."
        },
        {
          q: "Which analysis requires assumptions about the probability distribution of inputs?",
          options: ["Worst case", "Best case", "Average case", "Amortised case"],
          answer: 2,
          explain: "Average-case analysis averages over an assumed input distribution, which must be justified."
        },
        {
          q: "Space complexity of a recursive algorithm includes:",
          options: [
            "only the input array",
            "only the output value",
            "the recursion stack in addition to data structures",
            "only the constants used"
          ],
          answer: 2,
          explain: "Each pending recursive call consumes stack space, so depth contributes to space complexity."
        }
      ]
    },

    /* ============================================================
       LESSON 5
       ============================================================ */
    {
      id: 5,
      title: "Algorithm Efficiency and Growth Rates",
      tag: "Analysis",
      summary: "Order of growth as the practical language of efficiency: how to simplify cost functions and rank algorithms by their long-run behaviour.",
      duration: "45 min",
      outcomes: [
        "Define time and space efficiency.",
        "Choose an appropriate input-size measure and basic operation.",
        "Apply the properties of growth-rate functions to simplify expressions.",
        "Rank common growth rates and interpret their practical impact."
      ],
      bigIdea: "For large inputs, the shape of the cost curve matters far more than its exact height. Learn the shapes: constant, logarithmic, linear, linearithmic, quadratic and exponential.",
      sections: [
        {
          type: "text",
          title: "Efficiency has two faces",
          body: [
            "**Time efficiency** indicates how fast an algorithm produces a solution. **Space efficiency** describes the extra memory it requires. Modern hardware has made space less of a constraint for many problems, but time remains the central challenge.",
            "When we say an algorithm is 'efficient', we usually mean that its time requirement grows slowly as the input grows."
          ]
        },
        {
          type: "text",
          title: "Input size and basic operation",
          body: [
            "Efficiency is expressed as a function of a parameter n, the **input size**. What counts as size depends on the problem: the number of elements for sorting, the number of disks for Hanoi, the number of vertices and edges for a graph.",
            "We then identify the **basic operation** — the one contributing most to total running time, usually the most time-consuming operation in the innermost loop — and count how many times it executes."
          ]
        },
        {
          type: "example",
          title: "Two competing algorithms",
          body: [
            "Algorithm A requires 5n² time units; Algorithm B requires 7n time units. For tiny n, A may look acceptable, but as n grows the n² term dominates.",
            "At n = 10: A = 500, B = 70. At n = 100: A = 50,000, B = 700. At n = 1,000: A = 5,000,000, B = 7,000. The constant 5 is irrelevant compared with the exponent."
          ]
        },
        {
          type: "diagram",
          key: "growthChart",
          title: "Figure 5.1 — Common growth-rate functions",
          caption: "Constant and logarithmic curves stay low; linear and n log n remain practical; quadratic, exponential and factorial quickly become infeasible."
        },
        {
          type: "diagram",
          key: "complexityLadder",
          title: "Figure 5.2 — The complexity ladder",
          caption: "From fastest-growing input tolerance at the top to slowest at the bottom. Each step down allows dramatically larger inputs within the same time budget."
        },
        {
          type: "callout",
          variant: "key",
          title: "Definition of order",
          body: "Algorithm A is order f(n) — written O(f(n)) — if there exist constants k and n₀ such that A requires no more than k·f(n) time units for every problem of size n ≥ n₀."
        },
        {
          type: "example",
          title: "Proving an order bound",
          body: [
            "Suppose an algorithm requires n² − 3n + 10 seconds. We want constants k and n₀ with k·n² ≥ n² − 3n + 10 for all n ≥ n₀.",
            "Choose k = 3. Then 3n² − (n² − 3n + 10) = 2n² + 3n − 10, which is positive for n ≥ 2. So the algorithm is O(n²), with k = 3 and n₀ = 2."
          ]
        },
        {
          type: "list",
          ordered: true,
          title: "Properties of growth-rate functions",
          items: [
            "**Drop lower-order terms.** If an algorithm is O(n³ + 4n² + 3n), it is O(n³). The highest-order term dominates for large n.",
            "**Drop multiplicative constants.** If an algorithm is O(5n³), it is O(n³).",
            "**Combine additively.** O(f(n)) + O(g(n)) = O(f(n) + g(n)); the result simplifies to the dominant term.",
            "**Constants do not change the class.** 100n² is still quadratic, even though it is slower than n³ for small n."
          ]
        },
        {
          type: "table",
          title: "Simplifying cost expressions",
          head: ["Original expression", "Dominant term", "Order"],
          rows: [
            ["n³ + 4n² + 3n", "n³", "O(n³)"],
            ["5n² − 4n + 8", "n²", "O(n²)"],
            ["7n + 100", "n", "O(n)"],
            ["2n log n + 5n", "n log n", "O(n log n)"],
            ["3 · 2ⁿ + n¹⁰⁰", "2ⁿ", "O(2ⁿ)"]
          ],
          caption: "A common exam trap: n³ + 4n² + 3n is O(n³), not O(n²)."
        },
        {
          type: "callout",
          variant: "warn",
          title: "Frequently mis-marked",
          body: "The JKUAT notes contain a typo that says O(n³ + 4n² + 3n) is O(n²). The correct order is O(n³): the cubic term dominates every lower power as n grows."
        },
        {
          type: "text",
          title: "Why the order matters in practice",
          body: [
            "Order-of-magnitude analysis focuses on large problems. If the problem size is always small, efficiency can often be ignored and the simplest correct algorithm is best.",
            "When selecting a data structure, consider which operations occur most often. An array supports O(1) retrieval but costly insertion; a linked list supports cheap insertion but O(n) retrieval. The right choice depends on the workload, not on a universal ranking."
          ]
        },
        {
          type: "table",
          title: "What different growth rates buy you",
          head: ["Complexity", "n = 10", "n = 100", "n = 1,000"],
          rows: [
            ["O(log n)", "~3", "~7", "~10"],
            ["O(n)", "10", "100", "1,000"],
            ["O(n log n)", "~33", "~664", "~9,966"],
            ["O(n²)", "100", "10,000", "1,000,000"],
            ["O(2ⁿ)", "1,024", "~1.3 × 10³⁰", "astronomical"]
          ],
          caption: "Illustrative operation counts. A better complexity class tolerates far larger inputs."
        },
        {
          type: "list",
          ordered: false,
          title: "Practical guidance",
          items: [
            "Compare algorithms by growth rate, not by coding tricks that save a few operations.",
            "Prefer an easily understood program when the efficiency gain is small.",
            "Weigh time against memory: caching results can trade space for time.",
            "Remember that asymptotic analysis describes large n; constants can matter for small inputs."
          ]
        }
      ],
      takeaways: [
        "Time efficiency is about speed; space efficiency is about memory.",
        "Input size and basic-operation count turn a program into a function of n.",
        "O(f(n)) means the cost is bounded by a constant multiple of f(n) for large n.",
        "Drop constants and lower-order terms when finding the order.",
        "n³ + 4n² + 3n is O(n³); 5n² − 4n + 8 is O(n²).",
        "Choose data structures based on how often each operation is used."
      ],
      questions: [
        {
          q: "The two main kinds of algorithm efficiency are:",
          options: [
            "compile-time and run-time",
            "time and space",
            "best-case and worst-case",
            "recursive and iterative"
          ],
          answer: 1,
          explain: "Time efficiency concerns running time; space efficiency concerns memory usage."
        },
        {
          q: "If an algorithm requires 5n² − 4n + 8 time units, its order of growth is:",
          options: ["O(n)", "O(n²)", "O(n³)", "O(log n)"],
          answer: 1,
          explain: "The quadratic term dominates; constants and the linear term are dropped."
        },
        {
          q: "Which expression is O(n³)?",
          options: ["n² + 5n", "4n³ + 2n² + 7", "3n log n", "2ⁿ"],
          answer: 1,
          explain: "The cubic term dominates, so the order is cubic."
        },
        {
          q: "O(n³ + 4n² + 3n) simplifies to:",
          options: ["O(n)", "O(n²)", "O(n³)", "O(n⁴)"],
          answer: 2,
          explain: "The highest-order term is n³, which dominates all lower-order terms for large n."
        },
        {
          q: "The definition of O(f(n)) requires constants k and n₀ such that the algorithm's time is at most:",
          options: [
            "k·f(n) for all n ≥ n₀",
            "f(n)/k for all n ≥ n₀",
            "k·n for all n",
            "k·f(n) for all n ≤ n₀"
          ],
          answer: 0,
          explain: "The bound applies eventually, for all sufficiently large n."
        },
        {
          q: "Which growth rate is the smallest (fastest-growing algorithm)?",
          options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
          answer: 3,
          explain: "Logarithmic growth is slower than linear, linearithmic and quadratic growth."
        },
        {
          q: "A multiplicative constant in the leading term:",
          options: [
            "changes the Big-O class",
            "does not change the Big-O class",
            "always doubles the run time",
            "removes the need for analysis"
          ],
          answer: 1,
          explain: "O(5n³) = O(n³); constants are absorbed by the definition."
        },
        {
          q: "Why can we ignore lower-order terms?",
          options: [
            "They are always zero",
            "They are dominated by the highest-order term as n grows",
            "They never affect running time",
            "They only matter for small n, which is irrelevant"
          ],
          answer: 1,
          explain: "Asymptotically, the fastest-growing term determines the order."
        },
        {
          q: "If the problem size is always small, the best practical choice is often:",
          options: [
            "the most complex algorithm available",
            "the simplest correct algorithm",
            "always an exponential algorithm",
            "to avoid analysing the problem"
          ],
          answer: 1,
          explain: "For small n, constant factors and simplicity matter more than asymptotic growth."
        },
        {
          q: "Which pair correctly matches an operation with its typical complexity?",
          options: [
            "Array indexing — O(1); linked-list retrieval — O(n)",
            "Array indexing — O(n); linked-list retrieval — O(1)",
            "Both — O(log n)",
            "Both — O(n²)"
          ],
          answer: 0,
          explain: "Arrays allow direct indexing in constant time; reaching the k-th node of a linked list takes O(n)."
        }
      ]
    }
  ]);
})();
