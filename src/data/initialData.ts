import type {
  Task,
  TimeBlock,
  Project,
  DSAProblem,
  DSAPattern,
  Roadmap,
  Skill,
  Resource,
  Note,
  Semester,
  CollegeAssignment,
  CollegeExam,
  CareerGoal,
  InternshipApplication,
  Achievement,
  Activity,
  EngineeringInsight,
  WeeklyReview,
  AppNotification
} from '../types';

export const initialTasks: Task[] = [
  {
    id: 't-1',
    title: 'Solve 3 Binary Tree problems (Lowest Common Ancestor & Diameter)',
    category: 'DSA',
    priority: 'HIGH',
    estimatedMinutes: 45,
    completed: false,
    deadline: 'Today, 6:00 PM',
    relatedEntityType: 'dsa',
    createdAt: '2026-08-30'
  },
  {
    id: 't-2',
    title: 'Implement JWT & Redis authentication middleware',
    category: 'Project',
    priority: 'HIGH',
    estimatedMinutes: 90,
    completed: false,
    deadline: 'Today, 8:00 PM',
    relatedEntityType: 'project',
    relatedEntityId: 'p-1',
    createdAt: '2026-08-30'
  },
  {
    id: 't-3',
    title: 'Revise Operating Systems Memory Management & Paging',
    category: 'College',
    priority: 'MEDIUM',
    estimatedMinutes: 60,
    completed: true,
    deadline: 'Today, 10:00 PM',
    relatedEntityType: 'college',
    createdAt: '2026-08-30'
  },
  {
    id: 't-4',
    title: 'Read Chapter 4 of Designing Data-Intensive Applications (Encoding)',
    category: 'Systems',
    priority: 'MEDIUM',
    estimatedMinutes: 45,
    completed: false,
    createdAt: '2026-08-30'
  },
  {
    id: 't-5',
    title: 'Submit DBMS Indexing Assignment on B+ Trees',
    category: 'College',
    priority: 'HIGH',
    estimatedMinutes: 30,
    completed: false,
    deadline: 'Tomorrow, 11:59 PM',
    createdAt: '2026-08-30'
  }
];

export const initialTimeBlocks: TimeBlock[] = [
  {
    id: 'tb-1',
    startTime: '08:00',
    endTime: '09:15',
    title: 'DSA Deep Work — Binary Trees & Graphs',
    category: 'DSA',
    completed: true,
    taskId: 't-1',
    notes: 'Solved Diameter of Binary Tree and LCA.'
  },
  {
    id: 'tb-2',
    startTime: '09:30',
    endTime: '11:30',
    title: 'College Lectures — Operating Systems & DBMS',
    category: 'College',
    completed: true,
    notes: 'Prof covered B+ tree split algorithm.'
  },
  {
    id: 'tb-3',
    startTime: '11:45',
    endTime: '13:00',
    title: 'Backend Project — Auth Middleware implementation',
    category: 'Project',
    completed: false,
    taskId: 't-2'
  },
  {
    id: 'tb-4',
    startTime: '14:00',
    endTime: '15:30',
    title: 'C++ Modern Features & Smart Pointers Revision',
    category: 'C++',
    completed: false
  },
  {
    id: 'tb-5',
    startTime: '16:00',
    endTime: '17:00',
    title: 'DBMS Assignment Preparation',
    category: 'College',
    completed: false,
    taskId: 't-5'
  },
  {
    id: 'tb-6',
    startTime: '19:00',
    endTime: '20:30',
    title: 'System Design Reading — DDIA Chapter 4',
    category: 'Systems',
    completed: false,
    taskId: 't-4'
  }
];

