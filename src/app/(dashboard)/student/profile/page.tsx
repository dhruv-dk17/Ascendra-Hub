'use client';

import React, { useState } from 'react';
import { User, Mail, School, FileText, CloudUpload, BadgeCheck, X, Edit2, CheckCircle2 } from 'lucide-react';

export default function StudentProfile() {
  const [profile, setProfile] = useState({
    fullName: 'Nilaxi K.',
    email: 'nilaxi@iit.edu',
    college: 'Indian Institute of Technology (IIT)',
    degree: 'B.Tech in Computer Science & Engineering',
    gradYear: '2027',
    bio: 'Passionate frontend developer interested in web development, design systems, and building high-fidelity interactive user interfaces.',
    skills: ['React', 'TypeScript', 'TailwindCSS', 'Next.js', 'PostgreSQL', 'Node.js', 'Git']
  });

  const [isEditing, setIsEditing] = useState(false);
  const [resumeName, setResumeName] = useState<string | null>('Nilaxi_Resume_2026.pdf');
  const [uploading, setUploading] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploading(true);
      setTimeout(() => {
        setResumeName(file.name);
        setUploading(false);
      }, 1000);
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-on-surface flex items-center gap-2.5 select-none">
            <User className="w-5 h-5 text-brand-indigo" />
            My Portfolio & Profile
          </h1>
          <p className="text-xs text-text-dim mt-1">Manage your details, skills, and resume credentials</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4 py-2 rounded-xl text-xs font-bold border border-primary/25 bg-primary/5 hover:bg-primary/10 text-primary cursor-pointer transition-all flex items-center gap-1.5"
        >
          {isEditing ? (
            <>
              <X className="w-3.5 h-3.5" />
              Cancel
            </>
          ) : (
            <>
              <Edit2 className="w-3.5 h-3.5" />
              Edit Profile
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card & Resume */}
        <div className="md:col-span-1 space-y-6">
          {/* Avatar Details */}
          <div className="p-6 rounded-2xl glass-panel text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center font-heading font-bold text-white text-3xl mx-auto border-2 border-outline-variant/30 shadow-lg glow-indigo select-none">
              NK
            </div>
            <div>
              <h2 className="text-base font-bold text-on-surface tracking-tight">{profile.fullName}</h2>
              <p className="text-xs text-brand-cyan-light mt-0.5 font-medium">B.Tech Student</p>
            </div>
            <div className="pt-4 border-t border-outline-variant/30 space-y-2 text-left">
              <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                <Mail className="w-4 h-4 text-brand-indigo shrink-0" />
                <span className="truncate">{profile.email}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-on-surface-variant">
                <School className="w-4 h-4 text-brand-indigo shrink-0" />
                <span className="truncate">{profile.college}</span>
              </div>
            </div>
          </div>

          {/* Resume Upload Container */}
          <div className="p-6 rounded-2xl glass-panel space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light flex items-center gap-2 select-none">
              <FileText className="w-4 h-4" />
              Resume PDF
            </h3>
            
            {resumeName ? (
              <div className="p-3 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-between gap-3 text-[10px] font-mono-data">
                <div className="flex items-center gap-2 truncate">
                  <FileText className="w-4 h-4 text-brand-cyan shrink-0" />
                  <span className="text-on-surface truncate font-medium">{resumeName}</span>
                </div>
                <span className="text-[9px] uppercase tracking-wider bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full shrink-0 font-bold">
                  Verified
                </span>
              </div>
            ) : (
              <p className="text-xs text-text-dim">No resume uploaded yet.</p>
            )}

            <label className="flex flex-col items-center justify-center border border-dashed border-outline-variant/30 hover:border-brand-indigo/40 rounded-xl p-4 cursor-pointer hover:bg-on-surface/5 transition-all">
              <CloudUpload className="w-6 h-6 text-text-dim mb-2" />
              <span className="text-xs text-on-surface font-semibold">
                {uploading ? 'Uploading...' : 'Upload New Resume'}
              </span>
              <span className="text-[10px] text-text-dim mt-1 font-mono-data">PDF format (Max 5MB)</span>
              <input 
                type="file" 
                accept=".pdf" 
                onChange={handleResumeChange} 
                className="hidden" 
                disabled={uploading}
              />
            </label>
          </div>
        </div>

        {/* Form Details / Bio */}
        <div className="md:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl glass-panel">
            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs text-text-dim font-semibold">Full Name</label>
                    <input
                      type="text"
                      value={profile.fullName}
                      onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/30 focus:outline-none text-xs text-on-surface input-focus"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-text-dim font-semibold">Contact Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/30 focus:outline-none text-xs text-on-surface input-focus"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-text-dim font-semibold">College / University</label>
                  <input
                    type="text"
                    value={profile.college}
                    onChange={(e) => setProfile({ ...profile, college: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/30 focus:outline-none text-xs text-on-surface input-focus"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-xs text-text-dim font-semibold">Degree Course</label>
                    <input
                      type="text"
                      value={profile.degree}
                      onChange={(e) => setProfile({ ...profile, degree: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/30 focus:outline-none text-xs text-on-surface input-focus"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-text-dim font-semibold">Graduation Year</label>
                    <input
                      type="number"
                      value={profile.gradYear}
                      onChange={(e) => setProfile({ ...profile, gradYear: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/30 focus:outline-none text-xs text-on-surface input-focus font-mono-data"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-text-dim font-semibold">Professional Bio</label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    rows={4}
                    className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/30 focus:outline-none text-xs text-on-surface resize-none input-focus"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-indigo to-brand-cyan hover:shadow-lg cursor-pointer transition-all active:scale-[0.98] glow-indigo flex items-center justify-center gap-1.5"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Save Profile Changes
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                {/* Bio Block */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light select-none">Bio</h3>
                  <p className="text-xs leading-relaxed text-on-surface-variant">{profile.bio}</p>
                </div>

                {/* College Block */}
                <div className="space-y-3 pt-4 border-t border-outline-variant/30">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light select-none">Education Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] text-text-dim font-semibold uppercase tracking-wider">Institution</p>
                      <p className="text-xs font-bold text-on-surface">{profile.college}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-text-dim font-semibold uppercase tracking-wider">Degree Program</p>
                      <p className="text-xs font-bold text-on-surface">{profile.degree}</p>
                      <p className="text-[10px] font-mono-data uppercase tracking-wider text-brand-cyan-light mt-0.5">
                        Class of {profile.gradYear}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Skills Block */}
                <div className="space-y-3 pt-4 border-t border-outline-variant/30">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light select-none">Portfolio Skills</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.skills.map((skill, index) => (
                      <span 
                        key={index} 
                        className="text-[9px] font-mono-data tracking-wider px-3 py-1 rounded-lg bg-surface-container-low border border-outline-variant/30 text-on-surface-variant"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
