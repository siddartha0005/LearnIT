// quizzes[courseId][lessonId] = [ { q, options, answer } ]
const quizzes = {
  1: {
    1: [
      { q: "Which keyword creates a block-scoped variable?", options: ["var", "let", "function", "const"], answer: 1 },
      { q: "What does typeof null return?", options: ["null", "undefined", "object", "string"], answer: 2 },
      { q: "Which is a primitive type in JavaScript?", options: ["Array", "Object", "Symbol", "Function"], answer: 2 },
    ],
    2: [
      { q: "What is a closure?", options: ["A loop construct", "A function with access to its outer scope", "An async pattern", "A class method"], answer: 1 },
      { q: "Arrow functions differ from regular functions in their binding of:", options: ["arguments", "this", "return", "scope"], answer: 1 },
      { q: "What is hoisting?", options: ["Moving code to the bottom", "Declarations moved to top of scope", "A CSS technique", "Async execution"], answer: 1 },
    ],
    3: [
      { q: "Which array method returns a new filtered array?", options: ["forEach", "map", "filter", "reduce"], answer: 2 },
      { q: "What does the spread operator (...) do?", options: ["Deletes elements", "Expands iterables", "Creates closures", "Declares variables"], answer: 1 },
      { q: "Destructuring allows you to:", options: ["Delete object keys", "Unpack values from arrays/objects", "Clone arrays deeply", "Sort arrays"], answer: 1 },
    ],
    4: [
      { q: "Which method selects the first matching element?", options: ["getElementById", "querySelector", "querySelectorAll", "getElementsByClass"], answer: 1 },
      { q: "Event bubbling means:", options: ["Events fire from child to parent", "Events fire from parent to child", "Events are cancelled", "Events repeat"], answer: 0 },
      { q: "classList.toggle() does what?", options: ["Removes all classes", "Adds/removes a class", "Checks if class exists", "Renames a class"], answer: 1 },
    ],
    5: [
      { q: "What does async/await simplify?", options: ["DOM manipulation", "Working with Promises", "Variable declarations", "CSS animations"], answer: 1 },
      { q: "Promise.all() resolves when:", options: ["First promise resolves", "All promises resolve", "Any promise rejects", "Timeout occurs"], answer: 1 },
      { q: "The Fetch API returns a:", options: ["Callback", "Observable", "Promise", "Generator"], answer: 2 },
    ],
  },
  2: {
    1: [
      { q: "JSX stands for:", options: ["JavaScript XML", "Java Syntax Extension", "JSON XML", "JavaScript Extra"], answer: 0 },
      { q: "React components must return:", options: ["A string", "A single root element", "An array only", "Nothing"], answer: 1 },
      { q: "Keys in lists help React:", options: ["Style elements", "Identify changed items", "Fetch data", "Handle events"], answer: 1 },
    ],
    2: [
      { q: "useState returns:", options: ["A value only", "A setter only", "[value, setter]", "An object"], answer: 2 },
      { q: "Props are:", options: ["Mutable inside component", "Read-only inputs to a component", "Global variables", "CSS classes"], answer: 1 },
      { q: "Lifting state up means:", options: ["Using Redux", "Moving state to a common parent", "Using localStorage", "Using refs"], answer: 1 },
    ],
    3: [
      { q: "useEffect with [] runs:", options: ["On every render", "Only on mount", "Only on unmount", "Never"], answer: 1 },
      { q: "Cleanup in useEffect prevents:", options: ["Re-renders", "Memory leaks", "Prop changes", "State updates"], answer: 1 },
      { q: "useLayoutEffect fires:", options: ["After paint", "Before paint", "On click", "Asynchronously"], answer: 1 },
    ],
    4: [
      { q: "useParams() retrieves:", options: ["Query strings", "URL parameters", "State values", "Props"], answer: 1 },
      { q: "useNavigate() is used to:", options: ["Fetch data", "Programmatically navigate", "Manage state", "Handle forms"], answer: 1 },
      { q: "Nested routes render:", options: ["On a new page", "Inside parent route's Outlet", "In a modal", "In a sidebar"], answer: 1 },
    ],
    5: [
      { q: "createContext() creates:", options: ["A component", "A context object", "A hook", "A reducer"], answer: 1 },
      { q: "useContext() avoids:", options: ["Re-renders", "Prop drilling", "State mutations", "Side effects"], answer: 1 },
      { q: "Context is best for:", options: ["Local component state", "Global/shared state", "Animations", "Routing"], answer: 1 },
    ],
    6: [
      { q: "Custom hooks must start with:", options: ["use", "hook", "get", "fn"], answer: 0 },
      { q: "Error boundaries catch errors in:", options: ["Event handlers", "Async code", "Render methods", "Hooks"], answer: 2 },
      { q: "Component composition means:", options: ["Using classes", "Building UIs from small reusable pieces", "Using Redux", "Inline styles"], answer: 1 },
    ],
  },
  3: {
    1: [
      { q: "List comprehensions in Python create:", options: ["Generators", "New lists concisely", "Dictionaries", "Tuples"], answer: 1 },
      { q: "pip is used to:", options: ["Run Python scripts", "Install packages", "Debug code", "Format code"], answer: 1 },
      { q: "Exception handling uses:", options: ["if/else", "try/except", "for/while", "with/as"], answer: 1 },
    ],
    2: [
      { q: "A Pandas DataFrame is:", options: ["A 1D array", "A 2D labeled data structure", "A dictionary", "A list of lists"], answer: 1 },
      { q: "loc[] selects data by:", options: ["Integer position", "Label/index", "Boolean mask only", "Column name only"], answer: 1 },
      { q: "NumPy broadcasting allows:", options: ["Looping over arrays", "Operations on arrays of different shapes", "Sorting arrays", "Merging DataFrames"], answer: 1 },
    ],
    3: [
      { q: "Seaborn is built on top of:", options: ["Plotly", "Bokeh", "Matplotlib", "D3.js"], answer: 2 },
      { q: "A heatmap visualizes:", options: ["Time series", "Matrix data with color intensity", "Scatter plots", "Bar charts"], answer: 1 },
      { q: "Plotly charts are:", options: ["Static only", "Interactive", "Terminal-based", "SVG only"], answer: 1 },
    ],
    4: [
      { q: "Supervised learning requires:", options: ["Unlabeled data", "Labeled training data", "No data", "Only test data"], answer: 1 },
      { q: "train_test_split is used to:", options: ["Clean data", "Split data into training and testing sets", "Scale features", "Encode labels"], answer: 1 },
      { q: "A decision tree splits data based on:", options: ["Random guesses", "Feature thresholds that reduce impurity", "Cluster centroids", "Neural weights"], answer: 1 },
    ],
    5: [
      { q: "The confusion matrix shows:", options: ["Model speed", "True/false positives and negatives", "Feature importance", "Loss curves"], answer: 1 },
      { q: "Cross-validation helps:", options: ["Speed up training", "Estimate model performance reliably", "Reduce dataset size", "Increase overfitting"], answer: 1 },
      { q: "GridSearchCV is used for:", options: ["Data cleaning", "Hyperparameter tuning", "Feature selection", "Model deployment"], answer: 1 },
    ],
  },
  4: {
    1: [
      { q: "IaaS provides:", options: ["Software applications", "Virtualized computing infrastructure", "Platform tools", "Database services"], answer: 1 },
      { q: "An AWS Region contains:", options: ["One data center", "Multiple Availability Zones", "One edge location", "One VPC"], answer: 1 },
      { q: "CloudFront is a:", options: ["Database service", "CDN (Content Delivery Network)", "Compute service", "Storage class"], answer: 1 },
    ],
    2: [
      { q: "EC2 provides:", options: ["Serverless functions", "Virtual servers in the cloud", "Object storage", "DNS services"], answer: 1 },
      { q: "S3 is used for:", options: ["Running code", "Object storage", "Virtual networking", "Email services"], answer: 1 },
      { q: "AWS Lambda is:", options: ["A virtual machine", "A serverless compute service", "A database", "A CDN"], answer: 1 },
    ],
    3: [
      { q: "The shared responsibility model means:", options: ["AWS handles everything", "Customer handles everything", "Security is split between AWS and customer", "Only compliance matters"], answer: 2 },
      { q: "IAM stands for:", options: ["Internet Access Management", "Identity and Access Management", "Internal AWS Module", "Integrated App Manager"], answer: 1 },
      { q: "CloudTrail records:", options: ["Network traffic", "API calls and user activity", "Storage usage", "CPU metrics"], answer: 1 },
    ],
    4: [
      { q: "Reserved Instances offer savings when:", options: ["Used occasionally", "Committed to 1 or 3 year term", "Used in multiple regions", "Used with Spot"], answer: 1 },
      { q: "AWS Cost Explorer helps:", options: ["Deploy applications", "Visualize and manage AWS costs", "Configure IAM", "Set up VPCs"], answer: 1 },
      { q: "The AWS Free Tier includes:", options: ["Unlimited EC2", "Limited free usage of many services", "Free support plans", "Free reserved instances"], answer: 1 },
    ],
    5: [
      { q: "The AWS CCP exam has how many questions?", options: ["50", "65", "100", "120"], answer: 1 },
      { q: "Which domain has the highest weight in CCP?", options: ["Billing", "Security", "Cloud Concepts", "Technology"], answer: 2 },
      { q: "The passing score for AWS CCP is:", options: ["650", "700", "720", "750"], answer: 1 },
    ],
  },
  5: {
    1: [
      { q: "The first stage of Design Thinking is:", options: ["Prototype", "Test", "Empathize", "Define"], answer: 2 },
      { q: "A problem statement is created in which stage?", options: ["Empathize", "Define", "Ideate", "Test"], answer: 1 },
      { q: "Brainstorming happens in which stage?", options: ["Define", "Empathize", "Ideate", "Prototype"], answer: 2 },
    ],
    2: [
      { q: "Lo-fi wireframes are:", options: ["High detail mockups", "Simple rough sketches", "Final designs", "Coded prototypes"], answer: 1 },
      { q: "Information architecture refers to:", options: ["Server structure", "How content is organized and navigated", "Color schemes", "Typography choices"], answer: 1 },
      { q: "A grid system helps with:", options: ["Animation timing", "Consistent layout and spacing", "Color selection", "Font pairing"], answer: 1 },
    ],
    3: [
      { q: "Auto layout in Figma helps:", options: ["Export assets", "Create responsive, flexible frames", "Add animations", "Write CSS"], answer: 1 },
      { q: "Variants in Figma allow:", options: ["Multiple color themes", "Different states of a component", "Exporting to code", "Creating grids"], answer: 1 },
      { q: "Developer handoff means:", options: ["Handing off to QA", "Sharing design specs with developers", "Archiving designs", "Presenting to clients"], answer: 1 },
    ],
    4: [
      { q: "Think-aloud protocol means:", options: ["Users read instructions aloud", "Users verbalize thoughts while using a product", "Testers explain the UI", "Developers narrate code"], answer: 1 },
      { q: "A heatmap in UX shows:", options: ["Temperature data", "Where users click and focus attention", "Color usage", "Page load times"], answer: 1 },
      { q: "Moderated usability tests involve:", options: ["No facilitator", "A facilitator guiding the session", "Automated scripts", "Remote-only testing"], answer: 1 },
    ],
  },
  6: {
    1: [
      { q: "Node.js is built on:", options: ["SpiderMonkey", "V8 JavaScript engine", "JavaVM", "Chakra"], answer: 1 },
      { q: "The event loop allows Node.js to:", options: ["Run multiple threads", "Handle async operations non-blockingly", "Compile TypeScript", "Manage databases"], answer: 1 },
      { q: "dotenv is used to:", options: ["Bundle code", "Load environment variables from .env", "Test APIs", "Minify files"], answer: 1 },
    ],
    2: [
      { q: "Express middleware runs:", options: ["Only on errors", "Between request and response", "After response is sent", "Only on GET requests"], answer: 1 },
      { q: "CORS stands for:", options: ["Cross-Origin Resource Sharing", "Client Object Request System", "Code Origin Runtime Service", "Cross-Object Routing System"], answer: 0 },
      { q: "app.use() registers:", options: ["A route only", "Middleware or routers", "A database", "A template engine"], answer: 1 },
    ],
    3: [
      { q: "MongoDB stores data as:", options: ["Tables", "BSON documents", "CSV files", "XML"], answer: 1 },
      { q: "Mongoose schemas define:", options: ["API routes", "The structure of documents", "Server config", "Middleware"], answer: 1 },
      { q: "The aggregation pipeline in MongoDB:", options: ["Runs JavaScript", "Processes documents through stages", "Manages indexes", "Handles auth"], answer: 1 },
    ],
    4: [
      { q: "bcrypt is used to:", options: ["Encrypt network traffic", "Hash passwords securely", "Sign JWT tokens", "Validate emails"], answer: 1 },
      { q: "JWT stands for:", options: ["Java Web Token", "JSON Web Token", "JavaScript Web Transfer", "JSON Web Transfer"], answer: 1 },
      { q: "A refresh token is used to:", options: ["Log users out", "Obtain new access tokens without re-login", "Hash passwords", "Validate sessions"], answer: 1 },
    ],
    5: [
      { q: "PM2 is a:", options: ["Package manager", "Process manager for Node.js", "Database tool", "Testing framework"], answer: 1 },
      { q: "Nginx is commonly used as a:", options: ["Database", "Reverse proxy", "Package manager", "Test runner"], answer: 1 },
      { q: "GitHub Actions is used for:", options: ["Code reviews", "CI/CD automation", "Project management", "Database migrations"], answer: 1 },
    ],
  },
  7: {
    1: [
      { q: "TypeScript is a:", options: ["Runtime environment", "Superset of JavaScript", "Framework", "Database language"], answer: 1 },
      { q: "tsconfig.json configures:", options: ["npm packages", "The TypeScript compiler", "ESLint rules", "Webpack"], answer: 1 },
      { q: "Type inference means:", options: ["Manual type annotation", "TypeScript automatically deduces types", "Runtime type checking", "Dynamic typing"], answer: 1 },
    ],
    2: [
      { q: "A union type uses:", options: ["& operator", "| operator", "+ operator", "? operator"], answer: 1 },
      { q: "readonly prevents:", options: ["Type errors", "Property reassignment", "Null values", "Optional chaining"], answer: 1 },
      { q: "An index signature allows:", options: ["Dynamic property names", "Optional properties", "Readonly arrays", "Generic constraints"], answer: 0 },
    ],
    3: [
      { q: "private in TypeScript means:", options: ["Accessible everywhere", "Only accessible within the class", "Accessible in subclasses", "Accessible in modules"], answer: 1 },
      { q: "An abstract class:", options: ["Cannot have methods", "Cannot be instantiated directly", "Is always generic", "Has no constructor"], answer: 1 },
      { q: "Function overloads allow:", options: ["Multiple return types", "Multiple function signatures", "Async functions", "Default parameters"], answer: 1 },
    ],
    4: [
      { q: "Generics allow:", options: ["Runtime type checks", "Reusable type-safe code", "Dynamic imports", "Async operations"], answer: 1 },
      { q: "The keyof operator returns:", options: ["Values of an object", "A union of an object's keys", "An array of keys", "A mapped type"], answer: 1 },
      { q: "Partial<T> makes all properties:", options: ["Required", "Readonly", "Optional", "Nullable"], answer: 2 },
    ],
    5: [
      { q: "React.FC is:", options: ["A class component type", "A functional component type", "A hook", "A context type"], answer: 1 },
      { q: "To type a useState hook:", options: ["useState<Type>()", "useState(Type)", "useState: Type", "useState[Type]"], answer: 0 },
      { q: "useRef<HTMLDivElement> types:", options: ["A state value", "A ref to a div element", "A context", "A reducer"], answer: 1 },
    ],
    6: [
      { q: "A discriminated union uses:", options: ["Generic constraints", "A common literal type field", "Index signatures", "Mapped types"], answer: 1 },
      { q: "Mapped types transform:", options: ["Runtime values", "All properties of a type", "Function signatures", "Module exports"], answer: 1 },
      { q: ".d.ts files contain:", options: ["Runtime code", "Type declarations only", "Test cases", "Configuration"], answer: 1 },
    ],
  },
  8: {
    1: [
      { q: "Containers differ from VMs because they:", options: ["Include a full OS", "Share the host OS kernel", "Are slower", "Require more memory"], answer: 1 },
      { q: "Docker Hub is a:", options: ["Local registry", "Cloud-based image registry", "Container runtime", "Orchestration tool"], answer: 1 },
      { q: "A Docker image is:", options: ["A running container", "A read-only template for containers", "A volume", "A network"], answer: 1 },
    ],
    2: [
      { q: "The FROM instruction in a Dockerfile:", options: ["Copies files", "Sets the base image", "Runs commands", "Exposes ports"], answer: 1 },
      { q: "Multi-stage builds help:", options: ["Speed up runtime", "Reduce final image size", "Add more layers", "Enable networking"], answer: 1 },
      { q: ".dockerignore works like:", options: ["Dockerfile", ".gitignore", "docker-compose.yml", ".env"], answer: 1 },
    ],
    3: [
      { q: "A named volume persists data:", options: ["Only during container runtime", "Independently of container lifecycle", "In the image", "In memory"], answer: 1 },
      { q: "The bridge network is:", options: ["The default container network", "A host network", "An overlay network", "A macvlan network"], answer: 0 },
      { q: "Publishing a port with -p maps:", options: ["Container port to host port", "Host port to image", "Volume to port", "Network to container"], answer: 0 },
    ],
    4: [
      { q: "docker-compose.yml defines:", options: ["Dockerfiles", "Multi-container application services", "Network policies only", "Volume backups"], answer: 1 },
      { q: "depends_on ensures:", options: ["Service health", "Service start order", "Volume mounting", "Port mapping"], answer: 1 },
      { q: "Secrets in Docker Compose are used for:", options: ["Logging", "Sensitive data like passwords", "Port configs", "Image names"], answer: 1 },
    ],
    5: [
      { q: "ECR stands for:", options: ["Elastic Container Registry", "Elastic Compute Runtime", "External Container Repo", "Elastic Cloud Runtime"], answer: 0 },
      { q: "Layer caching in CI speeds up builds by:", options: ["Skipping tests", "Reusing unchanged layers", "Compressing images", "Parallelizing jobs"], answer: 1 },
      { q: "Running tests in containers ensures:", options: ["Faster tests", "Consistent test environments", "No dependencies needed", "Smaller images"], answer: 1 },
    ],
  },
  9: {
    1: [
      { q: "A primary key must be:", options: ["Nullable", "Unique and not null", "A foreign key", "An integer only"], answer: 1 },
      { q: "3NF normalization eliminates:", options: ["Duplicate rows", "Transitive dependencies", "Primary keys", "Foreign keys"], answer: 1 },
      { q: "An ER diagram shows:", options: ["SQL queries", "Entities and their relationships", "Index structures", "Query plans"], answer: 1 },
    ],
    2: [
      { q: "ORDER BY sorts results:", options: ["Before filtering", "After SELECT", "Before GROUP BY", "Only ascending"], answer: 1 },
      { q: "DISTINCT removes:", options: ["NULL values", "Duplicate rows", "Empty strings", "Foreign keys"], answer: 1 },
      { q: "OFFSET is used for:", options: ["Sorting", "Pagination", "Filtering", "Joining"], answer: 1 },
    ],
    3: [
      { q: "INNER JOIN returns:", options: ["All rows from both tables", "Only matching rows from both tables", "All rows from left table", "All rows from right table"], answer: 1 },
      { q: "GROUP BY is used with:", options: ["WHERE clause", "Aggregate functions", "ORDER BY only", "DISTINCT only"], answer: 1 },
      { q: "A CTE (Common Table Expression) uses:", options: ["TEMP keyword", "WITH keyword", "CREATE keyword", "DECLARE keyword"], answer: 1 },
    ],
    4: [
      { q: "EXPLAIN ANALYZE shows:", options: ["Table structure", "Query execution plan and timing", "Index definitions", "Row counts only"], answer: 1 },
      { q: "A composite index covers:", options: ["One column", "Multiple columns", "All columns", "Foreign keys only"], answer: 1 },
      { q: "N+1 query problem occurs when:", options: ["Too many indexes exist", "One query spawns N additional queries", "Joins are missing", "Transactions fail"], answer: 1 },
    ],
    5: [
      { q: "ACID stands for:", options: ["Atomicity, Consistency, Isolation, Durability", "Access, Control, Index, Data", "Async, Concurrent, Isolated, Durable", "Atomic, Cached, Indexed, Distributed"], answer: 0 },
      { q: "ROLLBACK undoes:", options: ["Committed transactions", "Uncommitted transaction changes", "Index changes", "Schema changes"], answer: 1 },
      { q: "A deadlock occurs when:", options: ["A query is too slow", "Two transactions wait on each other's locks", "An index is missing", "A constraint is violated"], answer: 1 },
    ],
  },
  10: {
    1: [
      { q: "PyTorch tensors are similar to:", options: ["Python lists", "NumPy arrays", "Pandas DataFrames", "Dictionaries"], answer: 1 },
      { q: "Autograd in PyTorch computes:", options: ["Forward passes", "Gradients automatically", "Loss functions", "Batch sizes"], answer: 1 },
      { q: ".cuda() moves a tensor to:", options: ["CPU", "GPU", "RAM", "Disk"], answer: 1 },
    ],
    2: [
      { q: "nn.Module is the base class for:", options: ["Datasets", "Neural network models", "Optimizers", "Loss functions"], answer: 1 },
      { q: "Adam optimizer is known for:", options: ["Simplicity", "Adaptive learning rates", "No hyperparameters", "Slow convergence"], answer: 1 },
      { q: "CrossEntropyLoss is used for:", options: ["Regression", "Multi-class classification", "Clustering", "Dimensionality reduction"], answer: 1 },
    ],
    3: [
      { q: "Pooling layers in CNNs:", options: ["Add parameters", "Reduce spatial dimensions", "Increase depth", "Apply activation"], answer: 1 },
      { q: "Batch normalization helps:", options: ["Increase overfitting", "Stabilize and speed up training", "Reduce dataset size", "Remove dropout"], answer: 1 },
      { q: "Dropout regularization works by:", options: ["Adding noise to inputs", "Randomly zeroing neurons during training", "Reducing learning rate", "Clipping gradients"], answer: 1 },
    ],
    4: [
      { q: "LSTMs solve the vanishing gradient problem using:", options: ["Attention mechanisms", "Cell state and gates", "Residual connections", "Batch normalization"], answer: 1 },
      { q: "A bidirectional RNN processes sequences:", options: ["Forward only", "Both forward and backward", "Randomly", "In parallel"], answer: 1 },
      { q: "GRU differs from LSTM by having:", options: ["More gates", "Fewer gates (simpler)", "No hidden state", "Attention layers"], answer: 1 },
    ],
    5: [
      { q: "Transfer learning reuses:", options: ["Random weights", "Pretrained model weights", "Only the optimizer", "Only the loss function"], answer: 1 },
      { q: "Fine-tuning means:", options: ["Freezing all layers", "Training pretrained weights on new data", "Using a new architecture", "Removing layers"], answer: 1 },
      { q: "DataLoader in PyTorch handles:", options: ["Model saving", "Batching and shuffling data", "Loss computation", "Gradient clipping"], answer: 1 },
    ],
    6: [
      { q: "TorchScript converts models to:", options: ["ONNX format", "A serializable, optimizable format", "Python bytecode", "TensorFlow format"], answer: 1 },
      { q: "ONNX allows:", options: ["Training models faster", "Interoperability between ML frameworks", "GPU acceleration", "Data augmentation"], answer: 1 },
      { q: "Quantization reduces model size by:", options: ["Pruning layers", "Using lower precision numbers", "Removing dropout", "Reducing batch size"], answer: 1 },
    ],
  },
};

export default quizzes;
