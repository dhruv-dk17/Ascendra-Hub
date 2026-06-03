# Technical Requirements Document (TRD) — Internship Matchmaking Platform V1

## 1. System Architecture

### Frontend
- Next.js App Router
- React Server Components
- TypeScript
- TailwindCSS

### Backend
- Next.js Server Actions
- Next.js API Routes

### Database
- Supabase PostgreSQL

### Authentication
- Supabase Auth
- Google OAuth

### File Storage
- Cloudflare R2

### Future Payments
- Razorpay (stub only)

---

## 2. Technology Stack

| Domain | Technology |
|----------|----------|
| Frontend | Next.js 15 |
| UI | React |
| Styling | TailwindCSS |
| Language | TypeScript |
| Backend | Next.js Server Actions |
| Database | Supabase PostgreSQL |
| Auth | Supabase Auth |
| Storage | Cloudflare R2 |
| ORM | Supabase Client |
| Hosting | Vercel |
| Payments (Future) | Razorpay |

---

## 3. Database Schema

### profiles

```sql
id UUID PRIMARY KEY
role TEXT
full_name TEXT
email TEXT
created_at TIMESTAMP
```

### students

```sql
profile_id UUID REFERENCES profiles(id)
college TEXT
degree TEXT
graduation_year INTEGER
bio TEXT
skills TEXT[]
resume_url TEXT
```

### companies

```sql
profile_id UUID REFERENCES profiles(id)
company_name TEXT
website TEXT
industry TEXT
description TEXT
```

### jobs

```sql
id UUID PRIMARY KEY
company_id UUID REFERENCES companies(profile_id)
title TEXT
description TEXT
location TEXT
stipend TEXT
is_active BOOLEAN
created_at TIMESTAMP
```

### applications

```sql
id UUID PRIMARY KEY
job_id UUID REFERENCES jobs(id)
student_id UUID REFERENCES students(profile_id)
status TEXT
created_at TIMESTAMP
```

---

## 4. Folder Structure

```text
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── onboarding/page.tsx
│   │
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   ├── student/
│   │   │   ├── feed/page.tsx
│   │   │   └── profile/page.tsx
│   │   │
│   │   └── company/
│   │       ├── feed/page.tsx
│   │       ├── post-job/page.tsx
│   │       └── jobs/[id]/page.tsx
│   │
│   ├── api/
│   │   ├── auth/callback/route.ts
│   │   └── upload/route.ts
│   │
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
├── lib/
├── types/
```

---

## 5. Authentication Flow

### Login
1. User clicks Google Login
2. Supabase OAuth initiated
3. User redirected back
4. Check profile existence
5. Redirect to onboarding if new

### Role Assignment
Student:
- Create profile record
- Create student record

Company:
- Create profile record
- Create company record

---

## 6. Resume Upload Architecture

### Cloudflare R2 Strategy

1. Frontend requests upload URL
2. Backend generates presigned URL
3. Frontend uploads PDF directly to R2
4. R2 returns object path
5. Path stored in database

Benefits:
- Reduced server load
- Lower bandwidth costs
- Faster uploads

---

## 7. API Routes

### Auth Callback

```bash
/api/auth/callback
```

Responsibilities:
- OAuth handling
- Session creation
- Redirect logic

### Upload Endpoint

```bash
/api/upload
```

Responsibilities:
- Validate file type
- Generate presigned URL
- Return upload credentials

---

## 8. Server Actions

### createProfile()
- Create student/company profile

### updateStudentProfile()
- Update student details

### createJob()
- Create internship posting

### submitApplication()
- Apply to job

### updateApplicationStatus()
- Pending
- Shortlisted
- Rejected

---

## 9. Security

### Supabase RLS

Student Policies:
- Read active jobs
- Apply only as themselves
- Update only own profile

Company Policies:
- Read own jobs
- Read own applicants
- Update statuses for own jobs

### File Security

- PDF only
- Private R2 bucket
- Signed URLs

---

## 10. Performance Requirements

### Frontend
- Initial load < 2 seconds
- Lazy loading where possible

### Database
- Indexed foreign keys
- Pagination ready

### Storage
- Direct-to-R2 uploads

---

## 11. Monitoring

Recommended:
- Vercel Analytics
- Supabase Logs
- Sentry

---

## 12. Future Architecture

### Phase 2
- Razorpay subscriptions
- Verified company badge

### Phase 3
- AI Resume Parser
- AI JD Enhancer

### Phase 4
- Match Scoring Engine
- AI Interview Agent
- Automated Screening
