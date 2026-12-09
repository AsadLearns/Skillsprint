import Quiz from '../models/quiz.js'
import { askOpenRouterWithFallback, cleanAndParseJSON } from '../utils/aiService.js'

/**
 * Curated fallback question bank so quiz generation never fails or hangs
 * when external AI models are slow, rate-limited, or unconfigured.
 */
const FALLBACK_BANK = {
  React: [
    {
      question: 'Which React hook is used to manage local component state in a functional component?',
      options: ['useState', 'useEffect', 'useMemo', 'useRef'],
      correct: 0,
    },
    {
      question: 'Why should each item in a rendered React list have a unique "key" prop?',
      options: [
        'To help React identify which items changed, were added, or removed',
        'To automatically style list elements with CSS',
        'To encrypt component props in the DOM',
        'To allow direct SQL queries from JSX',
      ],
      correct: 0,
    },
    {
      question: 'When does a useEffect hook with an empty dependency array [] run?',
      options: [
        'Only once after the initial render (mount)',
        'On every single state update',
        'Only right before the component unmounts',
        'Never, unless triggered manually',
      ],
      correct: 0,
    },
    {
      question: 'What is the primary purpose of React.memo or useMemo?',
      options: [
        'Skip unnecessary re-renders or expensive recalculations when inputs have not changed',
        'Persist state permanently in localStorage',
        'Create global Redux stores automatically',
        'Compile JSX directly into WebAssembly',
      ],
      correct: 0,
    },
    {
      question: 'How does data normally flow between parent and child components in React?',
      options: [
        'Unidirectionally from parent to child via props',
        'Bidirectionally via global window variables',
        'From child to parent automatically via CSS classes',
        'Only through browser cookies',
      ],
      correct: 0,
    },
  ],
  Python: [
    {
      question: 'Which Python data structure is ordered, mutable, and allows duplicate elements?',
      options: ['list', 'tuple', 'set', 'frozenset'],
      correct: 0,
    },
    {
      question: 'What does the "def" keyword do in Python?',
      options: [
        'Defines a function',
        'Deletes a variable from memory',
        'Imports an external package',
        'Creates a constant integer',
      ],
      correct: 0,
    },
    {
      question: 'Which statement safely opens a file and guarantees it is closed automatically?',
      options: [
        'with open("data.txt", "r") as f:',
        'open("data.txt").keep()',
        'file.read("data.txt")',
        'try open("data.txt")',
      ],
      correct: 0,
    },
    {
      question: 'What is the time complexity of looking up a key in a Python dictionary (dict) on average?',
      options: ['O(1)', 'O(n)', 'O(n log n)', 'O(n^2)'],
      correct: 0,
    },
    {
      question: 'In Python OOP, what does "self" represent inside a class method?',
      options: [
        'The current instance of the class',
        'The parent module filename',
        'A static global variable',
        'The Python interpreter version',
      ],
      correct: 0,
    },
  ],
  Java: [
    {
      question: 'Which OOP principle allows a subclass to provide a specific implementation of a method already defined in its superclass?',
      options: ['Method Overriding (Polymorphism)', 'Encapsulation', 'Variable Shadowing', 'Garbage Collection'],
      correct: 0,
    },
    {
      question: 'Which Java collection guarantees unique elements with fast hash-based lookup?',
      options: ['HashSet', 'ArrayList', 'LinkedList', 'Vector'],
      correct: 0,
    },
    {
      question: 'Which block in Java exception handling always executes regardless of whether an exception was thrown?',
      options: ['finally', 'catch', 'throw', 'throws'],
      correct: 0,
    },
    {
      question: 'What makes a Java class immutable?',
      options: [
        'Declaring the class final, fields private final, and providing no setter methods',
        'Using static void main in every class',
        'Extending Thread in the class header',
        'Storing all fields in an ArrayList',
      ],
      correct: 0,
    },
    {
      question: 'Which interface is commonly implemented in Java to create a task that can run on a Thread?',
      options: ['Runnable', 'Serializable', 'Comparable', 'Cloneable'],
      correct: 0,
    },
  ],
  'Web Development': [
    {
      question: 'Which CSS layout model is best suited for aligning items along a single row or column axis?',
      options: ['Flexbox', 'Float', 'Table-cell', 'Position fixed'],
      correct: 0,
    },
    {
      question: 'Which HTTP method is idempotent and typically used to retrieve data without modifying server state?',
      options: ['GET', 'POST', 'PATCH', 'CONNECT'],
      correct: 0,
    },
    {
      question: 'What does "DOM" stand for in browser-based JavaScript?',
      options: [
        'Document Object Model',
        'Data Output Module',
        'Dynamic Object Memory',
        'Distributed Origin Map',
      ],
      correct: 0,
    },
    {
      question: 'Which HTML5 tag is most semantic for the primary navigation links of a page?',
      options: ['<nav>', '<div>', '<span>', '<section>'],
      correct: 0,
    },
    {
      question: 'What is the purpose of a media query (@media) in CSS?',
      options: [
        'Apply responsive styles based on viewport width or device characteristics',
        'Query a MongoDB database from CSS',
        'Compress PNG images automatically',
        'Load JavaScript modules asynchronously',
      ],
      correct: 0,
    },
  ],
  'Node.js': [
    {
      question: 'What architecture allows Node.js to handle thousands of concurrent I/O operations on a single thread?',
      options: [
        'Non-blocking event loop',
        'Multi-process fork per variable',
        'Blocking synchronous sleep loops',
        'Browser DOM polling',
      ],
      correct: 0,
    },
    {
      question: 'In Express.js, what is the role of the "next()" function inside middleware?',
      options: [
        'Pass control to the next middleware or route handler',
        'Terminate the Node.js server',
        'Restart MongoDB connections',
        'Send an HTML 404 response automatically',
      ],
      correct: 0,
    },
    {
      question: 'Which HTTP status code indicates a newly created resource after a successful POST request?',
      options: ['201 Created', '204 No Content', '401 Unauthorized', '502 Bad Gateway'],
      correct: 0,
    },
    {
      question: 'Why are passwords hashed with bcrypt before storing in a database?',
      options: [
        'So plaintext passwords cannot be recovered even if the database is leaked',
        'To make passwords shorter in JSON responses',
        'To allow users to log in without an email',
        'To speed up CSS rendering',
      ],
      correct: 0,
    },
    {
      question: 'What is a JWT (JSON Web Token) primarily used for in REST APIs?',
      options: [
        'Stateless user authentication and signed claims verification',
        'Compressing SQL tables',
        'Rendering React components on the server',
        'Sending SMTP emails',
      ],
      correct: 0,
    },
  ],
  'AI/ML': [
    {
      question: 'In machine learning, what is "overfitting"?',
      options: [
        'A model memorizes training data noise and performs poorly on unseen test data',
        'A model trains too quickly on a GPU',
        'A dataset has too few columns',
        'A neural network uses ReLU activation',
      ],
      correct: 0,
    },
    {
      question: 'Which learning paradigm trains a model using labeled input-output pairs?',
      options: ['Supervised Learning', 'Unsupervised Learning', 'K-Means Clustering', 'Random Guessing'],
      correct: 0,
    },
    {
      question: 'Why do we split a dataset into training, validation, and test sets?',
      options: [
        'To tune hyperparameters without leaking test data and measure true generalization',
        'To double the size of the dataset',
        'To remove all numerical features',
        'To avoid using Python',
      ],
      correct: 0,
    },
    {
      question: 'In RAG (Retrieval-Augmented Generation), what is stored in a vector database?',
      options: [
        'Dense numerical embeddings representing semantic meaning of text chunks',
        'Raw CSS stylesheets',
        'User plaintext passwords',
        'TCP/IP router tables',
      ],
      correct: 0,
    },
    {
      question: 'Which metric balances precision and recall into a single harmonic mean?',
      options: ['F1 Score', 'Mean Squared Error', 'Euclidean Distance', 'Learning Rate'],
      correct: 0,
    },
  ],
  MongoDB: [
    {
      question: 'In what format does MongoDB store documents internally?',
      options: ['BSON (Binary JSON)', 'CSV tables', 'XML trees', 'INI config files'],
      correct: 0,
    },
    {
      question: 'Why are indexes created on frequently queried MongoDB fields?',
      options: [
        'To speed up read queries without scanning every document in a collection',
        'To delete old documents automatically',
        'To convert collections into SQL tables',
        'To disable schema validation',
      ],
      correct: 0,
    },
    {
      question: 'Which Mongoose method retrieves all matching documents from a collection?',
      options: ['Model.find()', 'Model.create()', 'Model.deleteOne()', 'Model.drop()'],
      correct: 0,
    },
    {
      question: 'What is the MongoDB Aggregation Pipeline used for?',
      options: [
        'Transforming, filtering, grouping, and computing analytics across documents in stages',
        'Compiling React JSX files',
        'Managing DNS records',
        'Sending push notifications',
      ],
      correct: 0,
    },
    {
      question: 'What does "upsert: true" do in an update operation?',
      options: [
        'Inserts a new document if no matching document exists',
        'Deletes all duplicate fields',
        'Restarts the MongoDB cluster',
        'Forces synchronous disk formatting',
      ],
      correct: 0,
    },
  ],
  DevOps: [
    {
      question: 'What is the main benefit of containerizing an application with Docker?',
      options: [
        'Consistent runtime environment across development, staging, and production',
        'Eliminates the need for source code',
        'Replaces all databases with text files',
        'Automatically writes unit tests',
      ],
      correct: 0,
    },
    {
      question: 'What does CI/CD stand for in modern software delivery?',
      options: [
        'Continuous Integration and Continuous Delivery / Deployment',
        'Centralized Internet and Cloud Database',
        'Compiled Interface and Code Debugging',
        'Container Inspection and Cache Deletion',
      ],
      correct: 0,
    },
    {
      question: 'In Kubernetes, what is the smallest deployable computing unit you can create and manage?',
      options: ['Pod', 'Cluster', 'Ingress', 'ConfigMap'],
      correct: 0,
    },
    {
      question: 'Why are multi-stage Dockerfiles used for production images?',
      options: [
        'To keep final images small and secure by excluding build tools from runtime',
        'To run multiple operating systems inside one browser tab',
        'To disable HTTPS encryption',
        'To store secrets in plain sight',
      ],
      correct: 0,
    },
    {
      question: 'What is a "blue-green deployment" strategy?',
      options: [
        'Running two identical environments and shifting traffic to the new one for zero-downtime releases',
        'Coloring terminal logs blue and green',
        'Deleting the database before every deploy',
        'Deploying only on weekends',
      ],
      correct: 0,
    },
  ],
}

