'use client';

import React, { useState, useEffect, useTransition } from 'react';
import { 
  Search, 
  MapPin, 
  DollarSign, 
  Calendar, 
  Briefcase, 
  Globe, 
  CheckCircle2, 
  ExternalLink,
  ChevronRight,
  ArrowLeft,
  XCircle,
  Sparkles
} from 'lucide-react';
import { mockInternships, Internship } from '@/lib/db';

export default function StudentFeed() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocationType, setSelectedLocationType] = useState<'All' | 'Remote' | 'Hybrid' | 'Onsite'>('All');
  const [selectedJob, setSelectedJob] = useState<Internship | null>(null);
  
  // Track applied job IDs in component state
  const [appliedJobs, setAppliedJobs] = useState<string[]>([]);
  const [isApplying, setIsApplying] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);

  // Set the first job as selected by default on desktop
  useEffect(() => {
    if (mockInternships.length > 0 && !selectedJob) {
      setSelectedJob(mockInternships[0]);
    }
  }, [selectedJob]);

  // Handle application action
  const handleApply = (jobId: string) => {
    setIsApplying(true);
    setTimeout(() => {
      setIsApplying(false);
      setApplySuccess(true);
      setAppliedJobs(prev => [...prev, jobId]);
      
      // Reset success state after a few seconds
      setTimeout(() => {
        setApplySuccess(false);
      }, 3000);
    }, 1200);
  };

  // Filter internships based on search query and location type
  const filteredJobs = mockInternships.filter(job => {
    const matchesSearch = 
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
      
    const matchesLocation = 
      selectedLocationType === 'All' || 
      job.locationType === selectedLocationType;

    return matchesSearch && matchesLocation;
  });

  return (
    <div className="flex-1 flex flex-col lg:flex-row h-[calc(100vh-4rem)] overflow-hidden">
      {/* Left Column: Search, Filters & Scrollable Job Cards List */}
      <section className="w-full lg:w-[460px] xl:w-[500px] shrink-0 flex flex-col border-r border-white/5 bg-navy-950">
        {/* Search and Filters Header */}
        <div className="p-6 pb-4 border-b border-white/5 space-y-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-cyan" />
              Discover Internships
            </h1>
            <p className="text-xs text-navy-400 mt-1">Find your next career step with top-tier companies</p>
          </div>
          
          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-400" />
            <input
              type="text"
              placeholder="Search title, company, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-900/50 border border-white/5 focus:border-brand-indigo/50 focus:outline-none text-sm placeholder:text-navy-400 text-white transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-navy-400 hover:text-white text-xs px-1.5 py-0.5 rounded hover:bg-white/5"
              >
                Clear
              </button>
            )}
          </div>

          {/* Location Tabs */}
          <div className="flex gap-1.5 p-1 rounded-xl bg-navy-900/40 border border-white/5">
            {(['All', 'Remote', 'Hybrid', 'Onsite'] as const).map((type) => (
              <button
                key={type}
                onClick={() => setSelectedLocationType(type)}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                  selectedLocationType === type
                    ? 'bg-brand-indigo text-white shadow-sm shadow-brand-indigo/30'
                    : 'text-navy-400 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable Job List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3.5">
          {filteredJobs.length === 0 ? (
            <div className="py-12 text-center">
              <XCircle className="w-10 h-10 text-navy-600 mx-auto mb-3" />
              <p className="text-sm font-medium text-navy-400">No internships found</p>
              <p className="text-xs text-navy-400 mt-1">Try adjusting your search filters</p>
            </div>
          ) : (
            filteredJobs.map((job) => {
              const isSelected = selectedJob?.id === job.id;
              const isApplied = appliedJobs.includes(job.id);
              
              return (
                <div
                  key={job.id}
                  onClick={() => setSelectedJob(job)}
                  className={`p-4 rounded-2xl cursor-pointer text-left glass-card relative overflow-hidden group ${
                    isSelected 
                      ? 'border-brand-indigo/50 bg-brand-indigo/5 ring-1 ring-brand-indigo/30' 
                      : ''
                  }`}
                >
                  {/* Subtle hover gradient glow */}
                  <div className="absolute inset-0 bg-gradient-to-r from-brand-indigo/0 via-brand-indigo/0 to-brand-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                  <div className="flex justify-between items-start gap-4 mb-2.5 relative z-10">
                    <div>
                      <span className="text-[10px] font-bold tracking-wider uppercase text-brand-cyan-light px-2 py-0.5 rounded bg-brand-cyan/10 border border-brand-cyan/15">
                        {job.locationType}
                      </span>
                      <h3 className="text-sm font-bold text-white mt-2 group-hover:text-brand-indigo-light transition-colors">
                        {job.title}
                      </h3>
                      <p className="text-xs font-semibold text-navy-200 mt-0.5">{job.companyName}</p>
                    </div>
                    {isApplied && (
                      <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full shrink-0">
                        <CheckCircle2 className="w-3 h-3" />
                        Applied
                      </span>
                    )}
                  </div>

                  {/* Metadata Row */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-navy-400 mb-3.5 relative z-10">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-navy-400" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5 text-brand-cyan-light" />
                      <span className="font-semibold text-white/95">{job.stipend}</span>
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-navy-400" />
                      {job.duration}
                    </span>
                  </div>

                  {/* Skill Badges */}
                  <div className="flex flex-wrap gap-1 relative z-10">
                    {job.skills.slice(0, 3).map((skill, index) => (
                      <span 
                        key={index} 
                        className="text-[10px] px-2 py-0.5 rounded-lg bg-navy-900 border border-white/5 text-navy-200 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                    {job.skills.length > 3 && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-lg bg-navy-900/50 text-navy-400 font-medium">
                        +{job.skills.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* Right Column: High-Fidelity Job Detail Panel (Desktop Split View) */}
      <section className="hidden lg:flex flex-1 flex-col overflow-y-auto bg-navy-900/10 p-8 relative">
        {selectedJob ? (
          <div className="max-w-3xl w-full mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
            {/* Header Glass Card */}
            <div className="p-6 rounded-2xl glass-panel relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-brand-indigo/10 blur-2xl pointer-events-none" />
              
              <div className="flex justify-between items-start gap-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2.5">
                    <span className="text-xs font-bold tracking-wider uppercase text-brand-cyan-light px-2.5 py-0.5 rounded bg-brand-cyan/10 border border-brand-cyan/20">
                      {selectedLocationType === 'All' ? selectedJob.locationType : selectedJob.locationType}
                    </span>
                    <span className="text-xs text-navy-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {selectedJob.duration}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-white tracking-tight">{selectedJob.title}</h2>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-brand-indigo-light">{selectedJob.companyName}</span>
                    <a 
                      href={selectedJob.companyWebsite} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-navy-400 hover:text-white transition-colors flex items-center gap-1 text-xs"
                    >
                      Visit Website
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <p className="text-xs text-navy-400 font-medium">Stipend Details</p>
                  <p className="text-xl font-bold text-brand-cyan-light tracking-tight">{selectedJob.stipend}</p>
                </div>
              </div>

              {/* Action Bar */}
              <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center gap-4">
                <span className="text-xs text-navy-400">
                  Posted on {new Date(selectedJob.createdAt).toLocaleDateString(undefined, {month: 'short', day: 'numeric', year: 'numeric'})}
                </span>

                {appliedJobs.includes(selectedJob.id) ? (
                  <button 
                    disabled 
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 cursor-not-allowed"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Applied
                  </button>
                ) : (
                  <button
                    onClick={() => handleApply(selectedJob.id)}
                    disabled={isApplying}
                    className="px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-brand-indigo to-brand-cyan hover:shadow-lg hover:shadow-brand-indigo/20 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed glow-indigo cursor-pointer"
                  >
                    {isApplying ? 'Applying...' : 'Apply for Internship'}
                  </button>
                )}
              </div>
            </div>

            {/* Success Notification Alert */}
            {applySuccess && (
              <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 flex items-center gap-3 text-sm font-semibold animate-in zoom-in duration-200">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Your application for {selectedJob.title} has been submitted successfully!</span>
              </div>
            )}

            {/* Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Main Description (Left 2 cols) */}
              <div className="md:col-span-2 space-y-6">
                <div className="space-y-2">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-brand-cyan-light">About the Internship</h4>
                  <p className="text-sm leading-relaxed text-navy-200">{selectedJob.description}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-bold uppercase tracking-wider text-brand-cyan-light">Key Responsibilities</h4>
                  <ul className="space-y-2.5">
                    {selectedJob.responsibilities.map((resp, index) => (
                      <li key={index} className="flex gap-3 text-sm text-navy-200 leading-relaxed">
                        <span className="text-brand-indigo mt-1 text-[10px]">■</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Requirements & Skills (Right 1 col) */}
              <div className="space-y-6 p-6 rounded-2xl bg-navy-900/40 border border-white/5 h-fit">
                <div className="space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light">Requirements</h4>
                  <ul className="space-y-2.5 text-xs text-navy-200 leading-relaxed">
                    {selectedJob.requirements.map((req, index) => (
                      <li key={index} className="flex gap-2">
                        <span className="text-brand-cyan mt-1">•</span>
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-white/5 pt-5 space-y-3">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light">Required Skills</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedJob.skills.map((skill, index) => (
                      <span 
                        key={index} 
                        className="text-[10px] font-semibold px-2.5 py-1 rounded-lg bg-navy-900 border border-white/5 text-navy-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <Briefcase className="w-12 h-12 text-navy-600 mb-4" />
            <h3 className="text-base font-bold text-white">No Internship Selected</h3>
            <p className="text-xs text-navy-400 mt-1 max-w-xs">Select an internship card from the left panel to review requirements and apply.</p>
          </div>
        )}
      </section>

      {/* Mobile Detailed Drawer Overlay */}
      {selectedJob && (
        <div className="fixed inset-0 z-45 lg:hidden flex flex-col bg-navy-950 animate-in slide-in-from-right duration-250">
          <header className="flex items-center h-14 px-4 border-b border-white/5 bg-navy-900">
            <button 
              onClick={() => setSelectedJob(null)}
              className="flex items-center gap-1.5 text-xs font-bold text-brand-cyan-light"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Internships
            </button>
          </header>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="space-y-4">
              <span className="text-[10px] font-bold tracking-wider uppercase text-brand-cyan-light px-2 py-0.5 rounded bg-brand-cyan/10 border border-brand-cyan/15">
                {selectedJob.locationType}
              </span>
              <h2 className="text-xl font-bold text-white leading-snug">{selectedJob.title}</h2>
              <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-4">
                <div>
                  <p className="text-sm font-semibold text-brand-indigo-light">{selectedJob.companyName}</p>
                  <p className="text-xs text-navy-400 mt-0.5">{selectedJob.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-navy-400 font-medium">Stipend</p>
                  <p className="text-base font-bold text-brand-cyan-light">{selectedJob.stipend}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light">About the Internship</h4>
              <p className="text-xs leading-relaxed text-navy-200">{selectedJob.description}</p>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light">Key Responsibilities</h4>
              <ul className="space-y-2.5 text-xs text-navy-200">
                {selectedJob.responsibilities.map((resp, index) => (
                  <li key={index} className="flex gap-2.5 leading-relaxed">
                    <span className="text-brand-indigo mt-1">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light">Requirements</h4>
              <ul className="space-y-2.5 text-xs text-navy-200">
                {selectedJob.requirements.map((req, index) => (
                  <li key={index} className="flex gap-2.5 leading-relaxed">
                    <span className="text-brand-cyan mt-1">•</span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light">Required Skills</h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedJob.skills.map((skill, index) => (
                  <span 
                    key={index} 
                    className="text-[10px] font-semibold px-2 py-0.5 rounded bg-navy-900 border border-white/5 text-navy-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-white/5 bg-navy-900/90 backdrop-blur-md">
            {appliedJobs.includes(selectedJob.id) ? (
              <button 
                disabled 
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 cursor-not-allowed"
              >
                <CheckCircle2 className="w-4 h-4" />
                Applied
              </button>
            ) : (
              <button
                onClick={() => handleApply(selectedJob.id)}
                disabled={isApplying}
                className="w-full py-3 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-indigo to-brand-cyan hover:shadow-lg transition-all active:scale-[0.98] disabled:opacity-70"
              >
                {isApplying ? 'Applying...' : 'Apply for Internship'}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
