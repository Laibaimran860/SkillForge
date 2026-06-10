import { NextResponse } from 'next/server';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

const QUIZ_DATABASE: Record<string, Question[]> = {
  react: [
    {
      id: 1,
      question: "Which of the following is the primary purpose of React's useState hook?",
      options: [
        "To fetch external server data",
        "To define and manage reactive local component state",
        "To cache heavy calculations between renders",
        "To register event listeners on DOM elements"
      ],
      correctAnswer: "To define and manage reactive local component state",
      explanation: "The useState hook is a built-in React hook that allows developers to add local state variables to functional components and trigger re-renders when updated."
    },
    {
      id: 2,
      question: "What is the virtual DOM in React?",
      options: [
        "A copy of the actual DOM stored in a remote database server",
        "A browser extension that debugs component layout renders",
        "An in-memory representation of the real DOM used to compute UI changes before updating the screen",
        "An iframe sandbox container designed to render sub-nodes securely"
      ],
      correctAnswer: "An in-memory representation of the real DOM used to compute UI changes before updating the screen",
      explanation: "React builds a Virtual DOM tree. When state changes, it reconciles (diffs) the Virtual DOM with a new tree and updates only the changed parts of the real DOM, optimizing render performance."
    },
    {
      id: 3,
      question: "When does the cleanup function of a useEffect hook execute?",
      options: [
        "Only when the component is first mounted in the browser",
        "Immediately before the component unmounts or before running the effect again due to dependency updates",
        "Every time the component encounters an unhandled runtime error",
        "Only when explicit garbage collection is triggered in JavaScript"
      ],
      correctAnswer: "Immediately before the component unmounts or before running the effect again due to dependency updates",
      explanation: "The cleanup function returned by useEffect runs right before the component unmounts from the DOM, or before the hook's main body executes again due to changes in the dependency array."
    },
    {
      id: 4,
      question: "Why should you avoid using array index positions as 'key' props when rendering lists?",
      options: [
        "Keys must be numbers, and array index positions are strings in React",
        "React will throw compile-time errors if it detects an index number",
        "Reordering or inserting list elements can lead to rendering bugs and component state mismatches",
        "Using indices disables key caching and causes network traffic overhead"
      ],
      correctAnswer: "Reordering or inserting list elements can lead to rendering bugs and component state mismatches",
      explanation: "Keys help React identify which items have changed, been added, or been removed. Using array indices as keys can cause issues if items are reordered, sorted, or removed, as the index maps to different data components."
    },
    {
      id: 5,
      question: "What does React.memo do?",
      options: [
        "It stores component variables in the browser's persistent cache",
        "It prevents a component from re-rendering if its props have not changed",
        "It records user browser actions to replay them for UI testing",
        "It executes asynchronous API calls and resolves promise variables"
      ],
      correctAnswer: "It prevents a component from re-rendering if its props have not changed",
      explanation: "React.memo is a higher-order component. If your component renders the same result given the same props, wrapping it in React.memo will memoize the output, skipping renders to boost performance."
    }
  ],
  python: [
    {
      id: 1,
      question: "What is the main difference between lists and tuples in Python?",
      options: [
        "Lists are immutable, while tuples can be modified dynamically",
        "Lists can hold multiple data types, while tuples can only hold integers",
        "Lists are mutable and declared with square brackets [], while tuples are immutable and declared with parentheses ()",
        "Tuples support index indexing, while lists only allow sequential iterations"
      ],
      correctAnswer: "Lists are mutable and declared with square brackets [], while tuples are immutable and declared with parentheses ()",
      explanation: "Lists are mutable, meaning you can add, remove, or modify items after creation. Tuples are immutable; once created, their elements cannot be changed, which makes them faster and safer for fixed datasets."
    },
    {
      id: 2,
      question: "What does the '__init__' method represent in Python classes?",
      options: [
        "A built-in script that compiles the Python source file to binary bytecode",
        "The class initializer or constructor method executed when creating a new object instance",
        "A security wrapper that hides private database properties from the user",
        "The entry function that starts executing the Python console script"
      ],
      correctAnswer: "The class initializer or constructor method executed when creating a new object instance",
      explanation: "The __init__ method is a special method (dunder method) in Python. It acts as a constructor and is called automatically when a new instance of a class is instantiated."
    },
    {
      id: 3,
      question: "Which of the following is true about Python dictionary lookup operations?",
      options: [
        "They have a time complexity of O(n) as they check keys sequentially",
        "They are slow and require sorting the keys alphabetically",
        "They use hash tables, giving them an average time complexity of O(1)",
        "They require loading all items into memory and scanning them binary-style"
      ],
      correctAnswer: "They use hash tables, giving them an average time complexity of O(1)",
      explanation: "Python dictionaries are implemented using hash tables. Under the hood, lookup, insertion, and deletion operations have an average time complexity of O(1), making them highly efficient."
    },
    {
      id: 4,
      question: "What is the purpose of the 'yield' keyword in a Python function?",
      options: [
        "It terminates execution and throws a custom compiler warning",
        "It turns the function into a generator that returns values lazily one at a time",
        "It pauses the OS thread to allow other background tasks to run",
        "It imports external files into the scope of the running function"
      ],
      correctAnswer: "It turns the function into a generator that returns values lazily one at a time",
      explanation: "The yield keyword is used in generator functions. Instead of returning a completed array, yield pauses function execution and emits a value to the caller, resuming from the same state on next iteration."
    },
    {
      id: 5,
      question: "How do you handle runtime exceptions in Python?",
      options: [
        "Using throw-catch block tags",
        "Using try-except block tags",
        "Using try-catch-finally methods",
        "Using try-error conditions"
      ],
      correctAnswer: "Using try-except block tags",
      explanation: "Python handles exceptions using a try-except structure. Code inside the 'try' block runs, and if an exception occurs, execution jumps to the matching 'except' block."
    }
  ],
  sql: [
    {
      id: 1,
      question: "What is the primary difference between INNER JOIN and LEFT JOIN in SQL?",
      options: [
        "INNER JOIN returns rows only if they match in both tables; LEFT JOIN returns all rows from the left table and matched rows from the right table",
        "LEFT JOIN only works on primary keys, while INNER JOIN can join any columns",
        "INNER JOIN is faster because it deletes unmatched data rows from the disk",
        "LEFT JOIN combines columns horizontally, while INNER JOIN stacks tables vertically"
      ],
      correctAnswer: "INNER JOIN returns rows only if they match in both tables; LEFT JOIN returns all rows from the left table and matched rows from the right table",
      explanation: "An INNER JOIN filters out unmatched records from both tables. A LEFT JOIN keeps all rows from the left (first) table, adding matching details from the right table, or filling with NULL values if no match is found."
    },
    {
      id: 2,
      question: "What is the purpose of the GROUP BY clause in SQL?",
      options: [
        "To sort query results in ascending order based on a column",
        "To group rows that have the same values into summary rows, typically used with aggregate functions (COUNT, SUM, AVG)",
        "To restrict the database query to return only a specific number of output rows",
        "To create sub-databases containing copy layouts of existing tables"
      ],
      correctAnswer: "To group rows that have the same values into summary rows, typically used with aggregate functions (COUNT, SUM, AVG)",
      explanation: "GROUP BY partitions data based on shared values in one or more columns so aggregate functions can calculate results (like average price or total count) for each group."
    },
    {
      id: 3,
      question: "What is a database index, and why is it used?",
      options: [
        "A copy of the database stored on a CDN server to optimize load speeds",
        "A structure created on tables to speed up data retrieval queries at the cost of slower writes and storage",
        "A unique ID assigned to each database user to track read actions",
        "A table column containing sequential integers starting at 1"
      ],
      correctAnswer: "A structure created on tables to speed up data retrieval queries at the cost of slower writes and storage",
      explanation: "An index is a data structure (often a B-Tree) that allows database engines to find rows quickly without performing full-table scans. However, writing to tables (INSERT/UPDATE/DELETE) takes longer because indexes must be updated."
    },
    {
      id: 4,
      question: "What is the difference between WHERE and HAVING clauses?",
      options: [
        "WHERE filters rows before grouping; HAVING filters groups after the GROUP BY clause is applied",
        "HAVING is used in SQLite, while WHERE is used in Enterprise Oracle SQL",
        "WHERE can only check text strings, while HAVING can compare integer values",
        "There is no difference; they are interchangeable aliases in standard SQL"
      ],
      correctAnswer: "WHERE filters rows before grouping; HAVING filters groups after the GROUP BY clause is applied",
      explanation: "WHERE applies conditions to individual table rows before any groupings are made. HAVING applies conditions to groups generated by a GROUP BY clause (usually involving aggregate outputs like HAVING COUNT(*) > 5)."
    },
    {
      id: 5,
      question: "Which SQL constraint ensures that all values in a column are distinct?",
      options: [
        "CHECK",
        "UNIQUE",
        "NOT NULL",
        "PRIMARY KEY ONLY"
      ],
      correctAnswer: "UNIQUE",
      explanation: "The UNIQUE constraint ensures that all values in a column are different from each other, preventing duplicate entries for that column."
    }
  ],
  typescript: [
    {
      id: 1,
      question: "What is the primary benefit of TypeScript over standard JavaScript?",
      options: [
        "TypeScript runs directly in the browser without any compiling step",
        "TypeScript adds optional static typing, enabling compile-time error checks and better IDE autocompletion",
        "TypeScript compiles code into optimized machine binary bytecode",
        "TypeScript automatically implements security firewalls around variables"
      ],
      correctAnswer: "TypeScript adds optional static typing, enabling compile-time error checks and better IDE autocompletion",
      explanation: "TypeScript is a typed superset of JavaScript. It compiles down to clean JavaScript, but checks types during development, catching potential errors before runtime."
    },
    {
      id: 2,
      question: "What is the difference between an 'interface' and a 'type' alias in TypeScript?",
      options: [
        "Types can only define primitive values, while interfaces define objects",
        "Interfaces can be merged/extended through declaration merging; types cannot be reopened to add new properties",
        "Interfaces compile to object classes in JavaScript, while types are stripped out",
        "Types are only supported in Node, while interfaces work in React"
      ],
      correctAnswer: "Interfaces can be merged/extended through declaration merging; types cannot be reopened to add new properties",
      explanation: "Both interfaces and type aliases can define shapes, but interfaces support declaration merging (you can declare the same interface multiple times to merge fields), whereas types are closed and modified only via intersections."
    },
    {
      id: 3,
      question: "What does the 'unknown' type represent in TypeScript?",
      options: [
        "A type that can bypass all static type checks (same as any)",
        "A type-safe counterpart to 'any' that requires type narrowing or casting before performing operations on it",
        "A type returned by functions that never complete execution",
        "A value that is null or undefined at compiler time"
      ],
      correctAnswer: "A type-safe counterpart to 'any' that requires type narrowing or casting before performing operations on it",
      explanation: "The 'unknown' type represents a value whose type is not yet known. Unlike 'any', you cannot access properties or invoke methods on an 'unknown' variable without checking its type first, making it safer."
    },
    {
      id: 4,
      question: "What is a TypeScript 'union type'?",
      options: [
        "A database join operation performed in compile scope",
        "A variable type that can hold one of several specified types, declared using the pipe '|' character",
        "A package import module that bundles TypeScript scripts together",
        "An object containing keys from both frontend and backend configurations"
      ],
      correctAnswer: "A variable type that can hold one of several specified types, declared using the pipe '|' character",
      explanation: "Union types let you declare that a variable can accept values of multiple types. For example, `let val: string | number` allows either string or number assignments."
    },
    {
      id: 5,
      question: "What does the 'readonly' modifier do in TypeScript?",
      options: [
        "It prevents variables from being logged to the console output",
        "It makes object properties immutable after initialization, raising compile errors on assignments",
        "It locks the file from being edited in the local code editor",
        "It forces variables to be read from cache memory"
      ],
      correctAnswer: "It makes object properties immutable after initialization, raising compile errors on assignments",
      explanation: "The `readonly` keyword in TypeScript makes a property of an interface or class immutable. It can only be set during initialization and cannot be reassigned afterwards."
    }
  ]
};