const shuffleOptions = (q) => {
  const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correct }))
  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[indexed[i], indexed[j]] = [indexed[j], indexed[i]]
  }
  return {
    question: q.question,
    options: indexed.map((o) => o.text),
    correct: indexed.findIndex((o) => o.isCorrect),
  }
}

const buildFallbackQuestions = (skill, topic, count) => {
  const bank = FALLBACK_BANK[skill] || []
  const generic = [
    {
      question: `When working with ${topic} in ${skill}, what is the best first step before scaling to production?`,
      options: [
        'Validate core assumptions with small, testable milestones and automated checks',
        'Skip error handling until users report crashes',
        'Hardcode secrets directly in client-side code',
        'Avoid version control completely',
      ],
      correct: 0,
    },
    {
      question: `Why is modular separation important when designing ${topic} in ${skill}?`,
      options: [
        'It makes code easier to test, debug, and maintain without breaking unrelated features',
        'It increases bundle size intentionally',
        'It prevents the code from running asynchronously',
        'It removes the need for documentation',
      ],
      correct: 0,
    },
    {
      question: `Which practice best prevents regressions after modifying ${topic} in ${skill}?`,
      options: [
        'Running automated unit and integration tests before deploying',
        'Deleting existing logs',
        'Disabling input validation',
        'Deploying untested code directly to production',
      ],
      correct: 0,
    },
    {
      question: `How should errors or unexpected inputs be handled in ${topic} (${skill})?`,
      options: [
        'Catch gracefully, return clear feedback, and log context without leaking secrets',
        'Ignore all exceptions silently',
        'Expose raw database credentials in the UI',
        'Crash the entire server on any invalid input',
      ],
      correct: 0,
    },
    {
      question: `What is the fastest way to build lasting mastery of ${topic} in ${skill}?`,
      options: [
        'Combine concise concepts with hands-on implementation and active recall quizzes',
        'Only watch 10-hour passive videos without coding',
        'Memorize syntax without building anything',
        'Copy-paste code without reading how it works',
      ],
      correct: 0,
    },
  ]

  const combined = [...bank, ...generic]
  const out = []
  for (let i = 0; i < count; i++) {
    out.push(shuffleOptions(combined[i % combined.length]))
  }
  return out
}