export const initialProjects: Project[] = [
  {
    id: 'p-1',
    name: 'Distributed Expense Tracker',
    description: 'High-throughput microservices-based expense aggregation engine with Redis caching, PostgreSQL indexing, and real-time WebSocket dashboard.',
    techStack: ['Node.js', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'React'],
    goal: 'Build a production-grade system handling 1,000 req/sec with clean architecture',
    status: 'Active',
    health: 'HEALTHY',
    startDate: '2026-08-01',
    deadline: '2026-09-15',
    progressPercent: 72,
    githubUrl: 'https://github.com/engineering-student/distributed-expense-tracker',
    demoUrl: 'https://expense-tracker-demo.vercel.app',
    architectureNotes: 'Layered architecture: Controller -> Service -> Repository -> Redis Cache. Database uses composite indexes on (user_id, created_at).',
    milestones: [
      { id: 'pm-1', title: 'JWT Authentication & RBAC', completed: true },
      { id: 'pm-2', title: 'PostgreSQL Schema & B+ Tree Indexing', completed: true },
      { id: 'pm-3', title: 'Expense CRUD & Redis Cache Layer', completed: true },
      { id: 'pm-4', title: 'Real-time WebSocket Aggregation', completed: false, dueDate: '2026-09-05' },
      { id: 'pm-5', title: 'Docker Compose Containerization & Load Testing', completed: false, dueDate: '2026-09-12' }
    ],
    activityHistory: [
      { date: 'Today, 10:15 AM', message: 'Added Redis TTL cache invalidation logic for updated expenses.' },
      { date: 'Yesterday, 4:30 PM', message: 'Optimized SQL query performance by adding composite index.' },
      { date: '3 days ago', message: 'Completed User Authentication JWT refresh tokens.' }
    ]
  },
  {
    id: 'p-2',
    name: 'AI CS Study Assistant',
    description: 'LLM-powered agent for automated CS concept generation, personalized DSA hint engine, and semester study plan generator.',
    techStack: ['Python', 'FastAPI', 'PyTorch', 'LangChain', 'Next.js', 'TailwindCSS'],
    goal: 'Create an intelligent tutor for college exams and interview prep',
    status: 'Active',
    health: 'AT_RISK',
    startDate: '2026-08-10',
    deadline: '2026-09-30',
    progressPercent: 38,
    githubUrl: 'https://github.com/engineering-student/ai-study-assistant',
    architectureNotes: 'Uses RAG pipeline over university syllabus PDFs and LeetCode problem solution notes.',
    milestones: [
      { id: 'pm-21', title: 'RAG Pipeline with VectorDB (Chroma)', completed: true },
      { id: 'pm-22', title: 'FastAPI Backend Endpoint Setup', completed: true },
      { id: 'pm-23', title: 'Syllabus PDF Chunking & Embedding Engine', completed: false, dueDate: '2026-09-02' },
      { id: 'pm-24', title: 'Interactive Hints UI Dashboard', completed: false, dueDate: '2026-09-20' }
    ],
    activityHistory: [
      { date: '2 days ago', message: 'Configured ChromaDB vector storage with OpenAI embeddings.' },
      { date: '5 days ago', message: 'Built FastAPI boilerplate endpoints.' }
    ]
  },
  {
    id: 'p-3',
    name: 'High-Performance Key-Value Store',
    description: 'LSM-Tree based embedded key-value store built in C++20 with append-only write-ahead log (WAL) and SSTables.',
    techStack: ['C++20', 'CMake', 'GTest', 'Linux'],
    goal: 'Understand storage engine internals and memory layout optimization',
    status: 'Planning',
    health: 'HEALTHY',
    startDate: '2026-09-01',
    deadline: '2026-10-31',
    progressPercent: 15,
    githubUrl: 'https://github.com/engineering-student/cpp-kv-store',
    architectureNotes: 'MemTable implemented with SkipList. SSTable files formatted with sparse index blocks.',
    milestones: [
      { id: 'pm-31', title: 'SkipList MemTable Implementation', completed: true },
      { id: 'pm-32', title: 'WAL Write-Ahead Logging & Recovery', completed: false, dueDate: '2026-09-15' },
      { id: 'pm-33', title: 'SSTable Disk Writer & Compaction Engine', completed: false, dueDate: '2026-10-10' }
    ],
    activityHistory: [
      { date: '4 days ago', message: 'Wrote unit tests for SkipList concurrent insertion.' }
    ]
  }
];

