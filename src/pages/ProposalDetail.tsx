import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { 
  ArrowLeft, 
  Briefcase, 
  Users, 
  Clock, 
  Globe, 
  Lock, 
  CheckCircle2, 
  FileText, 
  MessageSquare,
  Settings,
  ChevronRight,
  Play
} from 'lucide-react';
import { mockProposals } from '../data/mockData';
import { cn } from '../lib/utils';
import { ProposalPhase, Visibility } from '../types';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'opportunityBrief', label: 'Opportunity Brief' },
  { id: 'sow', label: 'SOW / PRD' },
  { id: 'governance', label: 'Governance' },
  { id: 'deliverables', label: 'Deliverables' },
];

const PHASES: ProposalPhase[] = ['Discovery', 'Planning', 'Solutioning', 'Ready'];

export function ProposalDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  
  // In a real app, fetch from API
  const proposal = mockProposals.find(p => p.id === id);
  const [visibility, setVisibility] = useState<Visibility>(proposal?.visibility || 'Private');

  if (!proposal) {
    return <div className="p-8 text-center text-slate-500">Proposal not found.</div>;
  }

  const toggleVisibility = () => {
    setVisibility(prev => prev === 'Shared' ? 'Private' : 'Shared');
  };

  const handleConvert = () => {
    if (proposal.phase === 'Converted') return;
    alert('Proposal successfully converted to a Project!');
    // In a real app, this would call an API and redirect to the project view
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-6 shrink-0">
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
          <button onClick={() => navigate('/proposals')} className="hover:text-slate-900 transition-colors flex items-center gap-1">
            <ArrowLeft size={16} />
            Back to Proposals
          </button>
          <ChevronRight size={14} />
          <span>{proposal.id}</span>
        </div>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{proposal.title}</h1>
            <div className="flex items-center gap-6 mt-3 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-slate-400" />
                <span className="font-medium text-slate-900">{proposal.client}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-slate-400" />
                Last updated {format(new Date(proposal.updatedAt), 'MMM d, yyyy')}
              </div>
              <button 
                onClick={toggleVisibility}
                className={cn(
                  "flex items-center gap-2 px-2.5 py-1 rounded-md border transition-colors",
                  visibility === 'Shared' 
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100" 
                    : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                )}
              >
                {visibility === 'Shared' ? <Globe size={14} /> : <Lock size={14} />}
                {visibility}
              </button>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
              <Settings size={16} />
              Settings
            </button>
            <button 
              onClick={handleConvert}
              disabled={proposal.phase === 'Converted'}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2",
                proposal.phase === 'Converted' 
                  ? "bg-slate-100 text-slate-400 cursor-not-allowed" 
                  : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200"
              )}
            >
              <Play size={16} />
              {proposal.phase === 'Converted' ? 'Converted' : 'Convert to Project'}
            </button>
          </div>
        </div>

        {/* Workflow Progress */}
        <div className="mt-8">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-slate-100 -z-10"></div>
            {PHASES.map((phase, index) => {
              const isActive = proposal.phase === phase;
              const isPast = PHASES.indexOf(proposal.phase) > index;
              
              return (
                <div key={phase} className="flex flex-col items-center gap-2 relative z-10 bg-white px-2">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-colors",
                    isPast ? "bg-indigo-600 border-indigo-600 text-white" :
                    isActive ? "bg-white border-indigo-600 text-indigo-600 ring-4 ring-indigo-50" :
                    "bg-white border-slate-200 text-slate-400"
                  )}>
                    {isPast ? <CheckCircle2 size={16} /> : index + 1}
                  </div>
                  <span className={cn(
                    "text-xs font-medium uppercase tracking-wider",
                    isActive ? "text-indigo-900" : isPast ? "text-slate-700" : "text-slate-400"
                  )}>
                    {phase}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column: Editor/Tabs */}
        <div className="flex-1 flex flex-col border-r border-slate-200 bg-white">
          <div className="flex items-center gap-6 px-8 border-b border-slate-100 shrink-0 overflow-x-auto">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap",
                  activeTab === tab.id
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
          
          <div className="flex-1 overflow-y-auto p-8 bg-slate-50/30">
            {activeTab === 'overview' && (
              <div className="max-w-3xl space-y-8">
                <section>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Proposal Summary</h3>
                  <p className="text-slate-600 leading-relaxed">
                    This proposal aims to address {proposal.client}'s core challenges by leveraging our specialized consulting framework. 
                    Currently in the <strong className="text-indigo-600">{proposal.phase}</strong> phase, the team is actively collaborating 
                    to finalize the necessary documentation before project conversion.
                  </p>
                </section>
                
                <section>
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Assigned Agents</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {proposal.agents.map(agent => (
                      <div key={agent.id} className="flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-xl shadow-sm">
                        <img src={agent.avatar} alt={agent.name} className="w-12 h-12 rounded-full ring-2 ring-slate-50" />
                        <div>
                          <div className="font-semibold text-slate-900">{agent.name}</div>
                          <div className={cn("text-xs font-medium px-2 py-0.5 rounded-md inline-block mt-1", agent.color)}>
                            {agent.role}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            )}
            
            {activeTab !== 'overview' && (
              <div className="max-w-4xl bg-white border border-slate-200 rounded-xl shadow-sm min-h-[600px] flex flex-col">
                <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between rounded-t-xl">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <FileText size={16} className="text-indigo-500" />
                    {TABS.find(t => t.id === activeTab)?.label}
                  </div>
                  <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-md transition-colors">
                    Edit Document
                  </button>
                </div>
                <div className="p-8 prose prose-slate max-w-none prose-headings:font-semibold prose-a:text-indigo-600">
                  <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700">
                    {proposal.documents[activeTab as keyof typeof proposal.documents] || 'No content yet.'}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Activity & Collaboration */}
        <aside className="w-80 bg-slate-50 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-200 bg-white flex items-center gap-2 font-semibold text-slate-900">
            <MessageSquare size={18} className="text-slate-400" />
            Agent Activity
          </div>
          
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              {proposal.activity.map((item, index) => {
                const agent = proposal.agents.find(a => a.id === item.agentId);
                if (!agent) return null;
                
                return (
                  <div key={item.id} className="relative pl-4">
                    {/* Timeline line */}
                    {index !== proposal.activity.length - 1 && (
                      <div className="absolute left-[11px] top-8 bottom-[-24px] w-px bg-slate-200"></div>
                    )}
                    
                    <div className="flex gap-3">
                      <div className="relative z-10 shrink-0 mt-1">
                        <img src={agent.avatar} alt={agent.name} className="w-6 h-6 rounded-full ring-4 ring-slate-50 bg-white" />
                      </div>
                      <div>
                        <div className="text-sm text-slate-900">
                          <span className="font-semibold">{agent.name}</span>{' '}
                          <span className="text-slate-600">{item.action}</span>
                        </div>
                        <div className="text-xs text-slate-400 mt-1">
                          {format(new Date(item.timestamp), 'MMM d, h:mm a')}
                        </div>
                        {item.content && (
                          <div className="mt-2 text-sm text-slate-700 bg-white border border-slate-200 p-3 rounded-lg shadow-sm">
                            {item.content}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div className="p-4 bg-white border-t border-slate-200">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Mention an agent (@) to collaborate..." 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-3 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-600 p-1 hover:bg-indigo-50 rounded-md transition-colors">
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