export const generateQuiz = async (req, res) => {
  try {
    const { skill, topic, count } = req.body
    const userId = req.user._id

    if (!skill || !topic) {
      return res.status(400).json({ message: 'Please provide both skill and topic.' })
    }

    const numQuestions = Math.min(Math.max(Number(count) || 5, 1), 20)

    const prompt = `Create a ${numQuestions}-question multiple choice quiz about "${topic}" for someone learning ${skill}.
Return ONLY a valid JSON array of exactly ${numQuestions} objects.
No markdown, no backticks, no explanation, no extra text at all.
Start your response with [ and end with ]
Each object must have exactly:
- question: string
- options: array of exactly 4 strings
- correct: number 0 to 3 which is the index of the correct answer`

    let questions = null

    if (process.env.OPENROUTER_API_KEY) {
      try {
        const content = await Promise.race([
          askOpenRouterWithFallback(prompt),
          new Promise((_, reject) =>
            setTimeout(() => reject(new Error('AI quiz timeout')), 8500)
          ),
        ])
        const parsed = cleanAndParseJSON(content)
        if (
          Array.isArray(parsed) &&
          parsed.length > 0 &&
          parsed.every(
            (q) =>
              q &&
              typeof q.question === 'string' &&
              Array.isArray(q.options) &&
              q.options.length === 4 &&
              typeof q.correct === 'number'
          )
        ) {
          questions = parsed.slice(0, numQuestions)
        }
      } catch (aiErr) {
        console.warn('⚠️ [Quiz] AI generation fallback triggered:', aiErr.message)
      }
    }

    if (!questions) {
      questions = buildFallbackQuestions(skill, topic, numQuestions)
    }

    const quiz = await Quiz.create({ userId, skill, topic, questions })
    res.status(201).json({ message: 'Quiz generated', quiz })
  } catch (error) {
    console.error('Quiz error:', error.message)
    res.status(500).json({ message: 'Failed to generate quiz: ' + error.message })
  }
}

export const submitQuiz = async (req, res) => {
  try {
    const { answers } = req.body
    const quiz = await Quiz.findOne({
      _id: req.params.id,
      userId: req.user._id,
    })
    if (!quiz) return res.status(404).json({ message: 'Quiz not found' })

    let correct = 0
    quiz.questions.forEach((q, i) => {
      q.userAnswer = answers[i]
      if (answers[i] === q.correct) correct++
    })

    quiz.score = Math.round((correct / quiz.questions.length) * 100)
    quiz.completed = true
    await quiz.save()

    res.json({
      message: 'Quiz submitted',
      quiz,
      correct,
      total: quiz.questions.length,
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

export const getMyQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({ userId: req.user._id }).sort({ createdAt: -1 })
    res.json({ quizzes })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
