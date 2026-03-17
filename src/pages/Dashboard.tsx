import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Briefcase, Clock, AlertCircle, ArrowRight, Activity, CheckCircle2 } from 'lucide-react';
import { mockProposals, mockProjects } from '../data/mockData';
import { format } from 'date-fns';
import { cn } from '../lib/utils';
import { ProposalPhase, ProjectStatus } from '../types';

export function Dashboard() {
  const activeProposals = mockProposals.filter(p => p.phase !== 'Converted');
  const activeProjects = mockProjects.filter(p => p.status !== 'Closure');
  
  const pendingGates = mockProjects.filter(p => p.decisionGate.status === 'Pending');

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Overview of your consulting engagements and AI agent activities.</p>
      </div>

      {/* Metrics Overview */}
      <div className="grid grid-cols-4 gap-6">
        <MetricCard 
          title="Active Proposals" 
          value={activeProposals.length} 
          icon={FileText} 
          trend="+2 this week" 
          color="text-blue-600" 
          bg="bg-blue-50" 
        />
        <MetricCard 
          title="Ongoing Projects" 
          value={activeProjects.length} 
          icon={Briefcase} 
          trend="On track" 
          color="text-indigo-600" 
          bg="bg-indigo-50" 
        />
        <MetricCard 
          title="Pending Approvals" 
          value={pendingGates.length} 
          icon={AlertCircle} 
          trend="Requires attention" 
          color="text-amber-600" 
          bg="bg-amber-50" 
        />
        <MetricCard 
          title="Agent Actions" 
          value="124" 
          icon={Activity} 
          trend="Last 24 hours" 
          color="text-emerald-600" 
          bg="bg-emerald-50" 
        />
      </div>

      <div className="grid grid-cols-2 gap-8">
        {/* Recent Proposals */}
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col h-[400px]">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <FileText size={20} className="text-blue-600" />
              Recent Proposals
            </h2>
            <Link to="/proposals" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="flex-1 overflow-y-auto p-0">
            <ul className="divide-y divide-slate-100">
              {activeProposals.slice(0, 4).map(proposal => (
                <li key={proposal.id} className="p-5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <Link to={`/proposals/${proposal.id}`} className="font-semibold text-slate-900 hover:text-indigo-600 transition-colors">
                        {proposal.title}
                      </Link>
                      <div className="text-sm text-slate-500 mt-1">{proposal.client}</div>
                    </div>
                    <PhaseBadge phase={proposal.phase} />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex -space-x-2">
                      {proposal.agents.map(agent => (
                        <img key={agent.id} src={agent.avatar} alt={agent.name} className="w-6 h-6 rounded-full ring-2 ring-white" title={agent.name} />
                      ))}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      Updated {format(new Date(proposal.updatedAt), 'MMM d')}
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Active Projects */}
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col h-[400px]">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <Briefcase size={20} className="text-indigo-600" />
              Active Projects
            </h2>
            <Link to="/projects" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          <div className="flex-1 overflow-y-auto p-0">
            <ul className="divide-y divide-slate-100">
              {activeProjects.slice(0, 4).map(project => (
                <li key={project.id} className="p-5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div>
                      <Link to={`/projects/${project.id}`} className="font-semibold text-slate-900 hover:text-indigo-600 transition-colors">
                        {project.title}
                      </Link>
                      <div className="text-sm text-slate-500 mt-1">{project.client}</div>
                    </div>
                    <StatusBadge status={project.status} />
                  </div>
                  
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="font-medium text-slate-700">Progress</span>
                      <span className="text-slate-500">{project.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5">
                      <div className="bg-indigo-600 h-1.5 rounded-full" style={{ width: `${project.progress}%` }}></div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                    <div className="flex -space-x-2">
                      {project.agents.map(agent => (
                        <img key={agent.id} src={agent.avatar} alt={agent.name} className="w-6 h-6 rounded-full ring-2 ring-white" title={agent.name} />
                      ))}
                    </div>
                    {project.decisionGate.status === 'Pending' && (
                      <div className="flex items-center gap-1 text-amber-600 font-medium bg-amber-50 px-2 py-1 rounded">
                        <AlertCircle size={12} />
                        Gate Pending
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

function MetricCard({ title, value, icon: Icon, trend, color, bg }: any) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", bg, color)}>
          <Icon size={20} />
        </div>
        <span className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-md">{trend}</span>
      </div>
      <div>
        <div className="text-3xl font-bold text-slate-900">{value}</div>
        <div className="text-sm font-medium text-slate-500 mt-1">{title}</div>
      </div>
    </div>
  );
}

function PhaseBadge({ phase }: { phase: ProposalPhase }) {
  const styles: Record<ProposalPhase, string> = {
    Discovery: "bg-blue-50 text-blue-700 ring-blue-600/20",
    Planning: "bg-amber-50 text-amber-700 ring-amber-600/20",
    Solutioning: "bg-purple-50 text-purple-700 ring-purple-600/20",
    Ready: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    Converted: "bg-slate-100 text-slate-700 ring-slate-600/20",
  };

  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset", styles[phase])}>
      {phase}
    </span>
  );
}

function StatusBadge({ status }: { status: ProjectStatus }) {
  const styles: Record<ProjectStatus, string> = {
    Initiation: "bg-blue-50 text-blue-700 ring-blue-600/20",
    Planning: "bg-amber-50 text-amber-700 ring-amber-600/20",
    Execution: "bg-indigo-50 text-indigo-700 ring-indigo-600/20",
    Monitoring: "bg-orange-50 text-orange-700 ring-orange-600/20",
    Closure: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  };

  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ring-1 ring-inset", styles[status])}>
      {status}
    </span>
  );
}
