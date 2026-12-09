const FALLBACK_BANK = {
  React: [
    {
      question: "Which React hook is used to manage local component state in a functional component?",
      options: ["useState", "useEffect", "useMemo", "useRef"],
      correctAnswer: "useState",
      explanation: "useState lets functional components store and update local reactive state.",
    },
    {
      question: 'Why should each item in a rendered React list have a unique "key" prop?',
      options: [
        "To help React identify which items changed, were added, or removed",
        "To automatically style list elements with CSS",
        "To encrypt component props in the DOM",
        "To allow direct SQL queries from JSX",
      ],
      correctAnswer: "To help React identify which items changed, were added, or removed",
      explanation: "Stable keys let React's reconciliation engine match elements accurately across renders.",
    },
    {
      question: "When does a useEffect hook with an empty dependency array [] run?",
      options: [
        "Only once after the initial render (mount)",
        "On every single state update",
        "Only right before the component unmounts",
        "Never, unless triggered manually",
      ],
      correctAnswer: "Only once after the initial render (mount)",
      explanation: "An empty dependency array tells React the effect has no reactive dependencies, so it runs once on mount.",
    },
    {
      question: "What is the primary purpose of React.memo or useMemo?",
      options: [
        "Skip unnecessary re-renders or expensive recalculations when inputs have not changed",
        "Persist state permanently in localStorage",
        "Create global Redux stores automatically",
        "Compile JSX directly into WebAssembly",
      ],
      correctAnswer: "Skip unnecessary re-renders or expensive recalculations when inputs have not changed",
      explanation: "Memoization caches results so unchanged props/inputs don't trigger redundant work.",
    },
    {
      question: "How does data normally flow between parent and child components in React?",
      options: [
        "Unidirectionally from parent to child via props",
        "Bidirectionally via global window variables",
        "From child to parent automatically via CSS classes",
        "Only through browser cookies",
      ],
      correctAnswer: "Unidirectionally from parent to child via props",
      explanation: "React follows one-way data flow: parents pass read-only props down to children.",
    },
  ],
  Python: [
    {
      question: "Which Python data structure is ordered, mutable, and allows duplicate elements?",
      options: ["list", "tuple", "set", "frozenset"],
      correctAnswer: "list",
      explanation: "Python lists preserve order, allow duplicates, and support in-place mutation.",
    },
    {
      question: "What does the @decorator syntax do in Python?",
      options: [
        "Wraps a function to extend or modify its behavior without changing its source code",
        "Deletes a function from memory after one call",
        "Converts Python code directly into C++",
        "Marks a variable as read-only",
      ],
      correctAnswer: "Wraps a function to extend or modify its behavior without changing its source code",
      explanation: "Decorators are higher-order functions that wrap another function or method.",
    },
    {
      question: "Why is a generator (using yield) memory-efficient compared to returning a full list?",
      options: [
        "It produces items lazily one at a time instead of storing the whole sequence in RAM",
        "It compresses strings automatically with gzip",
        "It runs all loops on the GPU",
        "It skips type checking at runtime",
      ],
      correctAnswer: "It produces items lazily one at a time instead of storing the whole sequence in RAM",
      explanation: "Generators pause and resume state, yielding one value per iteration.",
    },
    {
      question: "What is the purpose of a virtual environment (venv) in Python?",
      options: [
        "Isolate project dependencies and package versions per project",
        "Run Python inside a web browser",
        "Encrypt .py files before deployment",
        "Speed up integer math by 100x",
      ],
      correctAnswer: "Isolate project dependencies and package versions per project",
      explanation: "Virtual environments prevent package version conflicts across projects.",
    },
    {
      question: "What does the 'with' statement (context manager) guarantee when opening a file?",
      options: [
        "The file is automatically closed when the block exits, even if an error occurs",
        "The file is uploaded to cloud storage",
        "The file becomes executable",
        "The file is cached in CPU L1 cache",
      ],
      correctAnswer: "The file is automatically closed when the block exits, even if an error occurs",
      explanation: "Context managers implement __enter__ and __exit__ to clean up resources reliably.",
    },
  ],
  Java: [
    {
      question: "Which OOP principle allows a subclass to provide a specific implementation of a parent method?",
      options: ["Polymorphism (Method Overriding)", "Encapsulation", "Abstraction", "Serialization"],
      correctAnswer: "Polymorphism (Method Overriding)",
      explanation: "Runtime polymorphism lets subclasses override parent methods with specialized behavior.",
    },
    {
      question: "Which Java collection guarantees unique elements with O(1) average lookup time?",
      options: ["HashSet", "ArrayList", "LinkedList", "PriorityQueue"],
      correctAnswer: "HashSet",
      explanation: "HashSet is backed by a hash table and rejects duplicate entries.",
    },
    {
      question: "What is the role of the JVM (Java Virtual Machine)?",
      options: [
        "Executes compiled Java bytecode across different operating systems",
        "Replaces the operating system kernel",
        "Acts as a relational SQL database",
        "Compiles CSS into HTML",
      ],
      correctAnswer: "Executes compiled Java bytecode across different operating systems",
      explanation: "The JVM abstracts hardware/OS differences so compiled .class bytecode runs anywhere.",
    },
    {
      question: "Why is String immutable in Java?",
      options: [
        "For thread safety, security, and String Pool caching",
        "Because Java does not support arrays",
        "So strings can only hold numbers",
        "To prevent garbage collection",
      ],
      correctAnswer: "For thread safety, security, and String Pool caching",
      explanation: "Immutability allows safe sharing of strings across threads and the String Pool.",
    },
    {
      question: "What does the 'final' keyword do when applied to a Java class?",
      options: [
        "Prevents any other class from extending (inheriting) it",
        "Deletes the class after main() finishes",
        "Makes all fields public",
        "Forces asynchronous execution",
      ],
      correctAnswer: "Prevents any other class from extending (inheriting) it",
      explanation: "A final class cannot be subclassed.",
    },
  ],
  "Web Development": [
    {
      question: "Which CSS layout model is best suited for two-dimensional layouts (rows AND columns)?",
      options: ["CSS Grid", "Flexbox", "Float", "Inline-block"],
      correctAnswer: "CSS Grid",
      explanation: "CSS Grid handles both rows and columns simultaneously, whereas Flexbox is 1D.",
    },
    {
      question: "What does the 'async/await' syntax simplify in JavaScript?",
      options: [
        "Writing asynchronous Promise-based code in a clean, sequential style",
        "Compiling JavaScript into Python",
        "Styling HTML elements without CSS",
        "Creating SQL tables in the browser",
      ],
      correctAnswer: "Writing asynchronous Promise-based code in a clean, sequential style",
      explanation: "async/await is syntactic sugar over Promises that makes async flow easy to read.",
    },
    {
      question: "Which HTTP status code indicates a resource was successfully created on the server?",
      options: ["201 Created", "404 Not Found", "401 Unauthorized", "500 Internal Server Error"],
      correctAnswer: "201 Created",
      explanation: "201 Created confirms that a POST request resulted in a new resource.",
    },
    {
      question: "Why should semantic HTML tags like <main>, <nav>, and <article> be used?",
      options: [
        "They improve accessibility (screen readers) and SEO",
        "They make JavaScript run 10x faster",
        "They automatically add dark mode",
        "They replace the need for HTTPS",
      ],
      correctAnswer: "They improve accessibility (screen readers) and SEO",
      explanation: "Semantic tags convey document structure to assistive tech and search engines.",
    },
    {
      question: "What is CORS (Cross-Origin Resource Sharing) in web browsers?",
      options: [
        "A security mechanism controlling whether a frontend on one origin can call an API on another origin",
        "A CSS animation library",
        "A database indexing algorithm",
        "A browser image compression format",
      ],
      correctAnswer: "A security mechanism controlling whether a frontend on one origin can call an API on another origin",
      explanation: "CORS headers let servers explicitly allow trusted cross-origin browser requests.",
    },
  ],
  "Node.js": [
    {
      question: "How does Node.js handle thousands of concurrent I/O requests on a single thread?",
      options: [
        "Through its non-blocking event loop and asynchronous callbacks/Promises",
        "By spawning a new OS virtual machine per request",
        "By blocking every request until the previous finishes",
        "By disabling TCP sockets",
      ],
      correctAnswer: "Through its non-blocking event loop and asynchronous callbacks/Promises",
      explanation: "Node.js delegates I/O to libuv/OS and resumes callbacks via the event loop.",
    },
    {
      question: "What is Express middleware?",
      options: [
        "Functions with access to (req, res, next) that run during the request-response lifecycle",
        "A frontend CSS framework",
        "A MongoDB storage engine",
        "A browser extension",
      ],
      correctAnswer: "Functions with access to (req, res, next) that run during the request-response lifecycle",
      explanation: "Middleware handles auth, logging, body parsing, and error handling before route handlers.",
    },
    {
      question: "Why should JWT secrets and database URIs be stored in environment variables (.env)?",
      options: [
        "To keep sensitive credentials out of source control and allow per-environment config",
        "To make JSON parsing faster",
        "To allow React to read server passwords",
        "Because Node.js cannot read strings from files",
      ],
      correctAnswer: "To keep sensitive credentials out of source control and allow per-environment config",
      explanation: "Environment variables separate secrets from code and differ safely between dev/prod.",
    },
    {
      question: "What does calling next(err) in an Express route do?",
      options: [
        "Skips normal middleware and forwards the error to Express's error-handling middleware",
        "Restarts the Node.js server",
        "Sends a 200 OK response immediately",
        "Clears all cookies",
      ],
      correctAnswer: "Skips normal middleware and forwards the error to Express's error-handling middleware",
      explanation: "Passing an argument to next() routes directly to (err, req, res, next) handlers.",
    },
    {
      question: "Which Node.js module is used to work with file and directory paths cleanly across Windows and Linux?",
      options: ["path", "http", "crypto", "events"],
      correctAnswer: "path",
      explanation: "path.join and path.resolve handle OS-specific separators automatically.",
    },
  ],
  "AI/ML": [
    {
      question: "What is overfitting in machine learning?",
      options: [
        "When a model memorizes training data noise and performs poorly on unseen test data",
        "When a model trains too fast on a GPU",
        "When the dataset has too many rows",
        "When learning rate is set to zero",
      ],
      correctAnswer: "When a model memorizes training data noise and performs poorly on unseen test data",
      explanation: "Overfit models have low training error but high generalization/validation error.",
    },
    {
      question: "Why do we split data into training, validation, and test sets?",
      options: [
        "To tune hyperparameters without leaking final evaluation data and measure true generalization",
        "To delete 80% of the dataset",
        "To convert text into images",
        "To avoid using Python",
      ],
      correctAnswer: "To tune hyperparameters without leaking final evaluation data and measure true generalization",
      explanation: "Keeping a held-out test set ensures an unbiased estimate of real-world performance.",
    },
    {
      question: "What mechanism enables Transformers and LLMs to weigh relationships between all tokens in a sequence?",
      options: ["Self-Attention", "K-Means Clustering", "Linear Regression", "Max Pooling"],
      correctAnswer: "Self-Attention",
      explanation: "Self-attention computes pairwise relevance weights across every token in context.",
    },
    {
      question: "What does RAG (Retrieval-Augmented Generation) add to an LLM?",
      options: [
        "Retrieves relevant external documents at query time and injects them into the prompt context",
        "Trains a brand-new model from scratch on every prompt",
        "Compresses model weights to 1-bit integers",
        "Replaces vector databases with CSS",
      ],
      correctAnswer: "Retrieves relevant external documents at query time and injects them into the prompt context",
      explanation: "RAG grounds LLM answers in up-to-date, domain-specific knowledge without retraining.",
    },
    {
      question: "Which metric is most informative when evaluating a classifier on a heavily imbalanced dataset?",
      options: ["F1-Score / Precision-Recall", "Raw Accuracy alone", "Training Loss only", "Epoch count"],
      correctAnswer: "F1-Score / Precision-Recall",
      explanation: "Accuracy can be misleading on imbalanced classes; F1 balances precision and recall.",
    },
  ],
  MongoDB: [
    {
      question: "How does MongoDB store records inside a collection?",
      options: [
        "As flexible JSON-like BSON documents",
        "As fixed-column CSV spreadsheets",
        "As binary PNG images",
        "As XML stylesheets",
      ],
      correctAnswer: "As flexible JSON-like BSON documents",
      explanation: "MongoDB stores BSON (Binary JSON) documents inside collections.",
    },
    {
      question: "Why should you create an index on frequently queried fields like 'email' or 'userId'?",
      options: [
        "To avoid full collection scans and make lookups dramatically faster",
        "To double the size of every document",
        "To disable schema validation",
        "To convert MongoDB into SQL",
      ],
      correctAnswer: "To avoid full collection scans and make lookups dramatically faster",
      explanation: "Indexes let MongoDB jump directly to matching documents instead of scanning every record.",
    },
    {
      question: "What is the MongoDB Aggregation Pipeline used for?",
      options: [
        "Transforming, filtering, grouping, and computing analytics across documents in stages",
        "Styling frontend React components",
        "Generating SSL certificates",
        "Compressing Node.js bundles",
      ],
      correctAnswer: "Transforming, filtering, grouping, and computing analytics across documents in stages",
      explanation: "Stages like $match, $group, and $sort process documents sequentially.",
    },
    {
      question: "When is embedding subdocuments preferred over referencing another collection?",
      options: [
        "When the child data is small, bounded, and always read together with the parent",
        "When the child list grows infinitely into millions of items",
        "When you never want to query the data",
        "Only when using SQL joins",
      ],
      correctAnswer: "When the child data is small, bounded, and always read together with the parent",
      explanation: "Embedding avoids extra round-trips for tightly coupled, bounded data.",
    },
    {
      question: "Which Mongoose method retrieves a document by its MongoDB _id?",
      options: ["Model.findById(id)", "Model.findFirst(id)", "Model.getRow(id)", "Model.selectOne(id)"],
      correctAnswer: "Model.findById(id)",
      explanation: "findById(id) is Mongoose's shorthand for findOne({ _id: id }).",
    },
  ],
  DevOps: [
    {
      question: "What problem does Docker solve for development and production teams?",
      options: [
        "Packages an app and its dependencies into a portable container that runs identically everywhere",
        "Replaces Git version control",
        "Writes frontend React components automatically",
        "Eliminates the need for networking",
      ],
      correctAnswer: "Packages an app and its dependencies into a portable container that runs identically everywhere",
      explanation: "Containers bundle runtime + libraries so 'works on my machine' issues disappear.",
    },
    {
      question: "What is the purpose of a CI/CD pipeline?",
      options: [
        "Automatically build, test, and deploy code changes reliably on every push",
        "Manually FTP files to a server once a year",
        "Store user passwords in plain text",
        "Disable automated testing",
      ],
      correctAnswer: "Automatically build, test, and deploy code changes reliably on every push",
      explanation: "CI/CD catches regressions early and automates repeatable releases.",
    },
    {
      question: "Why use multi-stage builds in a Dockerfile?",
      options: [
        "To keep build tools out of the final image, making production containers much smaller and safer",
        "To force the container to use 10x more RAM",
        "To run multiple operating systems at once",
        "To bypass .dockerignore",
      ],
      correctAnswer: "To keep build tools out of the final image, making production containers much smaller and safer",
      explanation: "Multi-stage builds copy only the compiled artifacts into a slim runtime image.",
    },
    {
      question: "What role does a reverse proxy like Nginx play in front of an app server?",
      options: [
        "Handles TLS termination, load balancing, caching, and routes traffic safely to backend services",
        "Replaces the database",
        "Writes unit tests",
        "Compiles TypeScript in the browser",
      ],
      correctAnswer: "Handles TLS termination, load balancing, caching, and routes traffic safely to backend services",
      explanation: "Reverse proxies sit at the edge to manage SSL, routing, and traffic distribution.",
    },
    {
      question: "Why should health check endpoints (like /health or /) be exposed by backend services?",
      options: [
        "So orchestrators and load balancers can verify the service is alive and ready for traffic",
        "To expose database passwords publicly",
        "To slow down API responses",
        "To replace authentication",
      ],
      correctAnswer: "So orchestrators and load balancers can verify the service is alive and ready for traffic",
      explanation: "Health probes enable zero-downtime rolling updates and automatic restarts.",
    },
  ],
};

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function generateLocalQuiz(skill, topic, count = 5) {
  const numQuestions = Math.min(Math.max(Number(count) || 5, 3), 10);
  const bank = FALLBACK_BANK[skill] || FALLBACK_BANK["Web Development"];
  const topicLabel = topic || `${skill} Fundamentals`;

  const questions = [];
  for (let i = 0; i < numQuestions; i++) {
    const base = bank[i % bank.length];
    questions.push({
      question:
        i < bank.length
          ? base.question
          : `[${topicLabel}] ${base.question}`,
      options: shuffleArray(base.options),
      correctAnswer: base.correctAnswer,
      explanation: base.explanation,
    });
  }

  return {
    _id: `local-${Date.now()}`,
    isLocal: true,
    skill,
    topic: topicLabel,
    questions,
  };
}

export function gradeLocalQuiz(quiz, answerArray) {
  let score = 0;
  const gradedQuestions = quiz.questions.map((q, idx) => {
    const userAnswer = answerArray[idx] || "";
    if (userAnswer === q.correctAnswer) score += 1;
    return {
      ...q,
      userAnswer,
    };
  });

  const totalQuestions = quiz.questions.length || 1;
  const percentage = Math.round((score / totalQuestions) * 100);

  return {
    ...quiz,
    score,
    totalQuestions,
    percentage,
    questions: gradedQuestions,
  };
}
