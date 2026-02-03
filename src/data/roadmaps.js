export const roadmaps = {
  aiml: {
    title: 'AI & Machine Learning Engineer',
    description: 'Complete roadmap to become an AI/ML Engineer at FAANG, Big 4, or top tech companies. Focus on practical skills, consistent practice, and real-world projects.',
    duration: '12-18 months',
    commitment: '15-20 hours/week',
    targetCompanies: ['Google (FAANG)', 'Meta (FAANG)', 'Amazon (FAANG)', 'Microsoft (FAANG)', 'Apple (FAANG)', 'Netflix', 'Tesla', 'IBM', 'Accenture', 'Deloitte', 'PwC', 'EY'],
    phases: [
      {
        title: 'Foundation & Consistency Building',
        duration: '3 months',
        weeklyHours: '15-20',
        focus: 'Build strong fundamentals and daily coding habits',
        skills: [
          'Python Programming (OOP, Data Structures)',
          'Mathematics (Linear Algebra, Calculus, Statistics)',
          'Version Control (Git, GitHub)',
          'Problem Solving & Algorithms'
        ],
        dailyPractice: [
          '1 hour Python coding (LeetCode/HackerRank)',
          '30 mins Mathematics practice',
          '1 hour reading technical content',
          'Build 1 small script daily'
        ],
        projects: [
          'Command-line calculator with advanced features',
          'File organizer script',
          'Simple data analysis tool',
          'Basic web scraper'
        ],
        resources: [
          'Automate the Boring Stuff with Python',
          'Python Crash Course',
          '3Blue1Brown Linear Algebra',
          'Khan Academy Statistics',
          'LeetCode (Easy problems)',
          'freeCodeCamp Python'
        ],
        milestones: [
          'Complete 100+ coding problems',
          'Build 20+ small projects',
          'Maintain 60-day coding streak',
          'Score 70%+ in mock interviews'
        ]
      },
      {
        title: 'Data Science & Machine Learning Fundamentals',
        duration: '3 months',
        weeklyHours: '18-22',
        focus: 'Master ML algorithms and data manipulation',
        skills: [
          'NumPy, Pandas, Matplotlib, Seaborn',
          'Supervised Learning (Regression, Classification)',
          'Unsupervised Learning (Clustering, Dimensionality Reduction)',
          'Model Evaluation & Validation',
          'Feature Engineering'
        ],
        dailyPractice: [
          '2 hours hands-on ML coding',
          '1 hour data analysis projects',
          '30 mins research papers',
          'Weekly Kaggle competition'
        ],
        projects: [
          'House price prediction model',
          'Customer churn analysis',
          'Image classification from scratch',
          'Recommendation system',
          'Time series forecasting'
        ],
        resources: [
          'Hands-on Machine Learning (Geron)',
          'Python Data Science Handbook',
          'Andrew Ng Coursera (free)',
          'Kaggle Learn',
          'Scikit-learn documentation',
          'Fast.ai Practical Deep Learning'
        ],
        milestones: [
          'Complete 5 end-to-end ML projects',
          'Achieve 85%+ accuracy on standard datasets',
          'Participate in 10+ Kaggle competitions',
          'Build portfolio website'
        ]
      },
      {
        title: 'Deep Learning & Neural Networks',
        duration: '3 months',
        weeklyHours: '20-25',
        focus: 'Master deep learning architectures and frameworks',
        skills: [
          'Neural Networks (CNN, RNN, LSTM, Transformers)',
          'TensorFlow/PyTorch frameworks',
          'Computer Vision (OpenCV, Image Processing)',
          'Natural Language Processing',
          'GPU Computing (CUDA)'
        ],
        dailyPractice: [
          '3 hours deep learning model building',
          '1 hour research paper reading',
          'Daily model optimization',
          'Weekly paper implementation'
        ],
        projects: [
          'Custom CNN for image recognition',
          'LSTM for time series prediction',
          'BERT-based text classifier',
          'GAN for image generation',
          'Real-time object detection',
          'Chatbot with transformers'
        ],
        resources: [
          'Deep Learning Specialization (Andrew Ng)',
          'PyTorch documentation',
          'TensorFlow tutorials',
          'Papers with Code',
          'Hugging Face course',
          'Stanford CS231n (CNNs)'
        ],
        milestones: [
          'Implement 10+ neural network architectures',
          'Achieve SOTA results on 3+ benchmarks',
          'Publish 2+ projects on GitHub',
          'Complete deep learning certification'
        ]
      },
      {
        title: 'MLOps, Production & Advanced Topics',
        duration: '3-6 months',
        weeklyHours: '20-25',
        focus: 'Deploy models, handle production challenges, and specialize',
        skills: [
          'MLOps (MLflow, DVC, Weights & Biases)',
          'Model Deployment (Flask, FastAPI, Docker)',
          'Cloud Platforms (AWS, GCP, Azure)',
          'Advanced ML (Reinforcement Learning, AutoML)',
          'System Design for ML',
          'Ethics & Responsible AI'
        ],
        dailyPractice: [
          '2 hours production ML work',
          '1 hour cloud platform learning',
          'Daily deployment practice',
          'Interview preparation'
        ],
        projects: [
          'End-to-end ML pipeline with CI/CD',
          'Scalable model serving API',
          'ML system on cloud (AWS/GCP)',
          'Reinforcement learning agent',
          'AutoML platform',
          'ML monitoring dashboard'
        ],
        resources: [
          'MLOps Zoomcamp',
          'AWS ML certifications',
          'Google Cloud ML Engine',
          'Made With ML',
          'Full Stack Deep Learning',
          'Deep RL course (UC Berkeley)'
        ],
        milestones: [
          'Deploy 5+ models to production',
          'Achieve 3+ cloud certifications',
          'Build full-stack ML application',
          'Secure FAANG-level internship/job'
        ]
      }
    ],
    consistencyStrategies: [
      {
        title: 'Daily Coding Ritual',
        description: 'Start with 1 hour of coding every morning, no matter what',
        tips: [
          'Set phone alarms for coding time',
          'Keep coding environment ready',
          'Track streaks on GitHub',
          'Join coding communities'
        ]
      },
      {
        title: 'Weekly Review System',
        description: 'Every Sunday, review what you learned and plan next week',
        tips: [
          'Document learnings in notion/obsidian',
          'Identify weak areas',
          'Plan specific improvement goals',
          'Celebrate small wins'
        ]
      },
      {
        title: 'Project-Based Learning',
        description: 'Learn by building, not just watching',
        tips: [
          'Break projects into 1-2 hour tasks',
          'Build incrementally',
          'Get feedback on GitHub',
          'Maintain project journal'
        ]
      },
      {
        title: 'Accountability Partners',
        description: 'Find study buddies or mentors',
        tips: [
          'Join Discord/Reddit communities',
          'Weekly progress sharing',
          'Mock interviews',
          'Code reviews'
        ]
      }
    ],
    commonProblems: [
      {
        problem: 'Forgetting learned concepts quickly',
        solution: 'Spaced repetition + active recall. Review concepts every 3 days, then weekly, then monthly. Build projects immediately after learning.'
      },
      {
        problem: 'Can\'t apply concepts to projects',
        solution: 'Start with very small projects. Copy working code first, then modify. Break complex projects into tiny steps. Use rubber duck debugging.'
      },
      {
        problem: 'Lack of consistency',
        solution: 'Start with 25-minute Pomodoro sessions. Make coding a habit by doing it at the same time daily. Track progress visually.'
      },
      {
        problem: 'Feeling stuck on problems',
        solution: 'Set 30-minute time limits. If stuck, look at solution but understand every line. Rebuild from memory. Focus on understanding over speed.'
      }
    ],
    interviewPrep: [
      {
        company: 'FAANG',
        focus: ['System Design', 'ML System Design', 'Coding Interviews', 'Behavioral'],
        resources: ['LeetCode', 'System Design Primer', 'Machine Learning Interviews', 'FAANG interview experiences']
      },
      {
        company: 'Big 4 Consulting',
        focus: ['Case Studies', 'Business Understanding', 'Technical Skills', 'Communication'],
        resources: ['Case Interview prep', 'SQL mastery', 'Business case studies', 'Presentation skills']
      },
      {
        company: 'Tech Startups',
        focus: ['Full-stack skills', 'Rapid prototyping', 'Problem-solving', 'Adaptability'],
        resources: ['Full-stack tutorials', 'Agile methodologies', 'Product thinking', 'Startup case studies']
      }
    ],
    projects: [
      'Image Classification System',
      'Sentiment Analysis Tool',
      'Recommendation Engine',
      'Fraud Detection Model',
      'Autonomous Agent'
    ],
    careers: [
      'ML Engineer', 'Data Scientist', 'AI Research Scientist',
      'Computer Vision Engineer', 'NLP Engineer', 'MLOps Engineer'
    ]
  },
  data: {
    title: 'Data Science',
    description: 'Learn data analysis, visualization, and statistical modeling',
    phases: [
      {
        title: 'Data Fundamentals',
        duration: '2 months',
        skills: ['Python/R', 'SQL', 'Statistics', 'Excel'],
        resources: ['Data Science Handbook', 'SQLZoo', 'StatQuest']
      },
      {
        title: 'Data Analysis',
        duration: '2 months',
        skills: ['Pandas', 'NumPy', 'Data Cleaning', 'EDA'],
        resources: ['Python for Data Analysis', 'Kaggle Learn', 'DataCamp']
      },
      {
        title: 'Visualization & Communication',
        duration: '1-2 months',
        skills: ['Matplotlib', 'Seaborn', 'Tableau', 'Storytelling'],
        resources: ['Storytelling with Data', 'Tableau eLearning', 'Python Plotting']
      },
      {
        title: 'Advanced Analytics',
        duration: '2-3 months',
        skills: ['Machine Learning', 'A/B Testing', 'Time Series', 'Big Data'],
        resources: ['Practical Statistics', 'A/B Testing Course', 'Spark Documentation']
      }
    ],
    projects: [
      'Sales Analysis Dashboard',
      'Customer Segmentation',
      'Predictive Modeling',
      'Real-time Analytics System'
    ],
    careers: [
      'Data Analyst', 'Data Scientist', 'Business Intelligence Analyst',
      'Data Engineer', 'Analytics Manager'
    ]
  },
  cyber: {
    title: 'Cybersecurity',
    description: 'Protect systems and networks from digital threats',
    phases: [
      {
        title: 'Security Fundamentals',
        duration: '1-2 months',
        skills: ['Networking Basics', 'OS Concepts', 'Security Principles', 'Cryptography'],
        resources: ['Cybrary Free Courses', 'Professor Messer', 'Cryptography Course']
      },
      {
        title: 'Defensive Security',
        duration: '2-3 months',
        skills: ['Firewalls', 'IDS/IPS', 'SIEM', 'Incident Response'],
        resources: ['SANS Cyber Aces', 'TryHackMe', 'Blue Team Labs']
      },
      {
        title: 'Offensive Security',
        duration: '3-4 months',
        skills: ['Penetration Testing', 'Vulnerability Assessment', 'Web App Security', 'Social Engineering'],
        resources: ['PWK/OSCP', 'HackTheBox', 'OWASP Testing Guide']
      },
      {
        title: 'Advanced Security',
        duration: '2-3 months',
        skills: ['Cloud Security', 'IoT Security', 'Forensics', 'Compliance'],
        resources: ['CISSP Prep', 'Cloud Security Courses', 'Digital Forensics']
      }
    ],
    projects: [
      'Vulnerability Scanner',
      'SIEM Dashboard',
      'Penetration Testing Lab',
      'Security Monitoring System'
    ],
    careers: [
      'Security Analyst', 'Penetration Tester', 'Security Engineer',
      'SOC Analyst', 'Security Consultant', 'CISO'
    ]
  },
  fullstack: {
    title: 'Full Stack Development',
    description: 'Build complete web applications from front to back',
    phases: [
      {
        title: 'Frontend Basics',
        duration: '2 months',
        skills: ['HTML', 'CSS', 'JavaScript', 'Responsive Design'],
        resources: ['freeCodeCamp', 'MDN Web Docs', 'CSS Tricks']
      },
      {
        title: 'Frontend Frameworks',
        duration: '2-3 months',
        skills: ['React/Vue/Angular', 'State Management', 'Testing', 'Build Tools'],
        resources: ['React Docs', 'Vue.js Guide', 'Jest Testing']
      },
      {
        title: 'Backend Development',
        duration: '2-3 months',
        skills: ['Node.js', 'Databases', 'APIs', 'Authentication'],
        resources: ['Node.js Docs', 'Express.js', 'MongoDB University']
      },
      {
        title: 'Full Stack Integration',
        duration: '2 months',
        skills: ['Deployment', 'DevOps Basics', 'Performance', 'Security'],
        resources: ['Docker', 'AWS/Azure', 'Web Security Academy']
      }
    ],
    projects: [
      'E-commerce Platform',
      'Social Media App',
      'Task Management System',
      'Real-time Chat Application'
    ],
    careers: [
      'Full Stack Developer', 'Frontend Developer', 'Backend Developer',
      'DevOps Engineer', 'Software Architect'
    ]
  },
  devops: {
    title: 'DevOps',
    description: 'Automate deployment and manage infrastructure',
    phases: [
      {
        title: 'Infrastructure Basics',
        duration: '1-2 months',
        skills: ['Linux', 'Networking', 'Cloud Basics', 'Version Control'],
        resources: ['Linux Academy', 'AWS Free Tier', 'Git Documentation']
      },
      {
        title: 'CI/CD Pipelines',
        duration: '2 months',
        skills: ['Jenkins/GitLab CI', 'Docker', 'Kubernetes', 'Infrastructure as Code'],
        resources: ['Jenkins Docs', 'Docker Getting Started', 'Kubernetes Docs']
      },
      {
        title: 'Cloud Platforms',
        duration: '2-3 months',
        skills: ['AWS/Azure/GCP', 'Serverless', 'Monitoring', 'Security'],
        resources: ['AWS Certifications', 'Azure Docs', 'Prometheus Docs']
      },
      {
        title: 'Advanced DevOps',
        duration: '2 months',
        skills: ['Site Reliability Engineering', 'Chaos Engineering', 'Microservices'],
        resources: ['SRE Book', 'Chaos Engineering', 'Microservices Patterns']
      }
    ],
    projects: [
      'CI/CD Pipeline',
      'Infrastructure Automation',
      'Monitoring Dashboard',
      'Microservices Architecture'
    ],
    careers: [
      'DevOps Engineer', 'Site Reliability Engineer', 'Cloud Engineer',
      'Platform Engineer', 'Infrastructure Engineer'
    ]
  },
  cloud: {
    title: 'Cloud Computing',
    description: 'Deploy and scale applications in the cloud',
    phases: [
      {
        title: 'Cloud Fundamentals',
        duration: '1-2 months',
        skills: ['Cloud Concepts', 'Basic Networking', 'Security Basics', 'Cost Management'],
        resources: ['AWS Cloud Practitioner', 'Google Cloud Basics', 'Azure Fundamentals']
      },
      {
        title: 'Core Services',
        duration: '2-3 months',
        skills: ['Compute', 'Storage', 'Databases', 'Networking', 'IAM'],
        resources: ['AWS Solutions Architect', 'GCP Associate Cloud Engineer', 'Azure AZ-104']
      },
      {
        title: 'Advanced Services',
        duration: '2-3 months',
        skills: ['Serverless', 'Containers', 'AI/ML Services', 'Big Data'],
        resources: ['Lambda Deep Dive', 'Kubernetes on Cloud', 'Cloud AI Services']
      },
      {
        title: 'Architecture & Best Practices',
        duration: '2 months',
        skills: ['Well-Architected Framework', 'Multi-cloud', 'Disaster Recovery', 'Compliance'],
        resources: ['AWS Well-Architected', 'Cloud Architecture Patterns', 'Compliance Frameworks']
      }
    ],
    projects: [
      'Serverless Web App',
      'Data Lake Architecture',
      'Multi-region Deployment',
      'Cloud-native Application'
    ],
    careers: [
      'Cloud Engineer', 'Solutions Architect', 'Cloud Developer',
      'Cloud Security Engineer', 'DevOps Engineer'
    ]
  }
};

