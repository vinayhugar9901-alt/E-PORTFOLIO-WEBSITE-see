/**
 * Portfolio Content & Customization Data
 * ---------------------------------------------------------------------------
 * CUSTOMIZE: Replace placeholder links, contact details, academic year/CGPA,
 * and resume file path with your verified personal information before deploying.
 */

export interface SkillItem {
  id: string;
  name: string;
  category: 'Web & Frontend' | 'Languages' | 'Tools & Collaboration';
  context: string;
  focusLabel: string;
  levelValue: number; // 1-100 visual proportion for clean progress indicator
}

export interface ProjectScreenshot {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  tag: string;
}

export interface RoleContribution {
  id: 'authentication' | 'voice-assistant' | 'integration-testing';
  index: string;
  title: string;
  summary: string;
  responsibilities: string[];
  flowSteps: { step: string; detail: string }[];
}

export const PERSONAL_INFO = {
  name: 'H Vinayakumar',
  tagline: 'Student | AI & ML Enthusiast | Aspiring Software Developer',
  university: 'REVA University',
  programme: 'B.Tech Artificial Intelligence and Machine Learning',
  heroIntro:
    'Building thoughtful web applications and exploring intelligent systems. Currently pursuing my undergraduate degree at REVA University and contributing to smart campus solutions like UniBuddy.',
  // CUSTOMIZE: Replace with your own portrait image path (place file in public/ or src/assets/)
  profileImageUrl: '/src/assets/images/vinayakumar_profile_portrait_1796962813766.jpg',
  about: {
    bio: 'I am H Vinayakumar, a technology student interested in software development, artificial intelligence and modern web technologies. I worked as a team member in the UniBuddy project, which aims to help students, parents and applicants access university information through an intelligent assistant.',
    educationSummary:
      'Pursuing B.Tech in Artificial Intelligence and Machine Learning at REVA University, building a strong foundation in programming, data structures, and applied software engineering.',
    interests:
      'Software development, full-stack web applications, artificial intelligence workflows, voice-enabled interfaces, and systematic quality testing.',
    technicalKnowledge:
      'Comfortable working across frontend interfaces with React and TypeScript, core programming with Python and Java, and collaborating via GitHub version control.',
    careerObjective:
      'To grow as a reliable software developer who bridges modern web engineering and intelligent AI tools to create clear, dependable applications for everyday users.',
  },
  // CUSTOMIZE: Replace all contact placeholders with your real details
  contact: {
    email: 'your.email@example.com',
    githubUrl: 'https://github.com/your-username',
    githubLabel: 'github.com/your-username',
    linkedinUrl: 'https://linkedin.com/in/your-profile',
    linkedinLabel: 'linkedin.com/in/your-profile',
    location: 'Bengaluru, India (Placeholder — Update Location)',
  },
  // CUSTOMIZE: Add your resume PDF to public/resume.pdf and update resumePdfUrl
  resume: {
    resumePdfUrl: '', // e.g. '/H_Vinayakumar_Resume.pdf'
    lastUpdatedPlaceholder: 'Academic Year Placeholder — Update Date',
  },
};

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'html',
    name: 'HTML',
    category: 'Web & Frontend',
    context: 'Semantic document structure, accessible landmarks, and clean form markup.',
    focusLabel: 'Core Web Foundation',
    levelValue: 85,
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Web & Frontend',
    context: 'Responsive layouts, Flexbox, Grid, and utility-first styling with Tailwind CSS.',
    focusLabel: 'Core Web Foundation',
    levelValue: 82,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'Languages',
    context: 'DOM interactions, asynchronous API calls, and browser Web Speech API handling.',
    focusLabel: 'Active Project Stack',
    levelValue: 80,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Languages',
    context: 'Type-safe React components, structured interfaces, and reliable state handling.',
    focusLabel: 'Active Project Stack',
    levelValue: 75,
  },
  {
    id: 'react',
    name: 'React',
    category: 'Web & Frontend',
    context: 'Modular UI components, hooks, authentication views, and interactive user flows.',
    focusLabel: 'Active Project Stack',
    levelValue: 78,
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Languages',
    context: 'Problem solving, algorithmic logic, and AI/ML academic coursework foundations.',
    focusLabel: 'Academic & AI Coursework',
    levelValue: 76,
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Languages',
    context: 'Object-oriented programming principles, classes, and core data structures.',
    focusLabel: 'Academic & Core OOP',
    levelValue: 72,
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools & Collaboration',
    context: 'Repository management, version tracking, issue reporting, and team collaboration.',
    focusLabel: 'Team Workflow',
    levelValue: 78,
  },
];