export const initialDSAProblems: DSAProblem[] = [
  {
    id: 'dsa-1',
    name: 'Two Sum',
    platform: 'LeetCode',
    url: 'https://leetcode.com/problems/two-sum/',
    difficulty: 'Easy',
    topic: 'Arrays',
    subtopic: 'Hash Map',
    pattern: 'Hashing / Two Pointers',
    company: ['Google', 'Amazon', 'Meta'],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    status: 'Mastered',
    confidence: 5,
    notes: 'Use a hash map storing value -> index. Single pass is optimal.',
    solutionCode: `function twoSum(nums: number[], target: number): number[] {\n  const map = new Map<number, number>();\n  for (let i = 0; i < nums.length; i++) {\n    const comp = target - nums[i];\n    if (map.has(comp)) return [map.get(comp)!, i];\n    map.set(nums[i], i);\n  }\n  return [];\n}`,
    dateSolved: '2026-07-15',
    reviewCount: 4,
    tags: ['Hash Map', 'Array']
  },
  {
    id: 'dsa-2',
    name: 'Binary Search',
    platform: 'LeetCode',
    url: 'https://leetcode.com/problems/binary-search/',
    difficulty: 'Easy',
    topic: 'Binary Search',
    pattern: 'Binary Search',
    company: ['Apple', 'Microsoft'],
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(1)',
    status: 'Mastered',
    confidence: 5,
    notes: 'Watch out for integer overflow: mid = low + Math.floor((high - low) / 2).',
    dateSolved: '2026-07-18',
    reviewCount: 3,
    tags: ['Binary Search', 'Array']
  },
  {
    id: 'dsa-3',
    name: 'LRU Cache',
    platform: 'LeetCode',
    url: 'https://leetcode.com/problems/lru-cache/',
    difficulty: 'Hard',
    topic: 'Linked Lists',
    subtopic: 'Doubly Linked List & Hash Map',
    pattern: 'Hashing / Fast & Slow Pointer',
    company: ['Google', 'Amazon', 'Uber'],
    timeComplexity: 'O(1) get and put',
    spaceComplexity: 'O(Capacity)',
    status: 'Need Review',
    confidence: 3,
    notes: 'Combine Hash Map for O(1) key lookup with Doubly Linked List for O(1) node relocation.',
    dateSolved: '2026-08-20',
    nextReviewDate: '2026-08-31',
    reviewCount: 2,
    mistakes: 'Forgot to update head/tail pointers cleanly when removing node from middle.',
    tags: ['Design', 'Hash Map', 'Doubly Linked List']
  },
  {
    id: 'dsa-4',
    name: 'Number of Islands',
    platform: 'LeetCode',
    url: 'https://leetcode.com/problems/number-of-islands/',
    difficulty: 'Medium',
    topic: 'Graphs',
    subtopic: 'Grid BFS/DFS',
    pattern: 'BFS / DFS',
    company: ['Amazon', 'Bloomberg', 'Meta'],
    timeComplexity: 'O(M * N)',
    spaceComplexity: 'O(M * N)',
    status: 'Solved',
    confidence: 4,
    notes: 'Can mutate grid in-place to mark visited land cells as "0".',
    dateSolved: '2026-08-24',
    nextReviewDate: '2026-09-07',
    reviewCount: 1,
    tags: ['Graph', 'BFS', 'DFS']
  },
  {
    id: 'dsa-5',
    name: 'Longest Substring Without Repeating Characters',
    platform: 'LeetCode',
    url: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
    difficulty: 'Medium',
    topic: 'Strings',
    pattern: 'Sliding Window',
    company: ['Google', 'Amazon', 'Microsoft'],
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(Min(N, M))',
    status: 'Solved',
    confidence: 4,
    notes: 'Maintain left pointer and map of last seen index of characters.',
    dateSolved: '2026-08-12',
    nextReviewDate: '2026-09-02',
    reviewCount: 2,
    tags: ['Sliding Window', 'Hash Map']
  },
  {
    id: 'dsa-6',
    name: 'Longest Increasing Subsequence',
    platform: 'LeetCode',
    url: 'https://leetcode.com/problems/longest-increasing-subsequence/',
    difficulty: 'Medium',
    topic: 'Dynamic Programming',
    pattern: 'Dynamic Programming',
    company: ['Google', 'Apple'],
    timeComplexity: 'O(N log N) with Binary Search or O(N^2) DP',
    spaceComplexity: 'O(N)',
    status: 'Need Review',
    confidence: 2,
    notes: 'Need to practice patience sorting (tails array + binary search) trick.',
    dateSolved: '2026-08-28',
    nextReviewDate: '2026-08-30',
    reviewCount: 1,
    mistakes: 'Struggled to transition from O(N^2) DP to O(N log N) binary search approach.',
    tags: ['DP', 'Binary Search']
  },
  {
    id: 'dsa-7',
    name: 'Course Schedule',
    platform: 'LeetCode',
    url: 'https://leetcode.com/problems/course-schedule/',
    difficulty: 'Medium',
    topic: 'Graphs',
    pattern: 'Topological Sort',
    company: ['Google', 'Amazon', 'Uber'],
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V + E)',
    status: 'Solved',
    confidence: 4,
    notes: 'Use Kahn Algorithm (indegree queue) or DFS cycle detection.',
    dateSolved: '2026-08-22',
    nextReviewDate: '2026-09-12',
    reviewCount: 1,
    tags: ['Graph', 'Topological Sort']
  }
];

export const initialDSAPatterns: DSAPattern[] = [
  { id: 'pat-1', name: 'Sliding Window', description: 'Tracking sub-segment ranges over arrays/strings', solvedCount: 18, totalCount: 25, masteryPercent: 72 },
  { id: 'pat-2', name: 'Two Pointers', description: 'Opposite or fast/slow pointers for linear scans', solvedCount: 22, totalCount: 26, masteryPercent: 85 },
  { id: 'pat-3', name: 'Binary Search', description: 'Searching ordered spaces & monotonic functions', solvedCount: 25, totalCount: 30, masteryPercent: 83 },
  { id: 'pat-4', name: 'Monotonic Stack', description: 'Finding next greater/smaller element in O(N)', solvedCount: 8, totalCount: 15, masteryPercent: 53 },
  { id: 'pat-5', name: 'BFS / DFS', description: 'Graph & Tree traversals, shortest path, grid search', solvedCount: 32, totalCount: 45, masteryPercent: 71 },
  { id: 'pat-6', name: 'Topological Sort', description: 'Dependency order resolution on DAGs', solvedCount: 9, totalCount: 12, masteryPercent: 75 },
  { id: 'pat-7', name: 'Union Find (Disjoint Set)', description: 'Connected component tracking & cycle detection', solvedCount: 7, totalCount: 14, masteryPercent: 50 },
  { id: 'pat-8', name: 'Dynamic Programming', description: 'Subproblem optimal substructure & memoization', solvedCount: 14, totalCount: 40, masteryPercent: 35 },
  { id: 'pat-9', name: 'Prefix Sum', description: 'Range sum queries in O(1)', solvedCount: 12, totalCount: 15, masteryPercent: 80 },
  { id: 'pat-10', name: 'Greedy Algorithms', description: 'Locally optimal choice at each step', solvedCount: 11, totalCount: 22, masteryPercent: 50 }
];