export const practiceProblems = [
  {
    id: 1,
    title: 'Two Sum',
    difficulty: 'easy',
    topic: 'arrays',
    description: 'Find two numbers in an array that add up to a target sum.',
    examples: [
      { input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' },
      { input: 'nums = [3,2,4], target = 6', output: '[1,2]' }
    ],
    solution: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`
  },
  {
    id: 2,
    title: 'Valid Parentheses',
    difficulty: 'easy',
    topic: 'stacks',
    description: 'Given a string containing just the characters \'(\', \')\', \'{\', \'}\', \'[\' and \']\', determine if the input string is valid.',
    examples: [
      { input: 's = "()"', output: 'true' },
      { input: 's = "()[]{}"', output: 'true' },
      { input: 's = "(]"', output: 'false' }
    ],
    solution: `function isValid(s) {
  const stack = [];
  const map = {
    ')': '(',
    '}': '{',
    ']': '['
  };
  
  for (let char of s) {
    if (char in map) {
      const top = stack.pop();
      if (top !== map[char]) return false;
    } else {
      stack.push(char);
    }
  }
  
  return stack.length === 0;
}`
  },
  {
    id: 3,
    title: 'Merge Two Sorted Lists',
    difficulty: 'easy',
    topic: 'linked-lists',
    description: 'Merge two sorted linked lists and return it as a sorted list.',
    examples: [
      { input: 'list1 = [1,2,4], list2 = [1,3,4]', output: '[1,1,2,3,4,4]' }
    ],
    solution: `function mergeTwoLists(list1, list2) {
  if (!list1) return list2;
  if (!list2) return list1;
  
  if (list1.val < list2.val) {
    list1.next = mergeTwoLists(list1.next, list2);
    return list1;
  } else {
    list2.next = mergeTwoLists(list1, list2.next);
    return list2;
  }
}`
  }
];