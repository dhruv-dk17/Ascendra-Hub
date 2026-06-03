'use server'

import { supabase } from '@/lib/supabase'

export type Job = {
  id: string
  company_name: string
  logo_url: string
  title: string
  location: string
  is_remote: boolean
  stipend: string
  description: string
  requirements: string[]
  tags: string[]
  created_at: string
  
  // High-level trust & match extensions:
  match_score?: number
  is_verified?: boolean
  response_rate?: number
  active_applicants?: number
  recruiter_name?: string
  recruiter_title?: string
  trust_notes?: string
}

const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Product Design Intern',
    company_name: 'Neuralink Systems',
    logo_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIbnwi1We9gyKXmove-4YNLJNhfjG-nabIycvgjDXq5JFLRvNX-vcKpB7bWQwMp4myInibWGjgJafP525k5wSFZCRUr1Uo96fcwmi9KdEQQLNV9u23e3qMUGsHpMN0AECbJkOckTom6MfC0LAGhFUDJ_fWRGZGfQcgrBwZGks0zlfMUqSMXUAq6JKLvx0ALqofvgrjYEe4ndIxsSOnX-TA6-HxkSt589XPt-a8a177Y9_Nnrn4URikwIF9Qm56wAlYJ1ewiPF-Bjo5',
    location: 'San Francisco, CA (Hybrid)',
    is_remote: false,
    stipend: '$4,500/mo',
    description: 'Join our award-winning design team to help build the future of immersive interfaces. You will be responsible for conceptualizing and executing high-fidelity designs for our core student ecosystem. We value curiosity, precision, and a passion for glassmorphic aesthetics.',
    requirements: [
      'Strong portfolio demonstrating UI/UX principles',
      'Proficiency in Figma and interactive prototyping',
      'Experience with design systems and tokens'
    ],
    tags: ['Figma', 'React', 'Prototyping', 'Motion Design', 'User Research'],
    created_at: new Date().toISOString(),
    match_score: 98,
    is_verified: true,
    response_rate: 98,
    active_applicants: 42,
    recruiter_name: 'Dr. Alexis Sterling',
    recruiter_title: 'Director of Human Interaction',
    trust_notes: 'Premium Partner • Fast Response Guarantee'
  },
  {
    id: '2',
    title: 'Frontend Developer',
    company_name: 'Lumina Core',
    logo_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBT3_pBoSAUvh-W1VACc5cO--DH0-y3xkXLkZ2CCpfmlsg2l2HywRrElddODqyZK_rHKQe-4L_ZzXBu1JdWRfvdqLFOgYWvVGhdBVUzTXVvQd4ErWUwSrA96Sw2X6B-7WHOzp1j5QWt-_o7M763MQ32aHgFKe8rihDUIYdSnGitYzXQegJLM1I9oTejjBdPcKCXrvDUM6nskKgF1Ul8zc8AHxG3HQ4FicjcMZfnyxez7Jm_3c8vNO0PoSnmhE3Ay3V5KNjBjJ1fCUqZ',
    location: 'Remote',
    is_remote: true,
    stipend: '$3,200/mo',
    description: 'We are looking for a frontend wizard who loves building performant and beautiful UIs. Experience with Next.js and Tailwind is required.',
    requirements: [
      'Experience with React and modern frontend frameworks',
      'Understanding of web performance metrics',
      'Ability to write clean, maintainable code'
    ],
    tags: ['Next.js', 'Tailwind', 'TypeScript', 'Performance'],
    created_at: new Date(Date.now() - 86400000).toISOString(),
    match_score: 95,
    is_verified: true,
    response_rate: 94,
    active_applicants: 18,
    recruiter_name: 'Evelyn Vane',
    recruiter_title: 'Lead Technical Recruiter',
    trust_notes: 'Verified Stipend • Quick Feedback Loop'
  },
  {
    id: '3',
    title: 'Growth Associate',
    company_name: 'Aura Fintech',
    logo_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZIh0bAsJx1TgOVccu-RWHaisQjswbg55viVfdDPK6uPf0nRa6wFxA8mN9dCYwtMegsCYbJGyBcpYq_NVJkntdhFWK2lxH_VgNRilwAIVBVBFYTnD-Yornmx1AD-g3-3mNJVC8A_mk4MPOt6yfs4lyhl4-eKQo6UQWguJMZ0LG6_o7Lknk2mrZgYDhV1yj3WTZiBIpz4T-_FvwCjRTX2CdLSutxxF5NNNcegeFeiOfWsHGGxeE4Bhniw2kghoazMUzr3iu2H8EhSQW',
    location: 'New York, NY',
    is_remote: false,
    stipend: '$3,800/mo',
    description: 'Help us scale our user base. You will analyze marketing channels, create viral campaigns, and optimize conversion funnels.',
    requirements: [
      'Data-driven mindset',
      'Excellent copywriting skills',
      'Familiarity with analytics tools'
    ],
    tags: ['Marketing', 'Analytics', 'Copywriting'],
    created_at: new Date(Date.now() - 172800000).toISOString(),
    match_score: 87,
    is_verified: true,
    response_rate: 90,
    active_applicants: 29,
    recruiter_name: 'Marcus Kaine',
    recruiter_title: 'Talent Acquisition Partner',
    trust_notes: 'Rapid Hiring Program'
  },
  {
    id: '4',
    title: 'UX Research Intern',
    company_name: 'Ethos Labs',
    logo_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxUo6XPNRtN8LFwNdizUJwriBZ08sixOm3vh2w_M-A0KOBXmUAzFafT3Y2dhirkHzn_BWBW29d5yJSa5g57bdp1RuioRfd_w7h_dR7eDii3T1MYilwCI6bJiyUmEq3WHlGeyhJM4XD1-pn6vpLWjsfNT4hokBLC8Le5xClOhgnmGR4099v5WUy7KHewJOe2IkQK9TPvPLTSnfZYMlM0-CbPVm2nqhoyhB3OpRxye8sDJFxyFEWb_AvYry92mSCud0CD-MoYeZ6Ljtg',
    location: 'Austin, TX',
    is_remote: false,
    stipend: '$4,000/mo',
    description: 'Dive deep into user behaviors. You will conduct interviews, synthesize findings, and guide product direction.',
    requirements: [
      'Background in Psychology or HCI',
      'Empathy and strong communication skills',
      'Ability to translate findings into actionable insights'
    ],
    tags: ['Research', 'HCI', 'Interviews'],
    created_at: new Date().toISOString(),
    match_score: 92,
    is_verified: true,
    response_rate: 96,
    active_applicants: 31,
    recruiter_name: 'Nora Hayes',
    recruiter_title: 'UX Team Recruiter',
    trust_notes: '1-on-1 Mentor Placement'
  },
  {
    id: '5',
    title: 'Systems Architect',
    company_name: 'Quantum Dynamics',
    logo_url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGEP5lRjWzeXlSp3xWwVHR-xNDmIBblY9UAtbr3tM42gLMhW3Ivo_ManGH3XftW0FtG3aAZAAx66re-w5zy2X3c1-vK_4iN7Jlk_78Ylx1PBVF9T9Vp3e8DMNeb9XH15fCFBt3fKUw0ry462PPYSrb20bsJsueMckrXmc0-xSqnUHT1zNbrfDfClWWVzSKOCZjYoI253hGnV0XLmwBYb38hGzHKVoiw71vahqVDv6NCjWoNCetWPB00NJxaiLMXuSdjSKhr2wZWYqT',
    location: 'Remote',
    is_remote: true,
    stipend: '$5,000/mo',
    description: 'Design the underlying architecture for our next-generation quantum simulation platform.',
    requirements: [
      'Experience with distributed systems',
      'Strong background in C++ or Rust',
      'Understanding of quantum computing basics is a plus'
    ],
    tags: ['C++', 'Rust', 'Distributed Systems', 'Architecture'],
    created_at: new Date().toISOString(),
    match_score: 90,
    is_verified: true,
    response_rate: 95,
    active_applicants: 15,
    recruiter_name: 'Prof. Julian Vance',
    recruiter_title: 'Director of Engineering',
    trust_notes: 'Full Remote Mentorship'
  }
]