export const initialRoadmaps: Roadmap[] = [
  {
    id: 'rm-1',
    title: 'Become Strong in Backend Engineering',
    description: 'Complete end-to-end path from HTTP fundamentals to distributed systems, caching, databases, and microservice architecture.',
    category: 'Backend & Systems',
    targetGoal: 'Become Internship Ready for Top Product Companies',
    overallProgress: 65,
    stages: [
      { id: 'st-1', stageNumber: 1, title: 'HTTP & Networking Fundamentals', description: 'TCP/IP, HTTP/1.1 vs HTTP/2, REST, Status Codes, Headers', topics: ['Sockets', 'TLS/SSL', 'REST APIs', 'Headers'], estimatedHours: 20, completed: true, progressPercent: 100 },
      { id: 'st-2', stageNumber: 2, title: 'Node.js & TypeScript Mastery', description: 'Event Loop, Non-blocking I/O, Streams, Modules, Async/Await', topics: ['Event Loop', 'Buffer & Streams', 'Express/Fastify'], estimatedHours: 35, completed: true, progressPercent: 100 },
      { id: 'st-3', stageNumber: 3, title: 'Relational & NoSQL Databases', description: 'PostgreSQL, B+ Tree Indexes, Transactions (ACID), Isolation Levels, Redis', topics: ['SQL Optimization', 'Indexing', 'Redis Caching'], estimatedHours: 40, completed: true, progressPercent: 85 },
      { id: 'st-4', stageNumber: 4, title: 'Caching & Message Queues', description: 'Redis data structures, Cache invalidation strategies, Kafka/RabbitMQ basics', topics: ['Write-through / Cache-aside', 'Pub/Sub', 'Message Queues'], estimatedHours: 30, completed: false, progressPercent: 40 },
      { id: 'st-5', stageNumber: 5, title: 'System Design & Distributed Systems', description: 'Load Balancers, Sharding, CAP Theorem, Rate Limiters, Consistent Hashing', topics: ['CAP Theorem', 'Consistent Hashing', 'Rate Limiting'], estimatedHours: 50, completed: false, progressPercent: 20 }
    ]
  },
  {
    id: 'rm-2',
    title: 'Systems & C++ Depth',
    description: 'Deep dive into memory management, modern C++20 features, OS primitives, compilers, and hardware architecture.',
    category: 'Systems Programming',
    targetGoal: 'Build High-Performance Infrastructure & KV Store',
    overallProgress: 48,
    stages: [
      { id: 'st-21', stageNumber: 1, title: 'Modern C++ Core (C++17/20)', description: 'Pointers, References, Move Semantics, Smart Pointers, RAII, Templates', topics: ['Move Semantics', 'std::unique_ptr', 'Templates'], estimatedHours: 30, completed: true, progressPercent: 100 },
      { id: 'st-22', stageNumber: 2, title: 'Operating Systems & Concurrency', description: 'Processes, Threads, Mutexes, Condition Variables, Atomic operations, Deadlocks', topics: ['Pthreads', 'std::atomic', 'Lock-Free Data Structures'], estimatedHours: 45, completed: false, progressPercent: 60 },
      { id: 'st-23', stageNumber: 3, title: 'Storage Engine Internals', description: 'LSM-Trees, WAL, SSTables, Page Cache, Memory-mapped files (mmap)', topics: ['LSM-Tree', 'SSTable', 'Write-Ahead Log'], estimatedHours: 40, completed: false, progressPercent: 15 }
    ]
  }
];

