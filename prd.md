# Product Requirements Document (PRD) — Internship Matchmaking Platform V1

## 1. Product Overview
The platform connects students seeking internships with companies looking for entry-level talent. Version 1 focuses on the core hiring loop: onboarding, profile creation, opportunity discovery, job applications, and applicant management.

## 2. Problem Statement
Students struggle to discover relevant internships and showcase their skills efficiently.
Companies struggle to source and manage entry-level candidates through a simple and affordable platform.

## 3. Target Audience

### Students
- BCA, BTech, MCA, BSc, and other college students
- Freshers seeking internships or part-time opportunities
- Students building portfolios and industry experience

### Companies
- Startups
- Small and medium businesses
- Agencies
- Early-stage companies hiring interns and freshers

## 4. Goals
### Student Goals
- Create a professional profile
- Upload resume
- Discover opportunities
- Apply with one click

### Company Goals
- Post internship opportunities
- View applicants
- Download resumes
- Manage applicant status

## 5. V1 Scope

### Authentication & Onboarding
- Google OAuth login
- Role selection:
  - Student
  - Company
- Initial profile creation

### Student Profile
Fields:
- Full Name
- Email
- College
- Degree
- Graduation Year
- Bio
- Skills (tags)
- Resume PDF upload

### Student Feed
Job Card Information:
- Job Title
- Company Name
- Location / Remote
- Stipend

Job Detail Page:
- Full description
- Requirements
- Apply Now button

### Company Dashboard
- View posted jobs
- View applicants per job
- Resume access
- Status management

Applicant Statuses:
- Pending
- Shortlisted
- Rejected

## 6. User Flows

### Student Flow
1. Login with Google
2. Select Student role
3. Complete profile
4. Upload resume
5. Browse opportunities
6. Apply

### Company Flow
1. Login with Google
2. Select Company role
3. Complete company profile
4. Post job
5. View applicants
6. Update applicant status

## 7. Non-Functional Requirements

### Performance
- Page load under 2 seconds
- Optimized database queries

### Security
- Role-based access
- Supabase RLS policies
- Secure file uploads

### Reliability
- 99.9% uptime target
- Database backups

### Scalability
- Architecture must support:
  - Payments
  - AI features
  - Premium subscriptions

## 8. Success Metrics

### Student Metrics
- Signups
- Profile completion rate
- Applications submitted

### Company Metrics
- Companies onboarded
- Jobs posted
- Applicants reviewed

## 9. Future Roadmap

### Phase 2
- Razorpay payments
- Verified companies
- Premium job postings

### Phase 3
- AI Resume Parsing
- AI Job Description Enhancement

### Phase 4
- AI Readiness Score
- Match Percentage
- AI Screening Interviews
