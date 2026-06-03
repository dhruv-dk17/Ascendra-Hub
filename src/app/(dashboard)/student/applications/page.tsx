'use client';

import React from 'react';
import { Briefcase, Calendar, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

interface ApplicationItemProps {
  company: string;
  role: string;
  appliedDate: string;
  stipend: string;
  status: 'Shortlisted' | 'Under Review' | 'Pending';
}

function ApplicationItem({ company, role, appliedDate, stipend, status }: ApplicationItemProps) {
  const getStatusStyle = () => {
    switch (status) {
      case 'Shortlisted':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Under Review':
        return 'bg-brand-cyan/10 text-brand-cyan-light border-brand-cyan/20';
      case 'Pending':
      default:
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'Shortlisted':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case 'Under Review':
        return <Clock className="w-4 h-4 text-brand-cyan-light" />;
      case 'Pending':
      default:
        return <AlertCircle className="w-4 h-4 text-amber-400" />;
    }
  };

  return (
    <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex gap-4 items-start">
        <div className="w-12 h-12 rounded-xl bg-navy-900 border border-white/5 flex items-center justify-center font-bold text-brand-indigo-light text-base shrink-0">
          {company[0]}
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-white group-hover:text-brand-indigo-light transition-colors">
            {role}
          </h3>
          <p className="text-xs text-navy-400">{company}</p>
          <div className="flex items-center gap-3 text-xs text-navy-400 pt-1">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              Applied {appliedDate}
            </span>
            <span>•</span>
            <span className="text-white/80 font-medium">{stipend}</span>
          </div>
        </div>
      </div>

      <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10px] font-bold tracking-wider uppercase select-none w-fit self-end md:self-auto ${getStatusStyle()}`}>
        {getStatusIcon()}
        <span>{status}</span>
      </div>
    </div>
  );
}

export default function ApplicationsPage() {
  const applications: ApplicationItemProps[] = [
    {
      company: 'Stripe',
      role: 'Frontend Engineer Intern',
      appliedDate: '2 days ago',
      stipend: '₹45,000 / month',
      status: 'Shortlisted',
    },
    {
      company: 'Figma',
      role: 'Product Design Intern',
      appliedDate: '1 week ago',
      stipend: '₹40,000 / month',
      status: 'Under Review',
    },
    {
      company: 'Linear',
      role: 'Full-Stack Software Engineer Intern',
      appliedDate: '2 weeks ago',
      stipend: '₹55,000 / month',
      status: 'Pending',
    }
  ];

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2.5">
          <Briefcase className="w-5 h-5 text-brand-indigo" />
          My Applications
        </h1>
        <p className="text-xs text-navy-400 mt-1">Track the progress of your submitted internship profiles</p>
      </div>

      <div className="space-y-4">
        {applications.map((app, index) => (
          <ApplicationItem key={index} {...app} />
        ))}
      </div>
    </div>
  );
}