export const initialSkills: Skill[] = [
  {
    id: 'sk-1',
    name: 'C++',
    category: 'Programming',
    currentLevel: 75,
    targetLevel: 90,
    levelLabel: 'Advanced',
    relatedResourceIds: ['r-2'],
    relatedProjectIds: ['p-3'],
    relatedDsaTopics: ['Arrays', 'Pointers', 'STL'],
    relatedSubjectIds: ['cs-1', 'cs-5'],
    lastPracticed: 'Yesterday',
    nextRecommendedAction: 'Implement a lock-free queue using std::atomic'
  },
  {
    id: 'sk-2',
    name: 'Data Structures & Algorithms',
    category: 'Algorithms',
    currentLevel: 78,
    targetLevel: 95,
    levelLabel: 'Advanced',
    relatedResourceIds: ['r-1'],
    relatedProjectIds: [],
    relatedDsaTopics: ['Trees', 'Graphs', 'DP', 'Binary Search'],
    relatedSubjectIds: ['cs-5'],
    lastPracticed: 'Today',
    nextRecommendedAction: 'Solve 3 Binary Tree LCA problems and review DP'
  },
  {
    id: 'sk-3',
    name: 'Backend Engineering',
    category: 'Systems',
    currentLevel: 70,
    targetLevel: 88,
    levelLabel: 'Intermediate',
    relatedResourceIds: ['r-3'],
    relatedProjectIds: ['p-1'],
    relatedDsaTopics: ['Hash Map'],
    relatedSubjectIds: ['cs-2', 'cs-3'],
    lastPracticed: 'Today',
    nextRecommendedAction: 'Complete Redis cache invalidation logic in Expense Tracker'
  },
  {
    id: 'sk-4',
    name: 'Database Management Systems (DBMS)',
    category: 'Systems',
    currentLevel: 82,
    targetLevel: 90,
    levelLabel: 'Advanced',
    relatedResourceIds: ['r-3'],
    relatedProjectIds: ['p-1'],
    relatedDsaTopics: ['B+ Trees', 'Hashing'],
    relatedSubjectIds: ['cs-2'],
    lastPracticed: 'Yesterday',
    nextRecommendedAction: 'Revise B+ tree node splitting algorithm for college assignment'
  },
  {
    id: 'sk-5',
    name: 'Operating Systems',
    category: 'Systems',
    currentLevel: 64,
    targetLevel: 85,
    levelLabel: 'Intermediate',
    relatedResourceIds: ['r-4'],
    relatedProjectIds: ['p-3'],
    relatedDsaTopics: [],
    relatedSubjectIds: ['cs-1'],
    lastPracticed: '2 days ago',
    nextRecommendedAction: 'Study Paging, Page Replacement algorithms (LRU, Clock)'
  },
  {
    id: 'sk-6',
    name: 'System Design',
    category: 'Systems',
    currentLevel: 45,
    targetLevel: 85,
    levelLabel: 'Intermediate',
    relatedResourceIds: ['r-3'],
    relatedProjectIds: ['p-1'],
    relatedDsaTopics: [],
    relatedSubjectIds: ['cs-3'],
    lastPracticed: '3 days ago',
    nextRecommendedAction: 'Read DDIA Chapter 4 on data encoding formats'
  }
];

export const initialResources: Resource[] = [
  {
    id: 'r-1',
    title: 'NeetCode 150 & Striver A2Z DSA Sheet',
    url: 'https://neetcode.io/',
    type: 'Website',
    topic: 'DSA',
    skillName: 'Data Structures & Algorithms',
    difficulty: 'Intermediate',
    status: 'Currently Learning',
    rating: 5,
    progressPercent: 68,
    notes: 'Great structured pattern breakdown for interview preparation.'
  },
  {
    id: 'r-2',
    title: 'Effective Modern C++ by Scott Meyers',
    url: 'https://www.oreilly.com/library/view/effective-modern-c/9781491902882/',
    type: 'Book',
    topic: 'C++11/14/17',
    skillName: 'C++',
    difficulty: 'Advanced',
    status: 'Currently Learning',
    rating: 5,
    progressPercent: 55,
    notes: 'Essential read for understanding rvalue references and std::move.'
  },
  {
    id: 'r-3',
    title: 'Designing Data-Intensive Applications (DDIA)',
    url: 'https://dataintensive.net/',
    type: 'Book',
    topic: 'Distributed Systems & Databases',
    skillName: 'System Design',
    difficulty: 'Advanced',
    status: 'Currently Learning',
    rating: 5,
    progressPercent: 42,
    notes: 'Bible of backend infrastructure engineering.'
  },
  {
    id: 'r-4',
    title: 'Operating System Concepts (Silberschatz)',
    url: 'https://www.os-book.com/',
    type: 'Book',
    topic: 'Operating Systems',
    skillName: 'Operating Systems',
    difficulty: 'Intermediate',
    status: 'Currently Learning',
    rating: 4,
    progressPercent: 60,
    notes: 'Covers process scheduling, page tables, and file system architecture.'
  }
];