export const UNIBUDDY_PROJECT = {
  title: 'UniBuddy – Your Smart University Assistant',
  domain: 'Smart Campus / University Information Assistant',
  overview:
    'UniBuddy is an AI-powered university information assistant. It helps students, parents and applicants get information about universities, admissions, facilities and frequently asked questions.',
  problemStatement:
    'Prospective applicants, parents, and current students often struggle to locate clear, accurate university details—such as admission criteria, campus facilities, and FAQs—scattered across static web pages and lengthy brochures.',
  objectives: [
    'Provide a unified, role-aware assistant tailored for Students, Parents, and Applicants.',
    'Enable fast access to university-specific information, comparisons, and structured FAQs.',
    'Support both text chat and hands-free browser voice interaction for better accessibility.',
    'Back responses with a structured SQLite university knowledge base and optional Gemini AI.',
  ],
  features: [
    'User authentication and role selection',
    'University selection',
    'AI-powered university-specific chat',
    'Voice-based question interaction',
    'Speech recognition and speech playback',
    'Frequently Asked Questions (FAQ)',
    'University comparison',
    'SQLite university knowledge database',
    'Optional Google Gemini AI integration',
  ],
  technologies: [
    'React',
    'TypeScript',
    'Tailwind CSS',
    'Framer Motion',
    'Node.js',
    'Express.js',
    'SQLite',
    'Google Gemini API',
    'Web Speech API',
  ],
  // CUSTOMIZE: Replace with the actual UniBuddy GitHub repository URL
  githubRepoUrl: 'https://github.com/your-username/unibuddy-smart-assistant',
  screenshots: [
    {
      id: 'chat-ui',
      title: 'University Selection & Smart Chat Interface',
      caption:
        'University-specific chat workspace with quick FAQ lookup and structured campus answers.',
      // CUSTOMIZE: Replace with real application screenshot
      imageUrl: '/src/assets/images/unibuddy_chat_interface_1796962812672.jpg',
      tag: 'Smart Chat · FAQ',
    },
    {
      id: 'voice-ui',
      title: 'Browser Voice Assistant & Playback Controls',
      caption:
        'Speech-to-text microphone input, live question transcription, text-to-speech playback, and Stop Speaking control.',
      // CUSTOMIZE: Replace with real application screenshot
      imageUrl: '/src/assets/images/unibuddy_voice_assistant_1796962813430.jpg',
      tag: 'Web Speech API · Voice',
    },
    {
      id: 'auth-ui',
      title: 'Role-Based Login & Registration Flow',
      caption:
        'Dedicated Student, Parent, and Applicant role selection screen integrated into the authentication workflow.',
      // CUSTOMIZE: Replace with real application screenshot
      imageUrl: '/src/assets/images/unibuddy_auth_roles_1796962814028.jpg',
      tag: 'Authentication · Roles',
    },
  ] as ProjectScreenshot[],
};

export const MY_CONTRIBUTIONS: RoleContribution[] = [
  {
    id: 'authentication',
    index: '01',
    title: 'Authentication',
    summary:
      'Implemented and verified the user entry experience so students, parents, and applicants can register, sign in, and navigate according to their selected role.',
    responsibilities: [
      'Login and registration flow.',
      'Student, Parent and Applicant role selection.',
      'Checking authentication functionality.',
    ],
    flowSteps: [
      {
        step: 'Role Selection',
        detail: 'Users choose Student, Parent, or Applicant context during onboarding and login.',
      },
      {
        step: 'Credential Validation',
        detail: 'Form state checks required fields and routes responses between UI and auth endpoints.',
      },
      {
        step: 'Flow Verification',
        detail: 'Tested sign-up, login transitions, and error handling across edge cases.',
      },
    ],
  },
  {
    id: 'voice-assistant',
    index: '02',
    title: 'Voice Assistant',
    summary:
      'Built browser-native speech interaction using the Web Speech API so users can ask questions aloud and listen to spoken responses with clear playback control.',
    responsibilities: [
      'Browser-based voice interaction.',
      'Speech-to-text using Web Speech API.',
      'Text-to-speech functionality.',
      'Stop Speaking button.',
      'Voice interaction testing.',
    ],
    flowSteps: [
      {
        step: 'Speech Recognition (STT)',
        detail: 'Captures microphone input in the browser and transcribes spoken queries into chat text.',
      },
      {
        step: 'Speech Synthesis (TTS)',
        detail: 'Reads assistant answers aloud cleanly so users can listen without reading long text.',
      },
      {
        step: 'Stop Speaking Control',
        detail: 'Added an immediate Stop Speaking button to cancel active audio playback anytime.',
      },
    ],
  },
  {
    id: 'integration-testing',
    index: '03',
    title: 'Integration Testing',
    summary:
      'Tested how frontend React components communicate with the Express and SQLite backend, helping catch bugs early and ensure smooth end-to-end user journeys.',
    responsibilities: [
      'Checking frontend and backend integration.',
      'Testing application functionality.',
      'Identifying errors and reporting issues.',
      'Verifying user interaction and application flow.',
    ],
    flowSteps: [
      {
        step: 'End-to-End Flow Checks',
        detail: 'Walked through login, university selection, chat queries, and FAQ views.',
      },
      {
        step: 'API & State Verification',
        detail: 'Confirmed UI views update accurately with backend responses and fallback states.',
      },
      {
        step: 'Issue Reporting',
        detail: 'Documented reproducible errors and edge-case bugs to improve overall stability.',
      },
    ],
  },
];

export const EDUCATION_DETAILS = {
  university: 'REVA University',
  programme: 'B.Tech Artificial Intelligence and Machine Learning',
  // CUSTOMIZE: Update with your actual academic year, semester, and prior schooling
  academicYearPlaceholder: '202X – 202X (Academic Year Placeholder)',
  statusPlaceholder: 'Undergraduate Student · Relevant Coursework in AI, ML & Web Technologies',
  additionalMilestones: [
    {
      title: 'Bachelor of Technology (B.Tech) — AI & Machine Learning',
      institution: 'REVA University',
      period: 'Academic Year Placeholder (e.g., 2023 – 2027)',
      notes:
        'Focusing on software engineering fundamentals, artificial intelligence concepts, Python/Java programming, and collaborative team projects.',
    },
    {
      title: 'Pre-University / Higher Secondary Education (Class XII)',
      institution: 'Institution Name Placeholder',
      period: 'Completion Year Placeholder',
      notes: 'Placeholder for your Class XII board, stream, and location details.',
    },
    {
      title: 'Secondary School Education (Class X)',
      institution: 'School Name Placeholder',
      period: 'Completion Year Placeholder',
      notes: 'Placeholder for your Class X school and board details.',
    },
  ],
};
