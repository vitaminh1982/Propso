import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { 
  ArrowLeft, 
  Briefcase, 
  Clock, 
  CheckCircle2, 
  FileText, 
  MessageSquare,
  Settings,
  ChevronRight,
  AlertCircle,
  LayoutTemplate,
  KanbanSquare,
  Users,
  Send,
  FileCode2,
  ListTodo
} from 'lucide-react';
import { mockProjects } from '../data/mockData';
import { cn } from '../lib/utils';
import { AgentRole } from '../types';

const TABS = [
  { id: 'blueprints', label: 'Blueprints', icon: LayoutTemplate },
  { id: 'orchestration', label: 'Orchestration', icon: KanbanSquare },
  { id: 'agentHub', label: 'Agent Hub', icon: Users },
];

export function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('blueprints');
  const [activeRole, setActiveRole] = useState<AgentRole>('PM');
  
  const project = mockProjects.find(p => p.id === id);

  if (!project) {
    return <div className="p-8 text-center text-slate-500">Project not found.</div>;
  }

  return (
    <div className="flex flex-col h-full bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-6 shrink-0 z-10">
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
          <button onClick={() => navigate('/projects')} className="hover:text-slate-900 transition-colors flex items-center gap-1">
            <ArrowLeft size={16} />
            Back to Projects
          </button>
          <ChevronRight size={14} />
          <span>{project.id}</span>
        </div>
        
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-slate-900 tracking-tight">{project.title}</h1>
              <span className={cn(
                "px-2.5 py-1 rounded-md text-xs font-semibold border",
                project.track === 'Enterprise' ? "bg-purple-50 text-purple-700 border-purple-200" : "bg-emerald-50 text-emerald-700 border-emerald-200"
              )}>
                {project.track} Track
              </span>
            </div>
            <div className="flex items-center gap-6 mt-3 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-slate-400" />
                <span className="font-medium text-slate-900">{project.client}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={16} className="text-slate-400" />
                Updated {format(new Date(project.updatedAt), 'MMM d, yyyy')}
              </div>
              <div className="flex items-center gap-2">
                <div className="w-32 bg-slate-200 rounded-full h-2">
                  <div 
                    className="bg-indigo-600 h-2 rounded-full" 
                    style={{ width: `${project.progress}%` }}
                  ></div>
                </div>
                <span className="text-xs font-medium text-slate-600">{project.progress}%</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {project.decisionGate.status === 'Pending' && (
              <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg text-sm mr-4">
                <AlertCircle size={16} className="text-amber-600" />
                <span className="font-medium">Gate: {project.decisionGate.name}</span>
                <button className="ml-2 px-2 py-1 bg-amber-600 text-white rounded text-xs hover:bg-amber-700 transition-colors">
                  Review
                </button>
              </div>
            )}
            <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm flex items-center gap-2">
              <Settings size={16} />
              Settings
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Column: Navigation & Content */}
        <div className="flex-1 flex flex-col border-r border-slate-200 bg-white">
          <div className="flex items-center gap-1 px-4 pt-4 border-b border-slate-200 shrink-0 bg-slate-50/50">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors rounded-t-lg",
                    activeTab === tab.id
                      ? "border-indigo-600 text-indigo-700 bg-white"
                      : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                  )}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 bg-slate-50/30">
            {activeTab === 'blueprints' && <BlueprintsTab project={project} />}
            {activeTab === 'orchestration' && <OrchestrationTab project={project} />}
            {activeTab === 'agentHub' && (
              <AgentHubTab 
                project={project} 
                activeRole={activeRole} 
                setActiveRole={setActiveRole} 
              />
            )}
          </div>
        </div>

        {/* Right Column: Project Chat */}
        <aside className="w-80 bg-white flex flex-col shrink-0 border-l border-slate-200">
          <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center gap-2 font-semibold text-slate-900">
            <MessageSquare size={18} className="text-indigo-600" />
            Project Chat
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            <div className="flex gap-3">
              <img src={project.agents.find(a => a.role === 'PM')?.avatar} className="w-8 h-8 rounded-full" alt="PM" />
              <div>
                <div className="text-xs font-semibold text-slate-900">Taylor (PM) <span className="text-slate-400 font-normal">10:00 AM</span></div>
                <div className="text-sm text-slate-700 bg-slate-100 p-2.5 rounded-lg rounded-tl-none mt-1">
                  Team, let's focus on finalizing the SOW today. @Alex, how's the As-Is assessment coming along?
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <img src={project.agents.find(a => a.role === 'BA')?.avatar} className="w-8 h-8 rounded-full" alt="BA" />
              <div>
                <div className="text-xs font-semibold text-slate-900">Alex (BA) <span className="text-slate-400 font-normal">10:15 AM</span></div>
                <div className="text-sm text-slate-700 bg-indigo-50 border border-indigo-100 p-2.5 rounded-lg rounded-tl-none mt-1">
                  I've completed the initial draft. Sharding the document now so the PMO agent can review the requirements section.
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-4 border-t border-slate-200 bg-slate-50">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Message the team..." 
                className="w-full bg-white border border-slate-300 rounded-lg pl-3 pr-10 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all shadow-sm"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 text-indigo-600 p-1.5 hover:bg-indigo-50 rounded-md transition-colors">
                <Send size={16} />
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function BlueprintsTab({ project }: { project: any }) {
  const blueprints = [
    { id: 'projectBrief', title: 'Project Brief', owner: 'BA & IE', content: project.blueprints.projectBrief, icon: FileText },
    { id: 'sow', title: 'Product Requirements / SOW', owner: 'PM & PMO', content: project.blueprints.sow, icon: ListTodo },
    { id: 'solutionDesign', title: 'Solution Design & Arch', owner: 'IE & CS', content: project.blueprints.solutionDesign, icon: FileCode2 },
    { id: 'deliverablesCatalog', title: 'Deliverables Catalog', owner: 'PMO', content: project.blueprints.deliverablesCatalog, icon: CheckCircle2 },
  ];

  return (
    <div className="grid grid-cols-2 gap-6">
      {blueprints.map(bp => {
        const Icon = bp.icon;
        return (
          <div key={bp.id} className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col h-[400px]">
            <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-t-xl">
              <div className="flex items-center gap-2">
                <Icon size={18} className="text-indigo-600" />
                <h3 className="font-semibold text-slate-900">{bp.title}</h3>
              </div>
              <span className="text-xs font-medium text-slate-500 bg-slate-200/50 px-2 py-1 rounded-md">
                {bp.owner}
              </span>
            </div>
            <div className="p-6 flex-1 overflow-y-auto prose prose-sm prose-slate max-w-none">
              <pre className="whitespace-pre-wrap font-sans text-slate-700">{bp.content}</pre>
            </div>
            <div className="p-3 border-t border-slate-100 bg-slate-50 rounded-b-xl flex justify-end">
              <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700 transition-colors">
                Edit Blueprint
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function OrchestrationTab({ project }: { project: any }) {
  return (
    <div className="space-y-8">
      {/* Context Engineering & Sharding */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
          <LayoutTemplate size={20} className="text-indigo-600" />
          Context Engineering & Document Sharding
        </h3>
        <p className="text-sm text-slate-600 mb-4">
          Large documents are automatically sharded into contextual pieces for specialized agents.
        </p>
        <div className="grid grid-cols-3 gap-4">
          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="text-sm font-semibold text-slate-900 mb-1">Business Context</div>
            <div className="text-xs text-slate-500 mb-3">Loaded by BA, PM</div>
            <div className="w-full bg-slate-200 rounded-full h-1.5"><div className="bg-emerald-500 h-1.5 rounded-full w-full"></div></div>
          </div>
          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="text-sm font-semibold text-slate-900 mb-1">Technical Requirements</div>
            <div className="text-xs text-slate-500 mb-3">Loaded by CS, IE</div>
            <div className="w-full bg-slate-200 rounded-full h-1.5"><div className="bg-emerald-500 h-1.5 rounded-full w-3/4"></div></div>
          </div>
          <div className="border border-slate-200 rounded-lg p-4 bg-slate-50">
            <div className="text-sm font-semibold text-slate-900 mb-1">Governance Rules</div>
            <div className="text-xs text-slate-500 mb-3">Loaded by PMO</div>
            <div className="w-full bg-slate-200 rounded-full h-1.5"><div className="bg-emerald-500 h-1.5 rounded-full w-1/2"></div></div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-6">
        {/* Tasks */}
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col h-[400px]">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-t-xl">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <ListTodo size={18} className="text-indigo-600" />
              Active Tasks
            </h3>
            <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700">Add Task</button>
          </div>
          <div className="p-0 flex-1 overflow-y-auto">
            <ul className="divide-y divide-slate-100">
              {project.tasks.map((task: any) => {
                const agent = project.agents.find((a: any) => a.id === task.assigneeId);
                return (
                  <li key={task.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-slate-900">{task.title}</div>
                      <div className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider",
                          task.status === 'Done' ? "bg-emerald-100 text-emerald-700" :
                          task.status === 'In Progress' ? "bg-blue-100 text-blue-700" :
                          task.status === 'Review' ? "bg-purple-100 text-purple-700" :
                          "bg-slate-100 text-slate-700"
                        )}>{task.status}</span>
                        <span>Due {format(new Date(task.dueDate), 'MMM d')}</span>
                      </div>
                    </div>
                    {agent && <img src={agent.avatar} alt={agent.name} className="w-8 h-8 rounded-full ring-2 ring-slate-100" title={agent.name} />}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Deliverables */}
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm flex flex-col h-[400px]">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50 rounded-t-xl">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <FileText size={18} className="text-indigo-600" />
              Deliverables
            </h3>
            <button className="text-xs font-medium text-indigo-600 hover:text-indigo-700">Add Deliverable</button>
          </div>
          <div className="p-0 flex-1 overflow-y-auto">
            <ul className="divide-y divide-slate-100">
              {project.deliverables.map((del: any) => {
                const agent = project.agents.find((a: any) => a.id === del.ownerId);
                return (
                  <li key={del.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                    <div>
                      <div className="text-sm font-medium text-slate-900">{del.title}</div>
                      <div className="text-xs text-slate-500 mt-1 flex items-center gap-2">
                        <span className="text-slate-600">{del.type}</span>
                        <span>•</span>
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider",
                          del.status === 'Approved' ? "bg-emerald-100 text-emerald-700" :
                          del.status === 'Review' ? "bg-amber-100 text-amber-700" :
                          "bg-slate-100 text-slate-700"
                        )}>{del.status}</span>
                      </div>
                    </div>
                    {agent && <div className="text-xs font-medium text-slate-500">{agent.role}</div>}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

function AgentHubTab({ project, activeRole, setActiveRole }: { project: any, activeRole: AgentRole, setActiveRole: (r: AgentRole) => void }) {
  const roles: { role: AgentRole, label: string, desc: string }[] = [
    { role: 'PM', label: 'Project Manager', desc: 'Sprint orchestration & work package selection' },
    { role: 'BA', label: 'Business Analyst', desc: '"As-Is" assessment & "To-Be" discovery' },
    { role: 'DA', label: 'Data Analyst', desc: 'Data import & discovery interfaces' },
    { role: 'IE', label: 'Industry Expert', desc: 'Best practices validation & knowledge capture' },
    { role: 'PMO', label: 'PMO Analyst', desc: 'Documentation & quality standards' },
    { role: 'CS', label: 'Consulting Strategist', desc: 'Solution architecture & design' },
  ];

  return (
    <div className="flex gap-6 h-full">
      {/* Role Selector */}
      <div className="w-64 shrink-0 flex flex-col gap-2">
        {roles.map(r => {
          const isActive = activeRole === r.role;
          const agent = project.agents.find((a: any) => a.role === r.role);
          
          return (
            <button
              key={r.role}
              onClick={() => setActiveRole(r.role)}
              className={cn(
                "text-left p-3 rounded-xl border transition-all",
                isActive 
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-200" 
                  : "bg-white border-slate-200 text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/50"
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-semibold">{r.label}</span>
                {agent && (
                  <img src={agent.avatar} alt={agent.name} className="w-6 h-6 rounded-full bg-white/20" />
                )}
              </div>
              <div className={cn("text-xs", isActive ? "text-indigo-100" : "text-slate-500")}>
                {r.desc}
              </div>
            </button>
          );
        })}
      </div>

      {/* Role Dashboard */}
      <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm p-6 flex flex-col">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{roles.find(r => r.role === activeRole)?.label} Dashboard</h2>
            <p className="text-sm text-slate-500 mt-1">Specialized interface for {activeRole} tasks and context.</p>
          </div>
          <button className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-md text-sm font-medium hover:bg-indigo-100 transition-colors">
            Run Elicitation Scenario
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          {activeRole === 'PM' && (
            <div className="space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h4 className="font-semibold text-slate-900 mb-2">Sprint Orchestrator</h4>
                <p className="text-sm text-slate-600 mb-4">Manage work packages and assign tasks to specialized agents.</p>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium shadow-sm">Create Epic</button>
                  <button className="px-3 py-1.5 bg-white border border-slate-300 rounded text-sm font-medium shadow-sm">Assign Resources</button>
                </div>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <h4 className="font-semibold text-amber-900 mb-2 flex items-center gap-2"><AlertCircle size={16}/> Decision Gate Validation</h4>
                <p className="text-sm text-amber-800 mb-3">The "Phase 1 Architecture Approval" gate requires Partner sign-off before proceeding to Execution.</p>
                <button className="px-3 py-1.5 bg-amber-600 text-white rounded text-sm font-medium shadow-sm hover:bg-amber-700">Request Approval</button>
              </div>
            </div>
          )}
          
          {activeRole === 'BA' && (
            <div className="space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h4 className="font-semibold text-slate-900 mb-2">"As-Is" Assessment Tool</h4>
                <p className="text-sm text-slate-600 mb-4">Analyze current state documents and extract pain points.</p>
                <textarea className="w-full h-32 p-3 text-sm border border-slate-300 rounded-md focus:ring-2 focus:ring-indigo-500" placeholder="Paste client documentation here for analysis..."></textarea>
                <button className="mt-3 px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium shadow-sm hover:bg-indigo-700">Run Analysis</button>
              </div>
            </div>
          )}

          {activeRole === 'DA' && (
            <div className="space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h4 className="font-semibold text-slate-900 mb-2">Data Import & Discovery</h4>
                <p className="text-sm text-slate-600 mb-4">Connect to client data sources and run automated discovery scripts.</p>
                <div className="border border-dashed border-slate-300 rounded-lg p-8 text-center bg-white">
                  <div className="text-sm text-slate-500 mb-2">Drag and drop CSV/Excel files or connect a database.</div>
                  <button className="px-4 py-2 bg-white border border-slate-300 rounded-md text-sm font-medium shadow-sm hover:bg-slate-50">Upload Data</button>
                </div>
              </div>
            </div>
          )}

          {activeRole === 'IE' && (
            <div className="space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h4 className="font-semibold text-slate-900 mb-2">Best Practices Validation</h4>
                <p className="text-sm text-slate-600 mb-4">Compare current solution design against industry standards.</p>
                <div className="bg-white border border-slate-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">Architecture Review</span>
                    <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded">95% Aligned</span>
                  </div>
                  <p className="text-xs text-slate-500">The proposed microservices architecture aligns with standard cloud-native patterns. Minor deviation in caching strategy noted.</p>
                </div>
              </div>
            </div>
          )}

          {activeRole === 'PMO' && (
            <div className="space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h4 className="font-semibold text-slate-900 mb-2">Documentation & Quality Standards</h4>
                <p className="text-sm text-slate-600 mb-4">Monitor project documentation for compliance with CDCE framework.</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between bg-white p-3 rounded border border-slate-200">
                    <span className="text-sm text-slate-700">Project Brief Quality</span>
                    <CheckCircle2 size={16} className="text-emerald-500" />
                  </div>
                  <div className="flex items-center justify-between bg-white p-3 rounded border border-slate-200">
                    <span className="text-sm text-slate-700">SOW Completeness</span>
                    <AlertCircle size={16} className="text-amber-500" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeRole === 'CS' && (
            <div className="space-y-6">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
                <h4 className="font-semibold text-slate-900 mb-2">Solution Architecture & Design</h4>
                <p className="text-sm text-slate-600 mb-4">Design the "To-Be" state and map out the technical transformation.</p>
                <div className="aspect-video bg-slate-800 rounded-lg flex items-center justify-center text-slate-400 border border-slate-700">
                  Interactive Architecture Diagram Canvas
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