export const initialNotes: Note[] = [
  {
    id: 'n-1',
    title: 'Binary Search Variations & Boundary Check Cheat Sheet',
    content: `# Binary Search Master Templates

When dealing with Binary Search, boundary conditions determine whether your loop terminates safely without infinite loops.

## Standard Search (Exact Match)
\`\`\`cpp
int low = 0, high = n - 1;
while (low <= high) {
    int mid = low + (high - low) / 2;
    if (arr[mid] == target) return mid;
    else if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
}
return -1;
\`\`\`

## Lower Bound (First element >= target)
\`\`\`cpp
int low = 0, high = n;
while (low < high) {
    int mid = low + (high - low) / 2;
    if (arr[mid] >= target) high = mid;
    else low = mid + 1;
}
return low;
\`\`\`
`,
    tags: ['DSA', 'Binary Search', 'C++'],
    relatedSkill: 'Data Structures & Algorithms',
    relatedDsaTopic: 'Binary Search',
    updatedAt: '2026-08-25'
  },
  {
    id: 'n-2',
    title: 'Redis Caching Strategies & Cache-Aside Pattern',
    content: `# Cache-Aside Pattern Implementation

In backend engineering, Cache-Aside (Lazy Loading) ensures read heavy applications don't bottleneck the primary SQL database.

1. **Read Request**: Check Redis cache first.
2. **Cache Hit**: Return data immediately.
3. **Cache Miss**: Fetch from PostgreSQL, write to Redis with TTL (Time-To-Live), return data.

\`\`\`typescript
async function getExpense(id: string) {
  const cacheKey = \`expense:\${id}\`;
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  const expense = await db.expense.findUnique({ where: { id } });
  if (expense) {
    await redis.setex(cacheKey, 3600, JSON.stringify(expense));
  }
  return expense;
}
\`\`\`
`,
    tags: ['Backend', 'Redis', 'System Design'],
    relatedSkill: 'Backend Engineering',
    relatedProject: 'Distributed Expense Tracker',
    updatedAt: '2026-08-29'
  }
];

export const initialSemesters: Semester[] = [
  {
    id: 'sem-1',
    yearNumber: 1,
    semesterNumber: 1,
    title: 'Semester 1 (Fall 2024)',
    gpa: 8.8,
    credits: 20,
    isCurrent: false,
    subjects: [
      { id: 's1-1', code: 'CS101', name: 'Introduction to Programming (C++)', professor: 'Dr. A. Sharma', credits: 4, attendancePercent: 92, targetAttendancePercent: 75, currentGrade: 'A', targetGrade: 'A', completionPercent: 100, linkedSkills: ['C++', 'Programming'], topics: ['Basics', 'Control Flow', 'Functions', 'Pointers'] },
      { id: 's1-2', code: 'MA101', name: 'Calculus & Linear Algebra', professor: 'Dr. R. Gupta', credits: 4, attendancePercent: 88, targetAttendancePercent: 75, currentGrade: 'A-', targetGrade: 'A', completionPercent: 100, linkedSkills: ['Mathematics'], topics: ['Matrices', 'Eigenvalues', 'Differential Equations'] }
    ]
  },
  {
    id: 'sem-2',
    yearNumber: 1,
    semesterNumber: 2,
    title: 'Semester 2 (Spring 2025)',
    gpa: 8.9,
    credits: 22,
    isCurrent: false,
    subjects: [
      { id: 's2-1', code: 'CS102', name: 'Data Structures & OOP in C++', professor: 'Dr. K. Patel', credits: 4, attendancePercent: 94, targetAttendancePercent: 75, currentGrade: 'A', targetGrade: 'A', completionPercent: 100, linkedSkills: ['C++', 'DSA'], topics: ['Classes', 'Templates', 'LinkedLists', 'Trees'] }
    ]
  },
  {
    id: 'sem-3',
    yearNumber: 2,
    semesterNumber: 3,
    title: 'Semester 3 (Fall 2025)',
    gpa: 8.6,
    credits: 21,
    isCurrent: false,
    subjects: [
      { id: 's3-1', code: 'CS201', name: 'Discrete Mathematics', professor: 'Dr. S. Roy', credits: 4, attendancePercent: 86, targetAttendancePercent: 75, currentGrade: 'B+', targetGrade: 'A-', completionPercent: 100, linkedSkills: ['Algorithms'], topics: ['Graph Theory', 'Logic', 'Combinatorics'] }
    ]
  },
  {
    id: 'sem-4',
    yearNumber: 2,
    semesterNumber: 4,
    title: 'Semester 4 (Spring 2026 — Current)',
    gpa: 8.7,
    credits: 23,
    isCurrent: true,
    subjects: [
      {
        id: 'cs-1',
        code: 'CS202',
        name: 'Operating Systems',
        professor: 'Dr. V. Raman',
        credits: 4,
        attendancePercent: 78,
        targetAttendancePercent: 80,
        currentGrade: 'A-',
        targetGrade: 'A',
        completionPercent: 62,
        linkedSkills: ['Operating Systems', 'C++', 'Systems'],
        topics: ['Processes', 'Threads', 'Memory Management', 'Paging', 'File Systems']
      },
      {
        id: 'cs-2',
        code: 'CS203',
        name: 'Database Management Systems',
        professor: 'Dr. M. Verma',
        credits: 4,
        attendancePercent: 89,
        targetAttendancePercent: 80,
        currentGrade: 'A',
        targetGrade: 'A',
        completionPercent: 82,
        linkedSkills: ['DBMS', 'Backend Engineering', 'SQL'],
        topics: ['ER Modeling', 'Relational Algebra', 'SQL Queries', 'B+ Trees', 'ACID Transactions']
      },
      {
        id: 'cs-3',
        code: 'CS204',
        name: 'Computer Networks',
        professor: 'Dr. S. Iyer',
        credits: 4,
        attendancePercent: 82,
        targetAttendancePercent: 80,
        currentGrade: 'B+',
        targetGrade: 'A-',
        completionPercent: 55,
        linkedSkills: ['Computer Networks', 'Backend Engineering', 'Sockets'],
        topics: ['OSI Layer', 'TCP/UDP', 'IP Addressing', 'Routing Algorithms', 'HTTP/DNS']
      },
      {
        id: 'cs-5',
        code: 'CS205',
        name: 'Design & Analysis of Algorithms',
        professor: 'Dr. P. Sen',
        credits: 4,
        attendancePercent: 91,
        targetAttendancePercent: 80,
        currentGrade: 'A',
        targetGrade: 'A',
        completionPercent: 75,
        linkedSkills: ['DSA', 'Algorithms'],
        topics: ['Divide & Conquer', 'Dynamic Programming', 'Greedy', 'Graph Algorithms', 'NP-Completeness']
      }
    ]
  },
  { id: 'sem-5', yearNumber: 3, semesterNumber: 5, title: 'Semester 5 (Fall 2026)', gpa: 0, credits: 22, isCurrent: false, subjects: [] },
  { id: 'sem-6', yearNumber: 3, semesterNumber: 6, title: 'Semester 6 (Spring 2027)', gpa: 0, credits: 22, isCurrent: false, subjects: [] },
  { id: 'sem-7', yearNumber: 4, semesterNumber: 7, title: 'Semester 7 (Fall 2027)', gpa: 0, credits: 20, isCurrent: false, subjects: [] },
  { id: 'sem-8', yearNumber: 4, semesterNumber: 8, title: 'Semester 8 (Spring 2028)', gpa: 0, credits: 16, isCurrent: false, subjects: [] }
];

