'use client';

import React, { useState } from 'react';
import { User, Mail, School, GraduationCap, FileText, CheckCircle2, CloudUpload } from 'lucide-react';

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
          <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2.5">
            <User className="w-5 h-5 text-brand-indigo" />
            My Portfolio & Profile
          </h1>
          <p className="text-xs text-navy-400 mt-1">Manage your details, skills, and resume credentials</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="px-4 py-2 rounded-xl text-xs font-bold border border-white/10 bg-white/5 hover:bg-white/10 transition-all cursor-pointer"
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Card & Resume */}
        <div className="md:col-span-1 space-y-6">
          {/* Avatar Details */}
          <div className="p-6 rounded-2xl glass-panel text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-brand-indigo to-brand-cyan flex items-center justify-center font-bold text-white text-3xl mx-auto border-2 border-white/10 shadow-lg glow-indigo">
              NK
            </div>
            <div>
              <h2 className="text-base font-bold text-white">{profile.fullName}</h2>
              <p className="text-xs text-brand-cyan-light mt-0.5 font-medium">B.Tech Student</p>
            </div>
            <div className="pt-4 border-t border-white/5 space-y-2 text-left">
              <div className="flex items-center gap-2.5 text-xs text-navy-200">
                <Mail className="w-4 h-4 text-brand-indigo shrink-0" />
                <span className="truncate">{profile.email}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-navy-200">
                <School className="w-4 h-4 text-brand-indigo shrink-0" />
                <span className="truncate">{profile.college}</span>
              </div>
            </div>
          </div>

          {/* Resume Upload Container */}
          <div className="p-6 rounded-2xl glass-panel space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Resume PDF
            </h3>
            
            {resumeName ? (
              <div className="p-3 rounded-xl bg-navy-900 border border-white/5 flex items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2 truncate">
                  <FileText className="w-4 h-4 text-brand-cyan shrink-0" />
                  <span className="text-white truncate font-medium">{resumeName}</span>
                </div>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full shrink-0 font-bold">
                  Verified
                </span>
              </div>
            ) : (
              <p className="text-xs text-navy-400">No resume uploaded yet.</p>
            )}

            <label className="flex flex-col items-center justify-center border border-dashed border-white/10 hover:border-brand-indigo/40 rounded-xl p-4 cursor-pointer hover:bg-white/[0.01] transition-all">
              <CloudUpload className="w-6 h-6 text-navy-400 mb-2" />
              <span className="text-xs text-white font-semibold">
                {uploading ? 'Uploading...' : 'Upload New Resume'}
              </span>
              <span className="text-[10px] text-navy-400 mt-1">PDF format only (Max 5MB)</span>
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
                    <label className="text-xs text-navy-400 font-semibold">Full Name</label>
                    <input
                      type="text"
                      value={profile.fullName}
                      onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-navy-900 border border-white/5 focus:border-brand-indigo/50 focus:outline-none text-xs text-white"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-navy-400 font-semibold">Contact Email</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-navy-900 border border-white/5 focus:border-brand-indigo/50 focus:outline-none text-xs text-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-navy-400 font-semibold">College / University</label>
                  <input
                    type="text"
                    value={profile.college}
                    onChange={(e) => setProfile({ ...profile, college: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-navy-900 border border-white/5 focus:border-brand-indigo/50 focus:outline-none text-xs text-white"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-xs text-navy-400 font-semibold">Degree Course</label>
                    <input
                      type="text"
                      value={profile.degree}
                      onChange={(e) => setProfile({ ...profile, degree: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-navy-900 border border-white/5 focus:border-brand-indigo/50 focus:outline-none text-xs text-white"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs text-navy-400 font-semibold">Graduation Year</label>
                    <input
                      type="number"
                      value={profile.gradYear}
                      onChange={(e) => setProfile({ ...profile, gradYear: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-navy-900 border border-white/5 focus:border-brand-indigo/50 focus:outline-none text-xs text-white"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs text-navy-400 font-semibold">Professional Bio</label>
                  <textarea
                    value={profile.bio}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                    rows={4}
                    className="w-full px-3 py-2 rounded-lg bg-navy-900 border border-white/5 focus:border-brand-indigo/50 focus:outline-none text-xs text-white resize-none"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-indigo to-brand-cyan hover:shadow-lg transition-all"
                >
                  Save Profile Changes
                </button>
              </form>
            ) : (
              <div className="space-y-6">
                {/* Bio Block */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light">Bio</h3>
                  <p className="text-xs leading-relaxed text-navy-200">{profile.bio}</p>
                </div>

                {/* College Block */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light">Education Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <p className="text-[10px] text-navy-400 font-medium">Institution</p>
                      <p className="text-xs font-semibold text-white">{profile.college}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] text-navy-400 font-medium">Degree Program</p>
                      <p className="text-xs font-semibold text-white">{profile.degree} (Class of {profile.gradYear})</p>
                    </div>
                  </div>
                </div>

                {/* Skills Block */}
                <div className="space-y-3 pt-4 border-t border-white/5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-brand-cyan-light">Portfolio Skills</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.skills.map((skill, index) => (
                      <span 
                        key={index} 
                        className="text-[10px] font-semibold px-3 py-1 rounded-lg bg-navy-900 border border-white/5 text-navy-200"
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
