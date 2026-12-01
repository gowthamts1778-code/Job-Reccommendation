// Edit this file to add roles or skills. No other file needs to change.

// skill name -> words that signal it (matched against language, topics, repo name, description)
const SKILLS = {
  "JavaScript": ["javascript"],
  "TypeScript": ["typescript"],
  "HTML/CSS": ["html", "css", "scss", "tailwind", "tailwindcss", "bootstrap"],
  "React": ["react", "reactjs", "nextjs", "next.js"],
  "Vue/Angular": ["vue", "vuejs", "angular"],
  "Node.js": ["nodejs", "node.js", "express", "expressjs", "nestjs"],
  "Python": ["python", "jupyter notebook"],
  "Django/Flask": ["django", "flask", "fastapi"],
  "Java": ["java"],
  "Spring": ["spring", "spring-boot", "springboot"],
  "C#/.NET": ["c#", "dotnet", ".net", "aspnet"],
  "C/C++": ["c", "c++", "cpp"],
  "Go": ["go", "golang"],
  "Rust": ["rust"],
  "PHP": ["php", "laravel"],
  "Kotlin/Android": ["kotlin", "android"],
  "Swift/iOS": ["swift", "ios", "swiftui"],
  "Flutter/Dart": ["dart", "flutter"],
  "SQL/Databases": ["sql", "plsql", "tsql", "mysql", "postgresql", "postgres", "mongodb", "sqlite", "database"],
  "Machine Learning": ["machine-learning", "machine learning", "deep-learning", "deep learning", "tensorflow", "pytorch", "keras", "scikit-learn", "sklearn", "nlp", "computer-vision", "llm"],
  "Data Analysis": ["jupyter notebook", "pandas", "numpy", "data-analysis", "data analysis", "data-science", "data science", "visualization", "powerbi", "tableau", "r"],
  "Docker/Kubernetes": ["docker", "dockerfile", "kubernetes", "k8s", "helm"],
  "Cloud": ["aws", "azure", "gcp", "cloud", "serverless", "terraform", "hcl"],
  "CI/CD & Scripting": ["shell", "ci-cd", "github-actions", "jenkins", "ansible", "devops", "powershell"],
  "Testing": ["testing", "selenium", "cypress", "playwright", "jest", "pytest", "junit"],
  "Embedded/IoT": ["arduino", "embedded", "iot", "raspberry-pi", "esp32", "firmware"],
  "Cybersecurity": ["security", "cybersecurity", "pentest", "cryptography", "infosec"]
};

// For each role: skill -> importance (3 = core, 2 = important, 1 = nice to have)
const ROLES = [
  { title: "Frontend Developer", skills: { "JavaScript": 3, "HTML/CSS": 3, "React": 2, "TypeScript": 2, "Vue/Angular": 1, "Testing": 1 } },
  { title: "Backend Developer (Node.js)", skills: { "Node.js": 3, "JavaScript": 2, "TypeScript": 2, "SQL/Databases": 2, "Docker/Kubernetes": 1 } },
  { title: "Full Stack Developer", skills: { "JavaScript": 3, "React": 2, "Node.js": 2, "HTML/CSS": 2, "SQL/Databases": 2, "TypeScript": 1 } },
  { title: "Python Developer", skills: { "Python": 3, "Django/Flask": 2, "SQL/Databases": 2, "Docker/Kubernetes": 1, "Testing": 1 } },
  { title: "Java Developer", skills: { "Java": 3, "Spring": 2, "SQL/Databases": 2, "Docker/Kubernetes": 1, "Testing": 1 } },
  { title: ".NET Developer", skills: { "C#/.NET": 3, "SQL/Databases": 2, "Cloud": 1, "HTML/CSS": 1 } },
  { title: "PHP Developer", skills: { "PHP": 3, "SQL/Databases": 2, "HTML/CSS": 2, "JavaScript": 1 } },
  { title: "Android Developer", skills: { "Kotlin/Android": 3, "Java": 2, "SQL/Databases": 1, "Testing": 1 } },
  { title: "iOS Developer", skills: { "Swift/iOS": 3, "Testing": 1 } },
  { title: "Flutter Developer", skills: { "Flutter/Dart": 3, "SQL/Databases": 1, "Cloud": 1 } },
  { title: "Machine Learning Engineer", skills: { "Machine Learning": 3, "Python": 3, "Data Analysis": 2, "Docker/Kubernetes": 1, "Cloud": 1 } },
  { title: "Data Analyst", skills: { "Data Analysis": 3, "SQL/Databases": 3, "Python": 2 } },
  { title: "DevOps Engineer", skills: { "Docker/Kubernetes": 3, "CI/CD & Scripting": 3, "Cloud": 3, "Python": 1, "Go": 1 } },
  { title: "Go Developer", skills: { "Go": 3, "SQL/Databases": 1, "Docker/Kubernetes": 2 } },
  { title: "Systems Programmer", skills: { "C/C++": 3, "Rust": 2, "CI/CD & Scripting": 1 } },
  { title: "Embedded Systems Engineer", skills: { "Embedded/IoT": 3, "C/C++": 3, "Python": 1 } },
  { title: "QA Automation Engineer", skills: { "Testing": 3, "JavaScript": 1, "Python": 1, "Java": 1, "CI/CD & Scripting": 2 } },
  { title: "Cybersecurity Analyst", skills: { "Cybersecurity": 3, "CI/CD & Scripting": 2, "Python": 2, "C/C++": 1 } }
];