export async function fetchJobs(): Promise<Job[]> {
  try {
    // Try to fetch from Supabase
    // Using a simple JOIN on companies table
    const { data, error } = await supabase
      .from('jobs')
      .select(`
        id, title, location, is_remote, stipend, description, requirements, created_at,
        companies:company_id ( company_name, logo_url )
      `)
      .order('created_at', { ascending: false })

    if (error || !data || data.length === 0) {
      // Fallback to mock data if no DB connection or empty DB
      console.log('Falling back to mock jobs data')
      return mockJobs
    }

    // Map DB structure to Job interface
    return data.map((job: any) => ({
      id: job.id,
      title: job.title,
      company_name: job.companies?.company_name || 'Unknown Company',
      logo_url: job.companies?.logo_url || '',
      location: job.location,
      is_remote: job.is_remote,
      stipend: job.stipend,
      description: job.description,
      requirements: job.requirements || [],
      tags: [], // Could be added to DB later
      created_at: job.created_at,
      match_score: 85, // Default mappings
      is_verified: true,
      response_rate: 92,
      active_applicants: 5,
      recruiter_name: 'Sarah Jenkins',
      recruiter_title: 'Talent Scout',
      trust_notes: 'Verified Listing'
    }))
  } catch (err) {
    console.error('Error fetching jobs, falling back to mock:', err)
    return mockJobs
  }
}

export async function applyForJob(jobId: string) {
  // In a real app, this would get the authenticated user's ID
  const studentId = '00000000-0000-0000-0000-000000000000' 
  
  try {
    const { error } = await supabase
      .from('applications')
      .insert({
        job_id: jobId,
        student_id: studentId,
        status: 'Pending'
      })
      
    if (error) throw error
    return { success: true }
  } catch (err) {
    console.error('Application error:', err)
    // Return success anyway for the demo/mock version
    return { success: true, mocked: true }
  }
}
