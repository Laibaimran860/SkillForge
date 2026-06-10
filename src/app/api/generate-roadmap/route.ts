import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { goal, skillLevel } = await request.json();

    if (!goal) {
      return NextResponse.json({ error: 'Career goal is required' }, { status: 400 });
    }

    const level = skillLevel || 'Beginner';
    const goalLower = goal.toLowerCase();

    let weeks: Array<{
      week: number;
      title: string;
      description: string;
      tasks: Array<{ id: string; text: string; completed: boolean }>;
    }> = [];

    if (goalLower.includes('front') || goalLower.includes('react') || goalLower.includes('web') || goalLower.includes('ui') || goalLower.includes('designer')) {
      // FRONTEND PATHWAY
      if (level === 'Beginner') {
        weeks = [
          {
            week: 1,
            title: "HTML5, CSS3 & Modern Styling",
            description: "Master document semantic structure, layout systems (Flexbox, Grid), and CSS variables.",
            tasks: [
              { id: "w1-t1", text: "Learn HTML5 semantic tags and accessible web principles (WCAG)", completed: false },
              { id: "w1-t2", text: "Master CSS layout techniques: Flexbox alignments and CSS Grid areas", completed: false },
              { id: "w1-t3", text: "Build a responsive startup landing page using Tailwind CSS v4", completed: false }
            ]
          },
          {
            week: 2,
            title: "JavaScript & DOM Manipulation",
            description: "Understand JavaScript basics, event handling, async data, and JSON interactions.",
            tasks: [
              { id: "w2-t1", text: "Understand JavaScript variables, scopes, functions, and array methods", completed: false },
              { id: "w2-t2", text: "Perform DOM query selection, modify attributes, and attach custom event listeners", completed: false },
              { id: "w2-t3", text: "Fetch user profiles from a public JSON API and display them in a card grid", completed: false }
            ]
          },
          {
            week: 3,
            title: "React Fundamentals & Components",
            description: "Learn component building, state management, props, and standard React hooks.",
            tasks: [
              { id: "w3-t1", text: "Learn JSX, props passing, and key list rendering concepts", completed: false },
              { id: "w3-t2", text: "Manage dynamic input forms using useState and side effects with useEffect", completed: false },
              { id: "w3-t3", text: "Build an interactive Todo List application with LocalStorage persistence", completed: false }
            ]
          },
          {
            week: 4,
            title: "Frontend Testing & Deployment",
            description: "Deploy client-side applications, run basic tests, and organize build folders.",
            tasks: [
              { id: "w4-t1", text: "Learn version control using Git, committing changes, and pushing to GitHub", completed: false },
              { id: "w4-t2", text: "Connect your repository to Vercel/Netlify for automated continuous deployment", completed: false },
              { id: "w4-t3", text: "Write simple unit assertions using Jest or React Testing Library", completed: false }
            ]
          }
        ];
      } else if (level === 'Intermediate') {
        weeks = [
          {
            week: 1,
            title: "React Hooks, Context & Performance",
            description: "Examine custom hooks, state sharing with Context, and React optimization patterns.",
            tasks: [
              { id: "w1-t1", text: "Implement React Context API or Zustand to share global authentication states", completed: false },
              { id: "w1-t2", text: "Optimize component renders using React.memo, useMemo, and useCallback", completed: false },
              { id: "w1-t3", text: "Write custom hooks to manage fetch actions, window resize listeners, or form inputs", completed: false }
            ]
          },
          {
            week: 2,
            title: "Next.js App Router & Server Components",
            description: "Transition from SPA React to server-rendering, layouts, and data fetch strategies.",
            tasks: [
              { id: "w2-t1", text: "Understand the differences between Server Components (RSC) and Client Components", completed: false },
              { id: "w2-t2", text: "Configure page metadata, dynamic route segments, and persistent nested layouts", completed: false },
              { id: "w2-t3", text: "Fetch data on the server with fetch() caching options (revalidate, no-store)", completed: false }
            ]
          },
          {
            week: 3,
            title: "Advanced CSS, Animations & Tailwind v4",
            description: "Build premium visual interfaces with smooth transitions, theme adjustments, and tailwind customizations.",
            tasks: [
              { id: "w3-t1", text: "Create responsive glassmorphic cards using backdrop blur and custom shadow filters", completed: false },
              { id: "w3-t2", text: "Build transition micro-interactions and framer-motion keyframe animations", completed: false },
              { id: "w3-t3", text: "Implement custom theme directives using @theme in Tailwind CSS v4", completed: false }
            ]
          },
          {
            week: 4,
            title: "TypeScript & State Management",
            description: "Add TypeScript types to React, secure route components, and handle asynchronous actions.",
            tasks: [
              { id: "w4-t1", text: "Convert a React project to TypeScript, defining interface structures for APIs", completed: false },
              { id: "w4-t2", text: "Integrate TanStack Query (React Query) for API caching and mutation handling", completed: false },
              { id: "w4-t3", text: "Verify code styling and types using ESLint and Next.js compiler tests", completed: false }
            ]
          }
        ];
      } else {
        // Advanced
        weeks = [
          {
            week: 1,
            title: "Next.js Server Actions & API Design",
            description: "Implement secure server mutations, cache validations, and API middleware controls.",
            tasks: [
              { id: "w1-t1", text: "Write Next.js Server Actions with Zod validation for secure form submissions", completed: false },
              { id: "w1-t2", text: "Configure middleware to intercept routes, verifying JWTs or auth sessions", completed: false },
              { id: "w1-t3", text: "Optimize images, static exports, and edge runtime routing parameters", completed: false }
            ]
          },
          {
            week: 2,
            title: "Micro-Frontends & Design Systems",
            description: "Build enterprise components, manage monorepos, and scale styles consistently.",
            tasks: [
              { id: "w2-t1", text: "Publish modular UI packages to private registry or set up a Turborepo monorepo", completed: false },
              { id: "w2-t2", text: "Implement strict web accessibility standards (ARIA attributes, keyboard traps)", completed: false },
              { id: "w2-t3", text: "Develop headless component structures using Tailwind CSS and Radix UI", completed: false }
            ]
          },
          {
            week: 3,
            title: "Performance Audits, SEO & Security",
            description: "Optimize Core Web Vitals, sanitize payloads, and manage meta setups.",
            tasks: [
              { id: "w3-t1", text: "Audit layouts via Lighthouse and resolve cumulative layout shifts (CLS)", completed: false },
              { id: "w3-t2", text: "Inject canonical tags, structured JSON-LD data, and OG graphics dynamically", completed: false },
              { id: "w3-t3", text: "Harden client data inputs against Cross-Site Scripting (XSS) and CSRF attacks", completed: false }
            ]
          },
          {
            week: 4,
            title: "CI/CD Pipelines, Testing Suites & Monitoring",
            description: "Automate delivery pipelines, write full e2e assertions, and track runtime reports.",
            tasks: [
              { id: "w4-t1", text: "Write complete E2E user flow tests using Playwright or Cypress", completed: false },
              { id: "w4-t2", text: "Build a GitHub Action script compiling code, running tests, and reporting bundle sizes", completed: false },
              { id: "w4-t3", text: "Connect production logs to Vercel Analytics or Sentry error capture tools", completed: false }
            ]
          }
        ];
      }
    } else if (goalLower.includes('back') || goalLower.includes('node') || goalLower.includes('api') || goalLower.includes('database')) {
      // BACKEND PATHWAY
      if (level === 'Beginner') {
        weeks = [
          {
            week: 1,
            title: "Node.js Basics & Scripting",
            description: "Set up the local runtime environment, understand modules, and write terminal scripts.",
            tasks: [
              { id: "w1-t1", text: "Install Node.js, understand npm package command runs, and write Hello World", completed: false },
              { id: "w1-t2", text: "Perform file actions (read/write) using the Node.js native 'fs/promises' API", completed: false },
              { id: "w1-t3", text: "Learn JavaScript ES6 modules, import/export styles, and asynchronous event loops", completed: false }
            ]
          },
          {
            week: 2,
            title: "HTTP Servers & Express API",
            description: "Learn how networks communicate, define routes, parse JSON inputs, and return responses.",
            tasks: [
              { id: "w2-t1", text: "Set up an Express.js server and configure default JSON middleware helpers", completed: false },
              { id: "w2-t2", text: "Implement HTTP GET and POST routes to fetch and append database items", completed: false },
              { id: "w2-t3", text: "Validate client payloads and return correct HTTP status codes (200, 400, 404, 500)", completed: false }
            ]
          },
          {
            week: 3,
            title: "Relational Databases & SQL",
            description: "Examine structured relational tables, primary keys, relational data, and basic SQL commands.",
            tasks: [
              { id: "w3-t1", text: "Install PostgreSQL or SQLite and learn SELECT, INSERT, UPDATE, DELETE queries", completed: false },
              { id: "w3-t2", text: "Define table schemas with relations (one-to-many, many-to-many) using database tools", completed: false },
              { id: "w3-t3", text: "Connect Node.js to a local SQL database using raw drivers or a simple query helper", completed: false }
            ]
          },
          {
            week: 4,
            title: "Authentication & Deployment",
            description: "Learn basic security protocols, user password hashing, and hosting backend projects.",
            tasks: [
              { id: "w4-t1", text: "Implement password hashing using bcrypt before writing user records to the database", completed: false },
              { id: "w4-t2", text: "Create login checks and sign signed tokens (JSON Web Tokens) to verify users", completed: false },
              { id: "w4-t3", text: "Deploy your backend service to Render or Railway and hook up a managed database", completed: false }
            ]
          }
        ];
      } else if (level === 'Intermediate') {
        weeks = [
          {
            week: 1,
            title: "TypeScript Backend & Prisma ORM",
            description: "Migrate Node servers to static TypeScript types and work with powerful type-safe ORMs.",
            tasks: [
              { id: "w1-t1", text: "Configure tsconfig.json and ts-node for compiling server code in TypeScript", completed: false },
              { id: "w1-t2", text: "Define models, run database migrations, and perform CRUD calls with Prisma ORM", completed: false },
              { id: "w1-t3", text: "Leverage TS interfaces to validate backend server requests and API structures", completed: false }
            ]
          },
          {
            week: 2,
            title: "REST APIs Design & API Middleware",
            description: "Design production-grade REST APIs, structure routing, and build custom request filters.",
            tasks: [
              { id: "w2-t1", text: "Build custom middleware for request logging, error catches, and rate limits", completed: false },
              { id: "w2-t2", text: "Configure CORS, secure headers (Helmet), and compress response payloads", completed: false },
              { id: "w2-t3", text: "Draft comprehensive API documentation using Swagger UI or Postman API definitions", completed: false }
            ]
          },
          {
            week: 3,
            title: "NoSQL Databases & File Stores",
            description: "Evaluate document stores (MongoDB) and configure cloud file storages (Amazon S3).",
            tasks: [
              { id: "w3-t1", text: "Set up MongoDB schemas using Mongoose and write complex aggregate pipelines", completed: false },
              { id: "w3-t2", text: "Connect AWS SDK to upload, delete, and request signed URLs for user assets", completed: false },
              { id: "w3-t3", text: "Implement transaction logs and automatic table indexes to boost search queries", completed: false }
            ]
          },
          {
            week: 4,
            title: "Testing, Containerization & CI/CD",
            description: "Write integration tests, package dependencies in containers, and deliver deployments.",
            tasks: [
              { id: "w4-t1", text: "Write backend integration tests using Supertest and Mocha/Jest", completed: false },
              { id: "w4-t2", text: "Write a custom Dockerfile to containerize your API application", completed: false },
              { id: "w4-t3", text: "Configure automatic GitHub Actions to run tests and deploy containers", completed: false }
            ]
          }
        ];
      } else {
        // Advanced
        weeks = [
          {
            week: 1,
            title: "System Architecture & Microservices",
            description: "Deconstruct monolith structures, build events, and communicate using messages.",
            tasks: [
              { id: "w1-t1", text: "Refactor API routes into modular microservices using Nest.js or Go", completed: false },
              { id: "w1-t2", text: "Establish real-time event streaming using message brokers like RabbitMQ or Kafka", completed: false },
              { id: "w1-t3", text: "Build API gateways to handle reverse proxy requests, rate limits, and route paths", completed: false }
            ]
          },
          {
            week: 2,
            title: "Caching, Queues & Distributed Systems",
            description: "Optimize high-load databases, schedule async workers, and manage memory databases.",
            tasks: [
              { id: "w2-t1", text: "Integrate Redis to cache slow API database reads and verify hit/miss metrics", completed: false },
              { id: "w2-t2", text: "Create background job processing queues using BullMQ and Redis", completed: false },
              { id: "w2-t3", text: "Implement read replicas, database clustering, and horizontal scaling patterns", completed: false }
            ]
          },
          {
            week: 3,
            title: "Security Hardening, IAM & Cryptography",
            description: "Deploy top security policies, configure OAuth, and handle encryption.",
            tasks: [
              { id: "w3-t1", text: "Configure OAuth2.0 authentication flows (Google/GitHub) or SSO systems", completed: false },
              { id: "w3-t2", text: "Implement field-level encryption for database columns holding sensitive user records", completed: false },
              { id: "w3-t3", text: "Mitigate SQL injections, OWASP Top 10 vulnerabilities, and configure strict CORS", completed: false }
            ]
          },
          {
            week: 4,
            title: "Kubernetes, Cloud Infrastructure & Observability",
            description: "Provision cloud infrastructure using code, orchestrate nodes, and audit stats.",
            tasks: [
              { id: "w4-t1", text: "Provision VPC networks, server instances, and SQL databases using Terraform", completed: false },
              { id: "w4-t2", text: "Write Kubernetes manifests (deployments, services, ingresses) to orchestrate workloads", completed: false },
              { id: "w4-t3", text: "Integrate Prometheus monitoring metrics, Grafana charts, and central Logstash indexes", completed: false }
            ]
          }
        ];
      }
    } else if (goalLower.includes('data') || goalLower.includes('python') || goalLower.includes('ml') || goalLower.includes('ai') || goalLower.includes('intelligence')) {
      // DATA SCIENCE & AI PATHWAY
      if (level === 'Beginner') {
        weeks = [
          {
            week: 1,
            title: "Python Programming & Libraries",
            description: "Master Python fundamentals, basic scripts, and key mathematical packages.",
            tasks: [
              { id: "w1-t1", text: "Write core Python scripts with loops, functions, lists, and file handlers", completed: false },
              { id: "w1-t2", text: "Learn linear algebra operations and multi-dimensional grids using NumPy", completed: false },
              { id: "w1-t3", text: "Manipulate structured data tables, load CSVs, and filter records in Pandas", completed: false }
            ]
          },
          {
            week: 2,
            title: "Data Visualization & SQL",
            description: "Translate data into charts and retrieve datasets from relational databases.",
            tasks: [
              { id: "w2-t1", text: "Create line charts, histograms, and scatter plots using Matplotlib and Seaborn", completed: false },
              { id: "w2-t2", text: "Write SQL queries to join and group transactional records inside a database", completed: false },
              { id: "w2-t3", text: "Load database query results directly into Pandas DataFrames for quick analysis", completed: false }
            ]
          },
          {
            week: 3,
            title: "Introduction to Machine Learning",
            description: "Implement simple predictive algorithms using standard frameworks.",
            tasks: [
              { id: "w3-t1", text: "Perform data splits (train/test) and feature scaling using Scikit-Learn", completed: false },
              { id: "w3-t2", text: "Train Linear and Logistic Regression models to predict labels and values", completed: false },
              { id: "w3-t3", text: "Assess accuracy metrics: R-squared, Confusion Matrix, Precision, and Recall", completed: false }
            ]
          },
          {
            week: 4,
            title: "Model Deploy & API integration",
            description: "Package model weights and build interactive prediction dashboards.",
            tasks: [
              { id: "w4-t1", text: "Export trained model weights to disk using Joblib or Pickle files", completed: false },
              { id: "w4-t2", text: "Build a web dashboard using Streamlit to load models and receive user inputs", completed: false },
              { id: "w4-t3", text: "Host your interactive Streamlit demo app on Streamlit Cloud or HuggingFace", completed: false }
            ]
          }
        ];
      } else if (level === 'Intermediate') {
        weeks = [
          {
            week: 1,
            title: "Advanced ML & Feature Engineering",
            description: "Work with ensemble models, handle missing data, and tune hyper-parameters.",
            tasks: [
              { id: "w1-t1", text: "Implement tree-based models: Random Forests, Gradient Boosting (XGBoost)", completed: false },
              { id: "w1-t2", text: "Handle missing values, encode categories (one-hot), and engineer polynomial features", completed: false },
              { id: "w1-t3", text: "Execute GridSearchCV or Optuna pipelines to optimize model hyper-parameters", completed: false }
            ]
          },
          {
            week: 2,
            title: "Deep Learning & PyTorch Basics",
            description: "Configure neural network structures, build backpropagation loops, and manage tensors.",
            tasks: [
              { id: "w2-t1", text: "Understand tensors, activation functions (ReLU, Sigmoid), and network backprop", completed: false },
              { id: "w2-t2", text: "Construct a multi-layer perceptron neural network using PyTorch or Keras", completed: false },
              { id: "w2-t3", text: "Train the neural network to classify handwritten digits (MNIST dataset)", completed: false }
            ]
          },
          {
            week: 3,
            title: "Natural Language Processing (NLP)",
            description: "Clean text structures, apply vectorization, and build basic classifiers.",
            tasks: [
              { id: "w3-t1", text: "Clean datasets by removing stopwords, stemming, and tokenizing words via NLTK/SpaCy", completed: false },
              { id: "w3-t2", text: "Convert text variables to vectors using TF-IDF and bag-of-words pipelines", completed: false },
              { id: "w3-t3", text: "Build a text sentiment analysis classifier using PyTorch or Scikit-Learn", completed: false }
            ]
          },
          {
            week: 4,
            title: "Production APIs & Flask/FastAPI",
            description: "Build endpoints that load models, serve predictions, and test response times.",
            tasks: [
              { id: "w4-t1", text: "Write a high-performance FastAPI backend server that loads your PyTorch weights", completed: false },
              { id: "w4-t2", text: "Implement CORS, format input payloads, and return predicted classes in JSON", completed: false },
              { id: "w4-t3", text: "Write unit tests to verify model predictions against a small set of mock test inputs", completed: false }
            ]
          }
        ];
      } else {
        // Advanced
        weeks = [
          {
            week: 1,
            title: "Large Language Models & RAG",
            description: "Build custom AI setups using prompt frameworks and vector indexing.",
            tasks: [
              { id: "w1-t1", text: "Deploy open-source LLMs locally or via APIs using LangChain or LlamaIndex", completed: false },
              { id: "w1-t2", text: "Set up a Vector Database (Pinecone, ChromaDB, PGVector) to store text embeddings", completed: false },
              { id: "w1-t3", text: "Implement a Retrieval-Augmented Generation (RAG) system with custom data feeds", completed: false }
            ]
          },
          {
            week: 2,
            title: "Fine-Tuning & Model Optimization",
            description: "Adapt models using Parameter-Efficient Fine-Tuning (PEFT) and optimize graphs.",
            tasks: [
              { id: "w2-t1", text: "Fine-tune a pre-trained LLM (e.g., Llama, Mistral) on custom datasets using LoRA", completed: false },
              { id: "w2-t2", text: "Optimize model graphs for production speeds using ONNX Runtime or TensorRT", completed: false },
              { id: "w2-t3", text: "Quantize models to 4-bit or 8-bit precision to reduce memory sizes", completed: false }
            ]
          },
          {
            week: 3,
            title: "LLMOps & MLOps Pipelines",
            description: "Set up model version registries, track runs, and automate training deployments.",
            tasks: [
              { id: "w3-t1", text: "Configure MLflow or Weights & Biases to track training runs, parameters, and results", completed: false },
              { id: "w3-t2", text: "Build automated retraining pipelines that run on code triggers or new datasets", completed: false },
              { id: "w3-t3", text: "Deploy model inference servers on Triton Inference Server or BentoML containers", completed: false }
            ]
          },
          {
            week: 4,
            title: "AI Security, Guardrails & Evaluation",
            description: "Protect LLM endpoints, validate prompts, and audit answers.",
            tasks: [
              { id: "w4-t1", text: "Configure prompt guardrails (NeMo Guardrails) to block jailbreaks and injections", completed: false },
              { id: "w4-t2", text: "Define model evaluation frameworks assessing factual accuracy and hallucinations", completed: false },
              { id: "w4-t3", text: "Deploy model traffic monitors tracking latency, token usage, and user reports", completed: false }
            ]
          }
        ];
      }
    } else if (goalLower.includes('devops') || goalLower.includes('cloud') || goalLower.includes('system') || goalLower.includes('site') || goalLower.includes('sre')) {
      // DEVOPS PATHWAY
      if (level === 'Beginner') {
        weeks = [
          {
            week: 1,
            title: "Linux CLI & Scripting",
            description: "Navigate Linux, manage system resources, and write automation scripts.",
            tasks: [
              { id: "w1-t1", text: "Master Bash terminal navigation: paths, file operations, grep, and logs", completed: false },
              { id: "w1-t2", text: "Write Bash automation scripts that monitor folder sizes and log events", completed: false },
              { id: "w1-t3", text: "Understand user permissions (chmod/chown), SSH keys, and firewall configurations", completed: false }
            ]
          },
          {
            week: 2,
            title: "Git & CI/CD Fundamentals",
            description: "Learn version control branching, merging, and automation foundations.",
            tasks: [
              { id: "w2-t1", text: "Understand Git branching models: master, development, and pull requests", completed: false },
              { id: "w2-t2", text: "Write your first CI/CD pipeline using GitHub Actions to lint and build JavaScript files", completed: false },
              { id: "w2-t3", text: "Configure environment variables and encrypt database secrets in repo settings", completed: false }
            ]
          },
          {
            week: 3,
            title: "Docker & Containerization",
            description: "Isolate application code, build images, and run multi-container configurations.",
            tasks: [
              { id: "w3-t1", text: "Write a production-ready Dockerfile for a Next.js or Node.js server app", completed: false },
              { id: "w3-t2", text: "Manage local databases and API services together using docker-compose.yml", completed: false },
              { id: "w3-t3", text: "Learn image layers, build cache optimization, and registry uploads", completed: false }
            ]
          },
          {
            week: 4,
            title: "Cloud Hosting & Web Servers",
            description: "Deploy apps to serverless clouds and manage reverse proxies.",
            tasks: [
              { id: "w4-t1", text: "Deploy container images to AWS App Runner, Render, or Railway web hosts", completed: false },
              { id: "w4-t2", text: "Configure Nginx as a reverse proxy, setting up SSL certificates via Let's Encrypt", completed: false },
              { id: "w4-t3", text: "Analyze server response metrics, request logs, and error codes", completed: false }
            ]
          }
        ];
      } else if (level === 'Intermediate') {
        weeks = [
          {
            week: 1,
            title: "Infrastructure as Code (IaC)",
            description: "Define cloud systems using declarative code templates.",
            tasks: [
              { id: "w1-t1", text: "Install Terraform and configure AWS, GCP, or Azure backend provider states", completed: false },
              { id: "w1-t2", text: "Write Terraform files to provision a VPC network, subnets, and secure firewalls", completed: false },
              { id: "w1-t3", text: "Use Terraform variables and workspaces to manage dev and production folders", completed: false }
            ]
          },
          {
            week: 2,
            title: "Kubernetes Orchestration Basics",
            description: "Package containers, declare pods, and manage cluster resources.",
            tasks: [
              { id: "w2-t1", text: "Set up a local Kubernetes test cluster using Minikube, k3s, or Docker Desktop", completed: false },
              { id: "w2-t2", text: "Write YAML manifests for Pods, ReplicaSets, Deployments, and ClusterIP Services", completed: false },
              { id: "w2-t3", text: "Configure ConfigMaps and Secrets to pass environment values to Pod containers", completed: false }
            ]
          },
          {
            week: 3,
            title: "Advanced CI/CD Pipelines",
            description: "Build complex build stages, security checks, and automated deliveries.",
            tasks: [
              { id: "w3-t1", text: "Incorporate security scanners (Trivy, SonarQube) directly into build pipelines", completed: false },
              { id: "w3-t2", text: "Implement blue-green or canary release patterns in deployment scripts", completed: false },
              { id: "w3-t3", text: "Configure private container registries (AWS ECR, DockerHub) with secure keys", completed: false }
            ]
          },
          {
            week: 4,
            title: "Monitoring, Alerting & Metrics",
            description: "Collect system metrics and alert engineers on resource thresholds.",
            tasks: [
              { id: "w4-t1", text: "Deploy Prometheus inside your cluster to scraping runtime and system statistics", completed: false },
              { id: "w4-t2", text: "Build Grafana panels displaying system load, CPU peaks, and database logs", completed: false },
              { id: "w4-t3", text: "Configure PagerDuty or Slack alerts notifying on server spikes or error levels", completed: false }
            ]
          }
        ];
      } else {
        // Advanced
        weeks = [
          {
            week: 1,
            title: "Enterprise Kubernetes & Service Mesh",
            description: "Configure large-scale container platforms and secure communications.",
            tasks: [
              { id: "w1-t1", text: "Configure production EKS or GKE clusters, managing node scaling and storage classes", completed: false },
              { id: "w1-t2", text: "Install a Service Mesh (Istio or Linkerd) to manage traffic, mutual TLS, and retries", completed: false },
              { id: "w1-t3", text: "Manage Kubernetes secrets securely using HashiCorp Vault or AWS Secrets Manager", completed: false }
            ]
          },
          {
            week: 2,
            title: "GitOps & ArgoCD Pipelines",
            description: "Adopt pull-based GitOps deployment automations synchronized with repositories.",
            tasks: [
              { id: "w2-t1", text: "Install ArgoCD or Flux inside the Kubernetes cluster to manage declarations", completed: false },
              { id: "w2-t2", text: "Write Kustomize or Helm charts template layouts to package application objects", completed: false },
              { id: "w2-t3", text: "Enable automatic rollbacks when new commits fail live readiness tests", completed: false }
            ]
          },
          {
            week: 3,
            title: "Advanced Infrastructure & Chaos Engineering",
            description: "Test cluster resilience, scale storage, and configure CDNs.",
            tasks: [
              { id: "w3-t1", text: "Configure global CDNs (Cloudflare, CloudFront) with custom routing rules and Web Application Firewalls (WAF)", completed: false },
              { id: "w3-t2", text: "Introduce network outages or pod kills using Chaos Mesh or Gremlin to test resilience", completed: false },
              { id: "w3-t3", text: "Implement high availability database clustering and automated disaster recovery plans", completed: false }
            ]
          },
          {
            week: 4,
            title: "Site Reliability & Incident Response",
            description: "Define error budgets, configure tracing, and audit costs.",
            tasks: [
              { id: "w4-t1", text: "Define clear Service Level Objectives (SLOs) and Error Budgets for key endpoints", completed: false },
              { id: "w4-t2", text: "Deploy OpenTelemetry tracers inside codebase servers to map service bottlenecks", completed: false },
              { id: "w4-t3", text: "Audit cloud resource utilization, terminate idle nodes, and configure autoscalers", completed: false }
            ]
          }
        ];
      }
    } else {
      // GENERAL SOFTWARE ENGINEERING PATHWAY (Default)
      const formattedGoal = goal.replace(/[^a-zA-Z0-9\s]/g, '');
      weeks = [
        {
          week: 1,
          title: `Intro to ${formattedGoal} & Environment Setup`,
          description: `Set up tools, learn basic syntax, and run elementary code commands for ${formattedGoal}.`,
          tasks: [
            { id: "w1-t1", text: `Install development environments (IDE, SDKs) and run a hello script`, completed: false },
            { id: "w1-t2", text: `Learn core data types, conditional loops, functions, and error handling`, completed: false },
            { id: "w1-t3", text: `Create a small local script that solves arithmetic or parses simple text logs`, completed: false }
          ]
        },
        {
          week: 2,
          title: "Data Structures & Database Schema",
          description: "Analyze system memory layouts, design tables, and manage CRUD transactions.",
          tasks: [
            { id: "w2-t1", text: "Understand Arrays, Lists, Dictionaries, and Key-Value memory models", completed: false },
            { id: "w2-t2", text: "Design database schemas with keys and indexes representing system objects", completed: false },
            { id: "w2-t3", text: "Write clean code queries to query, insert, and update local database rows", completed: false }
          ]
        },
        {
          week: 3,
          title: "API Connections & Services",
          description: "Build server endpoints, authenticate callers, and validate request payloads.",
          tasks: [
            { id: "w3-t1", text: "Create API routing rules handling GET and POST payloads with JSON validation", completed: false },
            { id: "w3-t2", text: "Secure system endpoints using token headers and verify authentication rules", completed: false },
            { id: "w3-t3", text: "Fetch external data sources, process items, and cache queries", completed: false }
          ]
        },
        {
          week: 4,
          title: "Testing, Build Systems & Deploy",
          description: "Write automated tests, build code targets, and host live servers.",
          tasks: [
            { id: "w4-t1", text: "Write unit test assertions checking key business algorithms", completed: false },
            { id: "w4-t2", text: "Create continuous delivery scripts running linters and compilation builds", completed: false },
            { id: "w4-t3", text: "Host the finished application on cloud providers with analytics tracking", completed: false }
          ]
        }
      ];

      // Tweak descriptors slightly based on levels for default
      if (level === 'Intermediate') {
        weeks.forEach(w => {
          w.title = w.title.replace("Intro to", "Intermediate").replace("Setup", "Refactoring");
          w.tasks[0].text = "Set up static typing interfaces and compile config parameters securely";
          w.tasks[1].text = "Master data access optimizations, transaction rollbacks, and pool sizes";
        });
      } else if (level === 'Advanced') {
        weeks.forEach(w => {
          w.title = w.title.replace("Intro to", "Enterprise").replace("Setup", "Optimization");
          w.tasks[0].text = "Design distributed system segments, microservice routes, or micro-frontends";
          w.tasks[1].text = "Implement distributed locking protocols and write stress tests for databases";
          w.tasks[2].text = "Deploy containerized nodes on cloud scaling clusters with metrics logs";
        });
      }
    }

    return NextResponse.json({
      goal,
      skillLevel: level,
      weeks
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('Error generating roadmap:', error);
    return NextResponse.json({ error: 'Failed to process request: ' + errorMessage }, { status: 500 });
  }
}
