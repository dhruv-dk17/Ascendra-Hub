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
        return 'bg-brand-orange/10 text-brand-orange border-brand-orange/20';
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
        return <AlertCircle className="w-4 h-4 text-brand-orange" />;
    }
  };

  return (
    <div className="p-5 rounded-2xl glass-panel relative overflow-hidden group flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="flex gap-4 items-start">
        <div className="w-12 h-12 rounded-xl bg-surface-container-low border border-outline-variant/30 flex items-center justify-center font-heading font-bold text-brand-indigo-light text-base shrink-0 select-none">
          {company[0]}
        </div>
        <div className="space-y-1">
          <h3 className="text-sm font-bold text-on-surface group-hover:text-brand-indigo-light transition-colors tracking-tight">
            {role}
          </h3>
          <p className="text-xs text-text-dim">{company}</p>
          <div className="flex items-center gap-3 text-[10px] font-mono-data text-text-dim pt-1 uppercase tracking-wider">
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              Applied {appliedDate}
            </span>
            <span>•</span>
            <span className="text-on-surface-variant/85">{stipend}</span>
          </div>
        </div>
      </div>

      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[9px] font-mono-data tracking-wider uppercase select-none w-fit self-end md:self-auto ${getStatusStyle()}`}>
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
        <h1 className="text-xl font-bold tracking-tight text-on-surface flex items-center gap-2.5 select-none">
          <Briefcase className="w-5 h-5 text-brand-indigo" />
          My Applications
        </h1>
        <p className="text-xs text-text-dim mt-1">Track the progress of your submitted internship profiles</p>
      </div>

      <div className="space-y-4">
        {applications.map((app, index) => (
          <ApplicationItem key={index} {...app} />
        ))}
      </div>
    </div>
  );
}
