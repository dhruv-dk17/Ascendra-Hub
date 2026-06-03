'use client'

import { useState } from 'react'
import { Job, applyForJob } from '@/app/actions/jobActions'
import Image from 'next/image'

export default function FeedView({ initialJobs }: { initialJobs: Job[] }) {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null)
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)
  const [applying, setApplying] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'match' | 'remote' | 'stipend'>('all')
  
  const openDrawer = (job: Job) => {
    setSelectedJob(job)
    setIsDrawerOpen(true)
    document.body.style.overflow = 'hidden'
  }
  
  const closeDrawer = () => {
    setIsDrawerOpen(false)
    document.body.style.overflow = ''
    setTimeout(() => setSelectedJob(null), 300) // Clear after animation
  }
  
  const handleApply = async () => {
    if (!selectedJob) return
    setApplying(true)
    await applyForJob(selectedJob.id)
    setApplying(false)
    alert('Application submitted successfully!')
    closeDrawer()
  }

  const filteredJobs = initialJobs.filter((job) => {
    if (selectedFilter === 'match') return (job.match_score || 0) >= 95
    if (selectedFilter === 'remote') return job.is_remote
    if (selectedFilter === 'stipend') {
      const val = parseInt(job.stipend.replace(/[^0-9]/g, ''), 10)
      return val >= 4000
    }
    return true
  })

  return (
    <>
      <main className="lg:ml-72 pt-24 lg:pt-8 px-4 lg:px-8 pb-12 max-w-[1440px] mx-auto">
        <header className="mb-8 flex justify-between items-start">
          <div>
            <h2 className="font-headline-xl text-4xl lg:text-[48px] text-on-surface mb-2 font-bold tracking-tight">Student Feed</h2>
            <p className="text-text-dim max-w-2xl font-medium text-lg">
              Curated internship opportunities matching your profile in Product Design, Engineering, and Growth.
            </p>
          </div>
        </header>

        {/* Bento Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="md:col-span-2 glass-panel p-6 rounded-2xl flex items-center justify-between group cursor-pointer transition-all duration-300">
            <div>
              <h3 className="font-headline-md text-2xl text-secondary font-bold">Matching Jobs</h3>
              <p className="text-sm text-text-dim font-medium mt-1">Based on your skills: React, Figma, Tailwind</p>
            </div>
            <div className="bg-secondary/10 p-3 rounded-full group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined text-secondary">bolt</span>
            </div>
          </div>
          <div className="glass-panel p-6 rounded-2xl flex flex-col justify-center items-center text-center">
            <span className="font-headline-md text-3xl text-primary font-bold">124</span>
            <span className="text-sm text-text-dim font-medium mt-1">New Posts Today</span>
          </div>
          <div className="glass-panel p-6 rounded-2xl flex flex-col justify-center items-center text-center">
            <span className="font-headline-md text-3xl text-tertiary font-bold">14</span>
            <span className="text-sm text-text-dim font-medium mt-1">Closing Soon</span>
          </div>
        </div>

        {/* Interactive Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-8 select-none">
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-tight transition-all duration-200 cursor-pointer ${
              selectedFilter === 'all'
                ? 'bg-primary text-white shadow-md glow-indigo scale-[1.02]'
                : 'bg-surface-container-high/40 text-text-dim border border-glass-stroke hover:text-on-surface hover:bg-surface-container-high/75'
            }`}
          >
            All Opportunities ({initialJobs.length})
          </button>
          <button
            onClick={() => setSelectedFilter('match')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-tight transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
              selectedFilter === 'match'
                ? 'bg-emerald-500 text-white shadow-md glow-emerald scale-[1.02]'
                : 'bg-surface-container-high/40 text-text-dim border border-glass-stroke hover:text-on-surface hover:bg-surface-container-high/75'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">bolt</span>
            Best Matches (95%+)
          </button>
          <button
            onClick={() => setSelectedFilter('remote')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-tight transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
              selectedFilter === 'remote'
                ? 'bg-secondary text-white shadow-md glow-cyan scale-[1.02]'
                : 'bg-surface-container-high/40 text-text-dim border border-glass-stroke hover:text-on-surface hover:bg-surface-container-high/75'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">public</span>
            Remote Only
          </button>
          <button
            onClick={() => setSelectedFilter('stipend')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-tight transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
              selectedFilter === 'stipend'
                ? 'bg-primary-gradient text-white shadow-md scale-[1.02]'
                : 'bg-surface-container-high/40 text-text-dim border border-glass-stroke hover:text-on-surface hover:bg-surface-container-high/75'
            }`}
          >
            <span className="material-symbols-outlined text-[14px]">payments</span>
            High Stipend (+$4,000/mo)
          </button>
        </div>

        {/* Jobs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <div 
              key={job.id}
              className="glass-card glass-panel p-6 rounded-2xl cursor-pointer transition-all duration-300 group hover:shadow-lg relative flex flex-col justify-between overflow-hidden"
              onClick={() => openDrawer(job)}
            >
              {/* Premium matching gradient background hover overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-brand-indigo/3 via-transparent to-brand-cyan/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <div>
                <div className="flex justify-between items-start mb-5 relative z-10">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl overflow-hidden bg-surface-container-high border border-glass-stroke flex items-center justify-center relative shadow-sm">
                      {job.logo_url ? (
                        <Image src={job.logo_url} alt={`${job.company_name} logo`} fill sizes="48px" className="object-cover" />
                      ) : (
                        <span className="material-symbols-outlined text-primary text-2xl">rocket_launch</span>
                      )}
                    </div>
                    {job.is_verified && (
                      <div className="absolute -top-1.5 -right-1.5 bg-background rounded-full p-0.5 shadow-sm border border-glass-stroke flex items-center justify-center">
                        <span className="material-symbols-outlined text-[14px] text-brand-cyan select-none flex items-center justify-center font-bold">verified</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-1.5">
                    {job.match_score && (
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                        job.match_score >= 95 
                          ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' 
                          : 'bg-primary/10 text-primary border-primary/20'
                      }`}>
                        {job.match_score}% Skill Match
                      </span>
                    )}
                    {job.is_remote && (
                      <span className="font-label-mono text-[9px] font-bold text-secondary bg-secondary/10 px-2 py-0.5 rounded-full border border-secondary/15">REMOTE</span>
                    )}
                  </div>
                </div>

                <h3 className="font-headline-md text-lg text-on-surface mb-1 group-hover:text-primary transition-colors font-bold tracking-tight leading-snug">{job.title}</h3>
                <div className="flex items-center gap-1.5 mb-4">
                  <p className="font-body-md text-xs font-semibold text-on-surface-variant">{job.company_name}</p>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] text-emerald-500 font-medium font-sans">Active Recruiter</span>
                </div>
                
                <div className="flex items-center gap-2 text-text-dim text-xs mb-4">
                  <span className="material-symbols-outlined text-[16px] text-text-dim/80">location_on</span>
                  <span>{job.location}</span>
                </div>

                {/* Trust details - Bandwagon / Integrity */}
                <div className="flex flex-wrap items-center gap-2.5 text-[10px] text-text-dim mb-6 font-medium border-t border-glass-stroke/40 pt-3.5">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-brand-cyan">bolt</span>
                    <span>{job.response_rate}% response rate</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px] text-emerald-500">group</span>
                    <span>{job.active_applicants} applied</span>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t border-glass-stroke">
                <div className="flex flex-col">
                  <span className="text-[9px] text-text-dim uppercase tracking-wider font-semibold">Stipend</span>
                  <span className="font-label-mono text-sm font-bold text-primary">{job.stipend}</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-surface-container-high border border-glass-stroke flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <span className="material-symbols-outlined text-[18px] text-text-dim group-hover:text-white group-hover:translate-x-0.5 transition-all">arrow_forward</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Side Drawer (Job Details) */}
      <div className="fixed inset-0 z-[60] pointer-events-none overflow-hidden">
        {/* Backdrop */}
        <div 
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isDrawerOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} 
          onClick={closeDrawer}
        ></div>
        
        {/* Drawer Content */}
        <div className={`absolute right-0 top-0 bottom-0 w-full max-w-xl glass-panel bg-surface-container-lowest/95 transition-transform duration-500 ease-in-out border-l border-glass-stroke shadow-2xl flex flex-col ${isDrawerOpen ? 'translate-x-0 pointer-events-auto' : 'translate-x-full pointer-events-none'}`}>
          {selectedJob && (
            <>
              {/* Header */}
              <div className="p-8 border-b border-glass-stroke relative">
                <button 
                  className="absolute top-8 right-8 material-symbols-outlined text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer select-none" 
                  onClick={closeDrawer}
                >
                  close
                </button>
                <div className="mb-6 w-16 h-16 rounded-xl bg-surface-container-high flex items-center justify-center border border-glass-stroke relative overflow-hidden shadow-sm">
                  {selectedJob.logo_url ? (
                    <Image src={selectedJob.logo_url} alt="Logo" fill sizes="64px" className="object-cover" />
                  ) : (
                    <span className="material-symbols-outlined text-primary text-4xl">rocket_launch</span>
                  )}
                </div>
                <h2 className="font-headline-lg text-3xl text-on-surface mb-1 font-bold tracking-tight">{selectedJob.title}</h2>
                <p className="font-body-lg text-lg text-secondary mb-4 font-semibold">{selectedJob.company_name}</p>
                
                <div className="flex flex-wrap gap-4 text-text-dim text-sm">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">location_on</span>
                    <span>{selectedJob.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[18px]">payments</span>
                    <span className="font-label-mono text-primary font-bold">{selectedJob.stipend}</span>
                  </div>
                </div>

                {/* Verification Badges */}
                <div className="mt-6 grid grid-cols-3 gap-2 text-[10px] font-bold text-on-surface-variant select-none">
                  <div className="flex items-center gap-1.5 p-2 rounded-xl bg-surface-container-high/40 border border-glass-stroke/60">
                    <span className="material-symbols-outlined text-[14px] text-emerald-500">check_circle</span>
                    <span>Verified Stipend</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-xl bg-surface-container-high/40 border border-glass-stroke/60">
                    <span className="material-symbols-outlined text-[14px] text-brand-cyan">verified_user</span>
                    <span>Secure Contract</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 rounded-xl bg-surface-container-high/40 border border-glass-stroke/60">
                    <span className="material-symbols-outlined text-[14px] text-brand-orange">bolt</span>
                    <span>Active Hiring</span>
                  </div>
                </div>
              </div>
              
              {/* Body */}
              <div className="flex-1 overflow-y-auto p-8 space-y-8">
                {/* Skill Match Assessment */}
                {selectedJob.match_score && (
                  <div className="p-5 rounded-2xl bg-surface-container-high/40 border border-outline-variant/30 space-y-3">
                    <div className="flex justify-between items-center">
                      <h5 className="text-xs font-bold text-on-surface tracking-tight uppercase select-none">Skill Alignment Match</h5>
                      <span className="text-xs font-bold text-emerald-500">{selectedJob.match_score}% Match Rating</span>
                    </div>
                    
                    {/* Custom progress bar */}
                    <div className="w-full bg-surface-container-high rounded-full h-2 overflow-hidden border border-glass-stroke">
                      <div className="bg-gradient-to-r from-brand-indigo to-brand-cyan h-full rounded-full" style={{ width: `${selectedJob.match_score}%` }} />
                    </div>

                    <p className="text-[10px] text-on-surface-variant leading-relaxed font-medium">
                      Your profile matches major skills required for this role: <strong className="text-primary font-bold">React, Figma, Tailwind</strong>.
                    </p>
                  </div>
                )}

                <section>
                  <h4 className="font-headline-md text-base text-on-surface mb-3 font-bold uppercase tracking-wider select-none">Internship Description</h4>
                  <p className="text-on-surface-variant leading-relaxed font-medium text-sm">
                    {selectedJob.description}
                  </p>
                </section>
                
                {selectedJob.requirements && selectedJob.requirements.length > 0 && (
                  <section>
                    <h4 className="font-headline-md text-base text-on-surface mb-4 font-bold uppercase tracking-wider select-none">Requirements</h4>
                    <ul className="space-y-3 text-on-surface-variant font-medium text-sm">
                      {selectedJob.requirements.map((req, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="material-symbols-outlined text-secondary text-[20px] shrink-0">check_circle</span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                
                {selectedJob.tags && selectedJob.tags.length > 0 && (
                  <section>
                    <h4 className="font-headline-md text-base text-on-surface mb-4 font-bold uppercase tracking-wider select-none">Target Skills</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedJob.tags.map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-primary/10 border border-primary/15 text-primary rounded-full text-xs font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </section>
                )}

                {/* Assigned Recruiter Profile Block */}
                <section className="space-y-3 pt-6 border-t border-glass-stroke">
                  <h4 className="font-headline-md text-base text-on-surface uppercase tracking-wider font-bold select-none">Assigned Recruiter</h4>
                  <div className="p-4 rounded-xl bg-surface-container-high/40 border border-outline-variant/30 flex items-center gap-3.5 relative overflow-hidden group">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-brand-indigo/20 to-brand-cyan/20 border border-brand-indigo/30 flex items-center justify-center font-heading font-extrabold text-brand-indigo-light text-sm select-none">
                      {selectedJob.recruiter_name ? selectedJob.recruiter_name.split(' ').map((n: string) => n[0]).join('') : 'R'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h5 className="text-xs font-bold text-on-surface truncate">{selectedJob.recruiter_name || 'Sarah Jenkins'}</h5>
                        <span className="material-symbols-outlined text-[14px] text-brand-cyan select-none flex items-center justify-center">verified</span>
                      </div>
                      <p className="text-[10px] text-text-dim truncate">{selectedJob.recruiter_title || 'Talent Acquisition Team'}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-[9px] font-bold tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/15 px-2 py-0.5 rounded-full select-none uppercase">
                        Active Now
                      </span>
                    </div>
                  </div>
                  <p className="text-[10px] text-text-dim font-medium mt-1">
                    🔔 {selectedJob.recruiter_name || 'Recruiter'} usually reviews profiles within {selectedJob.response_rate ? '24 hours' : '2 days'}.
                  </p>
                </section>

                {/* Social Proof & Bandwagon Section */}
                <section className="p-4 rounded-xl bg-primary/5 border border-primary/10 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[16px] text-primary">school</span>
                    <span className="text-xs font-bold text-on-surface select-none">Campus Activity</span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant leading-relaxed font-medium">
                    Join <strong className="text-primary font-bold">{selectedJob.active_applicants} students</strong> who applied. 3 verified candidates matching this profile were recently shortlisted at {selectedJob.company_name}.
                  </p>
                </section>
              </div>
              
              {/* Footer Action */}
              <div className="p-8 border-t border-glass-stroke bg-surface-container-lowest/50 backdrop-blur-md">
                <button 
                  onClick={handleApply}
                  disabled={applying}
                  className="w-full primary-gradient text-white font-bold py-4 px-6 rounded-xl text-lg shadow-lg active:scale-[0.98] transition-all hover:brightness-110 disabled:opacity-70 cursor-pointer"
                >
                  {applying ? 'Applying...' : 'Apply Now'}
                </button>
                <p className="text-center text-[10px] text-text-dim mt-4 font-semibold">Your student credentials are 100% verified. No additional files needed.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}
