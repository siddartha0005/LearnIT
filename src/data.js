export const courses = [
  {
    id: 1,
    title: "JavaScript Fundamentals",
    category: "Programming",
    level: "Beginner",
    duration: "8h",
    thumbnail: "https://placehold.co/400x220/f7df1e/000?text=JavaScript",
    description: "Master the core concepts of JavaScript including variables, functions, arrays, and DOM manipulation.",
    lessons: [
      {
        id: 1, title: "Variables & Data Types", duration: "45m", youtubeId: "edlFjlzxkSI",
        topics: ["var, let, const differences", "Primitive types: string, number, boolean", "null vs undefined", "typeof operator", "Type coercion basics"],
      },
      {
        id: 2, title: "Functions & Scope", duration: "60m", youtubeId: "iLWTnMzWtj4",
        topics: ["Function declarations vs expressions", "Arrow functions", "Lexical scope & closures", "Hoisting explained", "IIFE pattern"],
      },
      {
        id: 3, title: "Arrays & Objects", duration: "75m", youtubeId: "oigfaZ5ApsM",
        topics: ["Array methods: map, filter, reduce", "Destructuring arrays & objects", "Spread & rest operators", "Object shorthand & computed keys", "Shallow vs deep copy"],
      },
      {
        id: 4, title: "DOM Manipulation", duration: "90m", youtubeId: "5fb2aPlgoys",
        topics: ["querySelector & querySelectorAll", "Creating & appending elements", "Event listeners & bubbling", "classList API", "Data attributes"],
      },
      {
        id: 5, title: "Async JavaScript", duration: "80m", youtubeId: "PoRJizFvM7s",
        topics: ["Callbacks & callback hell", "Promises: then/catch/finally", "async/await syntax", "Promise.all & Promise.race", "Fetch API basics"],
      },
    ],
  },
  {
    id: 2,
    title: "React for Beginners",
    category: "Frontend",
    level: "Intermediate",
    duration: "12h",
    thumbnail: "https://placehold.co/400x220/61dafb/000?text=React",
    description: "Learn React from scratch — components, hooks, state management, and building real-world apps.",
    lessons: [
      {
        id: 1, title: "Components & JSX", duration: "60m", youtubeId: "Ke90Tje7VS0",
        topics: ["Functional vs class components", "JSX syntax rules", "Rendering lists with keys", "Conditional rendering", "Fragments"],
      },
      {
        id: 2, title: "Props & State", duration: "75m", youtubeId: "IYvD9oBCuJI",
        topics: ["Passing props down", "PropTypes validation", "useState hook", "Lifting state up", "Controlled vs uncontrolled inputs"],
      },
      {
        id: 3, title: "useEffect & Lifecycle", duration: "70m", youtubeId: "0ZJgIjIuY7U",
        topics: ["useEffect dependency array", "Cleanup functions", "Fetching data on mount", "Avoiding infinite loops", "useLayoutEffect vs useEffect"],
      },
      {
        id: 4, title: "React Router", duration: "60m", youtubeId: "Ul3y1LXxzdU",
        topics: ["BrowserRouter setup", "Route & Routes components", "useNavigate & useParams", "Nested routes", "Protected routes pattern"],
      },
      {
        id: 5, title: "Context API", duration: "80m", youtubeId: "5LrDIWkK_Bc",
        topics: ["createContext & Provider", "useContext hook", "Avoiding prop drilling", "Context with useReducer", "Performance considerations"],
      },
      {
        id: 6, title: "Building a Project", duration: "120m", youtubeId: "b9eMGE7QtTk",
        topics: ["Project structure best practices", "Custom hooks", "Component composition", "Error boundaries", "Deploying to Vercel"],
      },
    ],
  },
  {
    id: 3,
    title: "Python Data Science",
    category: "Data Science",
    level: "Intermediate",
    duration: "15h",
    thumbnail: "https://placehold.co/400x220/3776ab/fff?text=Python",
    description: "Explore data analysis, visualization, and machine learning with Python, Pandas, and Scikit-learn.",
    lessons: [
      {
        id: 1, title: "Python Basics Refresher", duration: "60m", youtubeId: "_uQrJ0TkZlc",
        topics: ["List comprehensions", "Dictionaries & sets", "File I/O", "Exception handling", "Virtual environments & pip"],
      },
      {
        id: 2, title: "NumPy & Pandas", duration: "90m", youtubeId: "vmEHCJofslg",
        topics: ["ndarray creation & operations", "Broadcasting rules", "DataFrame & Series", "Indexing with loc/iloc", "Handling missing data"],
      },
      {
        id: 3, title: "Data Visualization", duration: "75m", youtubeId: "a9UrKTVEeZA",
        topics: ["Matplotlib figures & axes", "Seaborn statistical plots", "Histograms & box plots", "Heatmaps & correlation", "Plotly interactive charts"],
      },
      {
        id: 4, title: "Machine Learning Intro", duration: "100m", youtubeId: "NWONeJKn9Kc",
        topics: ["Supervised vs unsupervised learning", "Train/test split", "Linear & logistic regression", "Decision trees", "Scikit-learn pipeline"],
      },
      {
        id: 5, title: "Model Evaluation", duration: "80m", youtubeId: "85dtiMz9tSo",
        topics: ["Confusion matrix", "Precision, recall, F1-score", "ROC-AUC curve", "Cross-validation", "Hyperparameter tuning with GridSearchCV"],
      },
    ],
  },
  {
    id: 4,
    title: "AWS Cloud Practitioner",
    category: "Cloud",
    level: "Beginner",
    duration: "10h",
    thumbnail: "https://placehold.co/400x220/ff9900/000?text=AWS",
    description: "Get certified with AWS Cloud Practitioner. Covers core services, pricing, security, and architecture.",
    lessons: [
      {
        id: 1, title: "Cloud Concepts", duration: "50m", youtubeId: "M988_fsOSWo",
        topics: ["What is cloud computing", "IaaS vs PaaS vs SaaS", "AWS global infrastructure", "Regions & Availability Zones", "Edge locations & CloudFront"],
      },
      {
        id: 2, title: "Core AWS Services", duration: "90m", youtubeId: "Z3SYDTMP3ME",
        topics: ["EC2 instances & AMIs", "S3 buckets & storage classes", "RDS & DynamoDB", "Lambda serverless functions", "VPC & subnets"],
      },
      {
        id: 3, title: "Security & Compliance", duration: "70m", youtubeId: "7XaEAj9tEAo",
        topics: ["Shared responsibility model", "IAM users, roles & policies", "MFA & password policies", "AWS Shield & WAF", "CloudTrail & Config"],
      },
      {
        id: 4, title: "Billing & Pricing", duration: "60m", youtubeId: "oaZ3R4NCRu8",
        topics: ["Pay-as-you-go model", "Free tier limits", "Cost Explorer & Budgets", "Reserved vs On-Demand vs Spot", "AWS Pricing Calculator"],
      },
      {
        id: 5, title: "Practice Exam", duration: "90m", youtubeId: "SOTamWNgDKc",
        topics: ["Exam format & question types", "Domain weightings", "Common trick questions", "Time management tips", "50 practice questions walkthrough"],
      },
    ],
  },
  {
    id: 5,
    title: "UI/UX Design Principles",
    category: "Design",
    level: "Beginner",
    duration: "6h",
    thumbnail: "https://placehold.co/400x220/a855f7/fff?text=UI%2FUX",
    description: "Learn design thinking, wireframing, prototyping, and usability testing to create great user experiences.",
    lessons: [
      {
        id: 1, title: "Design Thinking", duration: "50m", youtubeId: "a7sEoEvT8l8",
        topics: ["Empathize: user research methods", "Define: problem statements", "Ideate: brainstorming techniques", "Prototype: low-fi sketches", "Test: feedback loops"],
      },
      {
        id: 2, title: "Wireframing", duration: "60m", youtubeId: "qpH7-KFWZRI",
        topics: ["Lo-fi vs hi-fi wireframes", "Grid systems & spacing", "Navigation patterns", "Information architecture", "Wireframing in Figma"],
      },
      {
        id: 3, title: "Prototyping with Figma", duration: "80m", youtubeId: "FTFaQWZBqQ8",
        topics: ["Auto layout & components", "Variants & properties", "Interactive prototypes", "Transitions & animations", "Sharing & developer handoff"],
      },
      {
        id: 4, title: "Usability Testing", duration: "60m", youtubeId: "nYCJTea5AQQ",
        topics: ["Moderated vs unmoderated tests", "Think-aloud protocol", "Task success metrics", "Heatmaps & session recordings", "Iterating from feedback"],
      },
    ],
  },
  {
    id: 6,
    title: "Node.js & REST APIs",
    category: "Backend",
    level: "Intermediate",
    duration: "11h",
    thumbnail: "https://placehold.co/400x220/68a063/fff?text=Node.js",
    description: "Build scalable REST APIs with Node.js, Express, and MongoDB. Covers auth, middleware, and deployment.",
    lessons: [
      {
        id: 1, title: "Node.js Basics", duration: "60m", youtubeId: "TlB_eWDSMt4",
        topics: ["Event loop & non-blocking I/O", "CommonJS modules", "fs & path modules", "npm & package.json", "Environment variables with dotenv"],
      },
      {
        id: 2, title: "Express Framework", duration: "75m", youtubeId: "L72fhGm1tfE",
        topics: ["Routing & HTTP methods", "Middleware chain", "Request & response objects", "Error handling middleware", "Static files & CORS"],
      },
      {
        id: 3, title: "MongoDB & Mongoose", duration: "90m", youtubeId: "DZBGEVgL2eE",
        topics: ["Documents & collections", "Mongoose schemas & models", "CRUD operations", "Validation & virtuals", "Aggregation pipeline"],
      },
      {
        id: 4, title: "Authentication & JWT", duration: "80m", youtubeId: "mbsmsi7l3r4",
        topics: ["Session vs token auth", "bcrypt password hashing", "JWT sign & verify", "Auth middleware", "Refresh token pattern"],
      },
      {
        id: 5, title: "Deployment", duration: "60m", youtubeId: "l134cBAJCuc",
        topics: ["Environment configs", "PM2 process manager", "Deploying to Railway/Render", "Reverse proxy with Nginx", "CI/CD basics with GitHub Actions"],
      },
    ],
  },
  {
    id: 7,
    title: "TypeScript Essentials",
    category: "Programming",
    level: "Intermediate",
    duration: "9h",
    thumbnail: "https://placehold.co/400x220/3178c6/fff?text=TypeScript",
    description: "Add static typing to your JavaScript projects. Learn types, interfaces, generics, and TypeScript with React.",
    lessons: [
      {
        id: 1, title: "Why TypeScript?", duration: "40m", youtubeId: "BCg4U1FzODs",
        topics: ["JS vs TS: key differences", "Setting up tsconfig.json", "tsc compiler basics", "Type inference", "Strict mode benefits"],
      },
      {
        id: 2, title: "Types & Interfaces", duration: "70m", youtubeId: "zM9UPcIyyhQ",
        topics: ["Primitive & literal types", "Union & intersection types", "Interface vs type alias", "Optional & readonly properties", "Index signatures"],
      },
      {
        id: 3, title: "Functions & Classes", duration: "65m", youtubeId: "fsVL_xrYO0w",
        topics: ["Typed function parameters & return", "Overloads", "Access modifiers: public/private/protected", "Abstract classes", "Implementing interfaces"],
      },
      {
        id: 4, title: "Generics", duration: "75m", youtubeId: "nViEqpgwxHE",
        topics: ["Generic functions", "Generic interfaces & classes", "Constraints with extends", "keyof & typeof operators", "Utility types: Partial, Pick, Omit"],
      },
      {
        id: 5, title: "TypeScript with React", duration: "80m", youtubeId: "ydkQlJhodio",
        topics: ["Typing props & state", "React.FC vs function syntax", "useRef & useReducer types", "Typing custom hooks", "Typing API responses"],
      },
      {
        id: 6, title: "Advanced Patterns", duration: "70m", youtubeId: "F_JZFmzo1l8",
        topics: ["Discriminated unions", "Mapped types", "Conditional types", "Template literal types", "Declaration files (.d.ts)"],
      },
    ],
  },
  {
    id: 8,
    title: "Docker & Containers",
    category: "DevOps",
    level: "Intermediate",
    duration: "10h",
    thumbnail: "https://placehold.co/400x220/2496ed/fff?text=Docker",
    description: "Containerize your applications with Docker. Learn images, volumes, networking, and Docker Compose.",
    lessons: [
      {
        id: 1, title: "Container Fundamentals", duration: "55m", youtubeId: "3c-iBn73dDE",
        topics: ["VMs vs containers", "Docker architecture: daemon, client, registry", "Images vs containers", "Docker Hub overview", "Installing Docker Desktop"],
      },
      {
        id: 2, title: "Writing Dockerfiles", duration: "70m", youtubeId: "gAkwW2tuIqE",
        topics: ["FROM, RUN, COPY, CMD instructions", "Layer caching strategy", "Multi-stage builds", ".dockerignore file", "Best practices for small images"],
      },
      {
        id: 3, title: "Volumes & Networking", duration: "65m", youtubeId: "OU6xOM0SE5o",
        topics: ["Named vs bind mount volumes", "Persisting database data", "Bridge, host & overlay networks", "Container DNS resolution", "Exposing & publishing ports"],
      },
      {
        id: 4, title: "Docker Compose", duration: "80m", youtubeId: "HG6yIjZapSA",
        topics: ["docker-compose.yml structure", "Defining multi-service apps", "depends_on & health checks", "Environment variables & secrets", "Scaling services"],
      },
      {
        id: 5, title: "Docker in CI/CD", duration: "70m", youtubeId: "R8_veQiYBjI",
        topics: ["Building images in GitHub Actions", "Pushing to ECR / Docker Hub", "Docker layer caching in CI", "Running tests in containers", "Deploying with docker-compose on a VPS"],
      },
    ],
  },
  {
    id: 9,
    title: "SQL & Database Design",
    category: "Backend",
    level: "Beginner",
    duration: "8h",
    thumbnail: "https://placehold.co/400x220/336791/fff?text=SQL",
    description: "Learn relational database design, SQL queries, joins, indexes, and transactions with PostgreSQL.",
    lessons: [
      {
        id: 1, title: "Relational Model Basics", duration: "50m", youtubeId: "HXV3zeQKqGY",
        topics: ["Tables, rows & columns", "Primary & foreign keys", "Entity-relationship diagrams", "Normalization: 1NF, 2NF, 3NF", "Choosing data types"],
      },
      {
        id: 2, title: "Core SQL Queries", duration: "70m", youtubeId: "7S_tz1z_5bA",
        topics: ["SELECT, WHERE, ORDER BY", "LIMIT & OFFSET pagination", "INSERT, UPDATE, DELETE", "NULL handling with IS NULL", "DISTINCT & aliases"],
      },
      {
        id: 3, title: "Joins & Aggregations", duration: "80m", youtubeId: "9yeOJ0ZMUYw",
        topics: ["INNER, LEFT, RIGHT, FULL JOIN", "Self joins", "GROUP BY & HAVING", "Aggregate functions: COUNT, SUM, AVG", "Subqueries & CTEs"],
      },
      {
        id: 4, title: "Indexes & Performance", duration: "65m", youtubeId: "fsG1XaZEa78",
        topics: ["B-tree vs hash indexes", "EXPLAIN ANALYZE", "Composite indexes", "Partial indexes", "Avoiding N+1 queries"],
      },
      {
        id: 5, title: "Transactions & Integrity", duration: "55m", youtubeId: "P2A1d7IQHGU",
        topics: ["ACID properties", "BEGIN, COMMIT, ROLLBACK", "Isolation levels", "Deadlocks & how to avoid them", "Constraints: UNIQUE, CHECK, NOT NULL"],
      },
    ],
  },
  {
    id: 10,
    title: "Machine Learning with PyTorch",
    category: "Data Science",
    level: "Advanced",
    duration: "18h",
    thumbnail: "https://placehold.co/400x220/ee4c2c/fff?text=PyTorch",
    description: "Build and train neural networks from scratch using PyTorch. Covers CNNs, RNNs, and transfer learning.",
    lessons: [
      {
        id: 1, title: "PyTorch Tensors", duration: "60m", youtubeId: "IC0_FRiX-sw",
        topics: ["Tensor creation & shapes", "Operations & broadcasting", "GPU acceleration with .cuda()", "Autograd & computational graph", "Detaching & numpy bridge"],
      },
      {
        id: 2, title: "Building Neural Networks", duration: "90m", youtubeId: "mozBidd58VQ",
        topics: ["nn.Module & forward()", "Linear layers & activations", "Loss functions: MSE, CrossEntropy", "Optimizers: SGD, Adam", "Training loop pattern"],
      },
      {
        id: 3, title: "Convolutional Networks", duration: "100m", youtubeId: "pDdP0TFzsoQ",
        topics: ["Convolution & pooling layers", "Feature maps visualization", "Batch normalization", "Dropout regularization", "Building a CNN for image classification"],
      },
      {
        id: 4, title: "Recurrent Networks", duration: "95m", youtubeId: "AsNTP8Kwu80",
        topics: ["Sequence modeling basics", "RNN & vanishing gradient", "LSTM & GRU cells", "Bidirectional RNNs", "Text classification with LSTM"],
      },
      {
        id: 5, title: "Transfer Learning", duration: "85m", youtubeId: "K0lWSB2QoIQ",
        topics: ["Pretrained models: ResNet, VGG", "Feature extraction vs fine-tuning", "torchvision.models API", "Custom dataset & DataLoader", "Saving & loading checkpoints"],
      },
      {
        id: 6, title: "Model Deployment", duration: "90m", youtubeId: "XlvLp-myZbc",
        topics: ["TorchScript & tracing", "ONNX export", "Serving with FastAPI", "Quantization basics", "Monitoring model performance"],
      },
    ],
  },
];

export const learningPaths = [
  {
    id: 1,
    title: "Full-Stack Web Developer",
    description: "Go from zero to full-stack by mastering JavaScript, React, and Node.js.",
    icon: "🌐",
    courseIds: [1, 2, 6],
  },
  {
    id: 2,
    title: "Data Scientist",
    description: "Build a career in data science with Python, statistics, and machine learning.",
    icon: "📊",
    courseIds: [3, 10],
  },
  {
    id: 3,
    title: "Cloud & DevOps Engineer",
    description: "Master cloud fundamentals, containers, and CI/CD pipelines.",
    icon: "☁️",
    courseIds: [4, 8, 6],
  },
  {
    id: 4,
    title: "Product Designer",
    description: "Learn design principles and build beautiful, user-friendly products.",
    icon: "🎨",
    courseIds: [5, 2],
  },
  {
    id: 5,
    title: "Backend Engineer",
    description: "Master server-side development with Node.js, SQL, and Docker.",
    icon: "⚙️",
    courseIds: [6, 9, 8],
  },
  {
    id: 6,
    title: "TypeScript Developer",
    description: "Level up from JavaScript to production-grade TypeScript with React.",
    icon: "🔷",
    courseIds: [1, 7, 2],
  },
];
