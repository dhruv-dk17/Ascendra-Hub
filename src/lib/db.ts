export interface Internship {
  id: string;
  companyId: string;
  companyName: string;
  companyLogoUrl?: string;
  companyWebsite: string;
  title: string;
  description: string;
  location: string;
  locationType: 'Remote' | 'Hybrid' | 'Onsite';
  stipend: string;
  duration: string;
  skills: string[];
  requirements: string[];
  responsibilities: string[];
  isActive: boolean;
  createdAt: string;
}

export const mockInternships: Internship[] = [
  {
    id: "job-1",
    companyId: "comp-1",
    companyName: "Stripe",
    companyWebsite: "https://stripe.com",
    title: "Frontend Engineer Intern",
    description: "Join the Stripe Dashboard team to build responsive, accessible, and high-performance financial interfaces used by millions of businesses worldwide. You will collaborate closely with designers, product managers, and other engineers to deliver seamless transaction checkout flows.",
    location: "Bengaluru, India",
    locationType: "Hybrid",
    stipend: "₹45,000 / month",
    duration: "6 Months",
    skills: ["React", "TypeScript", "TailwindCSS", "Next.js", "GraphQL"],
    requirements: [
      "Proficient in React, JavaScript/TypeScript, and modern CSS frameworks like Tailwind.",
      "Experience with state management solutions and writing performant web pages.",
      "Strong understanding of browser APIs, semantic HTML, and web accessibility standards.",
      "Prior open-source contributions or personal portfolio projects demonstrating frontend expertise."
    ],
    responsibilities: [
      "Collaborate with the UX team to translate design systems into clean, responsive React components.",
      "Optimize checkout workflows for speed, loading states, and cross-browser reliability.",
      "Write comprehensive unit and integration tests for critical dashboard components.",
      "Participate in code reviews, design docs, and team syncs to refine customer-facing product flows."
    ],
    isActive: true,
    createdAt: "2026-06-02T10:00:00Z"
  },
  {
    id: "job-2",
    companyId: "comp-2",
    companyName: "Vercel",
    companyWebsite: "https://vercel.com",
    title: "Next.js & DX Engineer Intern",
    description: "Shape the future of developer experience. At Vercel, you will work on the core Next.js ecosystem, refining API routes, server actions, and build performance. This role is perfect for a developer who loves building tools for other developers.",
    location: "Remote (Global)",
    locationType: "Remote",
    stipend: "₹60,000 / month",
    duration: "4 Months",
    skills: ["Next.js", "React", "TypeScript", "Node.js", "Webpack/Turbopack"],
    requirements: [
      "Deep understanding of Next.js features, including Server Components, SSR, and App Router.",
      "Strong node execution background and experience debugging compiler/bundler setups.",
      "Passion for documentation, developer advocacy, and creating polished sample projects.",
      "Excellent communication and collaboration skills in a fully remote environment."
    ],
    responsibilities: [
      "Help build and maintain official Next.js starter templates and code repositories.",
      "Identify build bottlenecks and propose caching optimizations in the build pipeline.",
      "Assist in writing technical guides, release logs, and DX feedback documents.",
      "Engage with the community on GitHub discussions to triage developer feature requests."
    ],
    isActive: true,
    createdAt: "2026-06-01T14:30:00Z"
  },
  {
    id: "job-3",
    companyId: "comp-3",
    companyName: "Supabase",
    companyWebsite: "https://supabase.com",
    title: "Database Developer Intern",
    description: "Help build the open-source Firebase alternative. You will work on creating backend libraries, optimizing PostgreSQL query templates, writing wrapper extensions, and enhancing our auto-generated API frameworks.",
    location: "Singapore / Hybrid",
    locationType: "Hybrid",
    stipend: "₹50,000 / month",
    duration: "6 Months",
    skills: ["PostgreSQL", "SQL", "Node.js", "Go", "Supabase"],
    requirements: [
      "Solid foundation in relational databases, indexing, query optimization, and schema design.",
      "Familiarity with writing REST and WebSocket APIs in Node.js, Go, or Python.",
      "Familiarity with open-source tools and contributing to collaborative git repositories.",
      "Understanding of security features like Row Level Security (RLS) and JWT auth mechanisms."
    ],
    responsibilities: [
      "Benchmark database response times under heavy concurrent loads and suggest optimization patterns.",
      "Design database schemas and write migration scripts for internal analytics dashboards.",
      "Contribute to client SDK libraries in TypeScript, Go, or Python.",
      "Construct tutorials and test beds for complex schema configurations (e.g., realtime sync)."
    ],
    isActive: true,
    createdAt: "2026-05-30T09:15:00Z"
  },
  {
    id: "job-4",
    companyId: "comp-4",
    companyName: "Figma",
    companyWebsite: "https://figma.com",
    title: "Product Design Intern",
    description: "Collaborate with Figma's product designers to build features that empower creative teams around the world. You will work on layout systems, typography settings, and interactive micro-animations inside our editor canvas.",
    location: "Mumbai, India",
    locationType: "Onsite",
    stipend: "₹40,000 / month",
    duration: "3 Months",
    skills: ["Figma", "UI/UX Design", "Prototyping", "Design Systems", "HTML/CSS"],
    requirements: [
      "A stunning portfolio showcasing UI/UX design, visual systems, and interactive design decisions.",
      "High proficiency in Figma, design systems token structures, and complex variables.",
      "Basic understanding of frontend constraints (HTML/CSS/JS) to communicate designs to engineers.",
      "Eagerness to iterate based on product feedback, user testing metrics, and design reviews."
    ],
    responsibilities: [
      "Design, iterate, and hand off high-fidelity wireframes and user flows for new UI modules.",
      "Audit existing screens for consistency, alignment, and responsiveness guidelines.",
      "Create high-fidelity interactive prototypes to simulate micro-interactions and transitions.",
      "Contribute to Figma's internal design tokens library and component documentation."
    ],
    isActive: true,
    createdAt: "2026-05-28T16:00:00Z"
  },
  {
    id: "job-5",
    companyId: "comp-5",
    companyName: "Linear",
    companyWebsite: "https://linear.app",
    title: "Full-Stack Software Engineer Intern",
    description: "Help build the tool that product teams love. At Linear, you will work on optimizing real-time sync engines, crafting fluid user interactions, and developing highly performant backend services.",
    location: "Remote (APAC)",
    locationType: "Remote",
    stipend: "₹55,000 / month",
    duration: "6 Months",
    skills: ["React", "Node.js", "TypeScript", "PostgreSQL", "Redis"],
    requirements: [
      "Strong JavaScript and TypeScript foundation, covering both frontend frameworks and backend runtimes.",
      "Prior exposure to real-time communication protocols (WebSockets, Server-Sent Events).",
      "Obsessive attention to detail in keyboard shortcuts, layout speeds, and UI responsiveness.",
      "Strong problem-solving skills and clean code practices."
    ],
    responsibilities: [
      "Optimize synchronization speeds for large issue queues.",
      "Develop new features from specification to deployment, writing both server logic and UI components.",
      "Improve test coverage across unit tests, backend endpoints, and browser test suites.",
      "Debug performance issues reported by clients and write post-mortem document notes."
    ],
    isActive: true,
    createdAt: "2026-05-26T11:00:00Z"
  }
];

export async function getInternships(search?: string, filterType?: string): Promise<Internship[]> {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 300));
  
  let results = [...mockInternships];
  
  if (search) {
    const q = search.toLowerCase();
    results = results.filter(
      item =>
        item.title.toLowerCase().includes(q) ||
        item.companyName.toLowerCase().includes(q) ||
        item.skills.some(skill => skill.toLowerCase().includes(q))
    );
  }
  
  if (filterType && filterType !== 'All') {
    results = results.filter(
      item => item.locationType.toLowerCase() === filterType.toLowerCase()
    );
  }
  
  return results;
}