export const initialAssignments: CollegeAssignment[] = [
  { id: 'as-1', subjectId: 'cs-2', subjectName: 'Database Management Systems', title: 'B+ Tree Index Implementation & Query Optimization', dueDate: 'Tomorrow, 11:59 PM', weightage: 15, status: 'In Progress' },
  { id: 'as-2', subjectId: 'cs-1', subjectName: 'Operating Systems', title: 'Page Replacement Algorithms Simulator (LRU, FIFO, Optimal)', dueDate: 'Sep 08, 2026', weightage: 10, status: 'Pending' },
  { id: 'as-3', subjectId: 'cs-3', subjectName: 'Computer Networks', title: 'Socket Programming Client-Server Chat Application', dueDate: 'Sep 12, 2026', weightage: 12, status: 'Submitted', score: '95/100' }
];

export const initialExams: CollegeExam[] = [
  { id: 'ex-1', subjectId: 'cs-1', subjectName: 'Operating Systems', title: 'Mid-Semester Exam', date: 'Sep 15, 2026', venue: 'Hall 302', syllabusCovered: 'Processes, CPU Scheduling, Threads, Synchronization Mutex' },
  { id: 'ex-2', subjectId: 'cs-2', subjectName: 'Database Management Systems', title: 'Mid-Semester Exam', date: 'Sep 18, 2026', venue: 'Hall 105', syllabusCovered: 'Relational Algebra, SQL, Indexing B+ Trees, Normalization 3NF' }
];

export const initialCareerGoals: CareerGoal[] = [
  {
    id: 'cg-1',
    title: 'Land a Software Engineering Internship for Summer 2027',
    targetDate: '2026-12-01',
    priority: 'HIGH',
    progressPercent: 68,
    health: '🟢 On Track',
    milestones: [
      { title: 'Solve 200+ LeetCode problems (Medium/Hard)', completed: true },
      { title: 'Build 2 serious production projects with live demos', completed: true },
      { title: 'Master C++ and Backend System Design fundamentals', completed: false },
      { title: 'Prepare polished resume & GitHub showcase', completed: true },
      { title: 'Submit 30+ targeted applications with referrals', completed: false }
    ]
  },
  {
    id: 'cg-2',
    title: 'Become Strong in Systems & Low-Level C++',
    targetDate: '2027-05-30',
    priority: 'MEDIUM',
    progressPercent: 45,
    health: '🟢 On Track',
    milestones: [
      { title: 'Complete LSM-Tree Key-Value Store project', completed: false },
      { title: 'Read Effective Modern C++', completed: true },
      { title: 'Build a custom memory pool allocator', completed: false }
    ]
  }
];