export async function POST(request: Request) {
  try {
    const { topic } = await request.json();

    if (!topic) {
      return NextResponse.json({ error: 'Topic is required' }, { status: 400 });
    }

    const cleanTopic = topic.trim().toLowerCase();

    // Check pre-configured database
    let questions = QUIZ_DATABASE[cleanTopic];

    // Check alias matching (e.g. "postgres" -> "sql")
    if (!questions) {
      if (cleanTopic.includes('sql') || cleanTopic.includes('postgres') || cleanTopic.includes('db') || cleanTopic.includes('mysql') || cleanTopic.includes('database')) {
        questions = QUIZ_DATABASE['sql'];
      } else if (cleanTopic.includes('react') || cleanTopic.includes('next') || cleanTopic.includes('nextjs')) {
        questions = QUIZ_DATABASE['react'];
      } else if (cleanTopic.includes('python') || cleanTopic.includes('django') || cleanTopic.includes('flask')) {
        questions = QUIZ_DATABASE['python'];
      } else if (cleanTopic.includes('ts') || cleanTopic.includes('typescript') || cleanTopic.includes('js') || cleanTopic.includes('javascript')) {
        questions = QUIZ_DATABASE['typescript'];
      }
    }

    // Dynamic generation fallback if topic not matched in database
    if (!questions) {
      const formattedTopic = topic.trim();
      questions = [
        {
          id: 1,
          question: `What is a primary best practice when working with ${formattedTopic}?`,
          options: [
            "Use clear architecture patterns and separate business logic from UI representation",
            "Store all secret API tokens directly in raw client files",
            "Avoid writing comments or documentation to keep files smaller",
            "Force server components to execute slow loops on every single user click"
          ],
          correctAnswer: "Use clear architecture patterns and separate business logic from UI representation",
          explanation: `In ${formattedTopic}, separation of concerns is a fundamental software design principle that divides a computer program into distinct sections, making it easier to maintain and scale.`
        },
        {
          id: 2,
          question: `Which tool or command is typically used to manage files and dependencies in a ${formattedTopic} workspace?`,
          options: [
            "A standard package manager or configuration file appropriate for the language platform",
            "Manually downloading zip files from random websites and extracting them",
            "Using an OS disk formatting tool on the project folder",
            "Configuring an email server to email code modifications to developers"
          ],
          correctAnswer: "A standard package manager or configuration file appropriate for the language platform",
          explanation: `Modern workspaces in ${formattedTopic} rely on package registries and configuration files to fetch, lock, and manage external modules automatically.`
        },
        {
          id: 3,
          question: `What is a common performance bottleneck in ${formattedTopic} systems?`,
          options: [
            "Unnecessary database lookups and failing to cache frequently read static data",
            "Having more than five lines of comment inside your modules",
            "Using meaningful, readable variable names instead of short single characters",
            "Shutting down the development server during overnight hours"
          ],
          correctAnswer: "Unnecessary database lookups and failing to cache frequently read static data",
          explanation: `Unoptimized network exchanges, massive nested loops, and lack of memory caching are primary performance bottlenecks in ${formattedTopic} architectures.`
        },
        {
          id: 4,
          question: `How should you handle errors in a production ${formattedTopic} application?`,
          options: [
            "Catch errors gracefully, write them to secure log files, and present helpful user warnings",
            "Let the application crash completely and expect the client to inspect the console",
            "Hide all errors and print success logs even if the process failed",
            "Reboot the client's operating system automatically on any runtime failure"
          ],
          correctAnswer: "Catch errors gracefully, write them to secure log files, and present helpful user warnings",
          explanation: `Graceful exception catching prevents system crashes, preserves a clean user experience, and helps developers audit issues through secure server logs.`
        },
        {
          id: 5,
          question: `What does static testing or linting achieve in a ${formattedTopic} project?`,
          options: [
            "It scans code files to detect styling issues, syntax mistakes, and potential runtime bugs early",
            "It runs the code on a server to verify cloud cost estimates",
            "It encrypts files to prevent competitors from reading the source code",
            "It translates the language syntax into other frameworks automatically"
          ],
          correctAnswer: "It scans code files to detect styling issues, syntax mistakes, and potential runtime bugs early",
          explanation: `Linting and static testing analyze your ${formattedTopic} code before execution, highlighting formatting discrepancies and syntax errors to improve code quality.`
        }
      ];
    }

    return NextResponse.json({
      topic,
      questions
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('Error generating quiz:', error);
    return NextResponse.json({ error: 'Failed to process request: ' + errorMessage }, { status: 500 });
  }
}