export const initialInternships: InternshipApplication[] = [
  {
    id: 'ia-1',
    company: 'Google',
    position: 'Software Engineering Intern — Summer 2027',
    location: 'Mountain View, CA / Remote',
    appliedDate: '2026-08-15',
    deadline: '2026-09-30',
    status: 'OA',
    interviewStage: 'Online Assessment Scheduled for Sep 5',
    referral: true,
    notes: 'Referred by senior CS alum. Focus heavily on Graphs, DP, and Trees.',
    jobUrl: 'https://careers.google.com'
  },
  {
    id: 'ia-2',
    company: 'Stripe',
    position: 'Backend Engineering Intern',
    location: 'San Francisco, CA',
    appliedDate: '2026-08-20',
    deadline: '2026-10-15',
    status: 'Applied',
    interviewStage: 'Application Under Review',
    referral: false,
    jobUrl: 'https://stripe.com/jobs'
  },
  {
    id: 'ia-3',
    company: 'Vercel',
    position: 'Full Stack Infrastructure Intern',
    location: 'Remote',
    appliedDate: '2026-08-10',
    deadline: '2026-09-10',
    status: 'Interview',
    interviewStage: 'Technical Round 1 — System Architecture & Live Coding',
    referral: true,
    notes: 'Discussed Distributed Expense Tracker project architecture with interviewer.',
    jobUrl: 'https://vercel.com/careers'
  },
  {
    id: 'ia-4',
    company: 'Amazon',
    position: 'Software Development Engineer (SDE) Intern',
    location: 'Seattle, WA',
    appliedDate: '2026-08-01',
    deadline: '2026-09-01',
    status: 'Preparing',
    interviewStage: 'Preparing resume & Leadership Principles notes',
    referral: false
  }
];

export const initialAchievements: Achievement[] = [
  { id: 'ach-1', title: '100 DSA Problems Solved', category: 'DSA', date: '2026-08-10', description: 'Crossed 100 solved problems on LeetCode and Codeforces', badgeIcon: 'Code2', unlocked: true },
  { id: 'ach-2', title: 'First Open Source PR Merged', category: 'Open Source', date: '2026-07-28', description: 'Contributed bug fix to popular TypeScript developer utility repository', badgeIcon: 'GitPullRequest', unlocked: true },
  { id: 'ach-3', title: '30-Day Daily Study Streak', category: 'College', date: '2026-08-22', description: 'Logged at least 2 hours of deep work for 30 consecutive days', badgeIcon: 'Flame', unlocked: true },
  { id: 'ach-4', title: 'University Hackathon Top 3', category: 'Projects', date: '2026-05-15', description: 'Built AI resume analyzer team project in 36 hours', badgeIcon: 'Trophy', unlocked: true },
  { id: 'ach-5', title: '500 Deep Work Hours', category: 'Career', date: '2026-09-01', description: 'Accumulate 500 total verified study and project building hours', badgeIcon: 'Award', unlocked: false }
];

export const initialActivities: Activity[] = [
  { id: 'act-1', type: 'DSA', description: 'Solved 2 Binary Tree problems: LCA & Diameter', timestamp: 'Today, 09:15 AM' },
  { id: 'act-2', type: 'Project', description: 'Pushed Redis TTL cache update to Expense Tracker repo', timestamp: 'Today, 10:15 AM' },
  { id: 'act-3', type: 'College', description: 'Attended Operating Systems lecture on Page Tables', timestamp: 'Today, 11:30 AM' },
  { id: 'act-4', type: 'DSA', description: 'Reviewed LRU Cache problem (Confidence 3 -> 4)', timestamp: 'Yesterday, 8:45 PM' }
];

export const initialInsights: EngineeringInsight[] = [
  { id: 'ins-1', type: 'warning', message: 'You haven\'t reviewed 3 DSA problems due today (LRU Cache, LIS). Spaced repetition memory decay is at 40%.', actionText: 'Review Deck', actionKey: 'dsa' },
  { id: 'ins-2', type: 'info', message: 'Operating Systems attendance is currently at 78% (Target: 80%). Don\'t miss the next lecture.', actionText: 'View Subject', actionKey: 'college' },
  { id: 'ins-3', type: 'success', message: 'Your Distributed Expense Tracker project velocity is strong (72% complete, 🟢 Healthy).', actionText: 'View Project', actionKey: 'projects' }
];

export const initialNotifications: AppNotification[] = [
  { id: 'notif-1', title: 'DSA Review Due', message: '3 problems are due for spaced repetition review today.', type: 'review', read: false, timestamp: '10 mins ago' },
  { id: 'notif-2', title: 'Upcoming Exam', message: 'Operating Systems Mid-Sem exam is in 16 days.', type: 'academic', read: false, timestamp: '2 hours ago' },
  { id: 'notif-3', title: 'Assignment Deadline', message: 'DBMS B+ Tree assignment due tomorrow at 11:59 PM.', type: 'deadline', read: true, timestamp: '1 day ago' }
];
