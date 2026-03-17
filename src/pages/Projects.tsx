import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Filter, MoreVertical, Clock, Activity } from 'lucide-react';
import { format } from 'date-fns';
import { mockProjects } from '../data/mockData';
import { cn } from '../lib/utils';
import { ProjectStatus, ProjectTrack } from '../types';

export function Projects() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Projects</h1>
          <p className="text-sm text-slate-500 mt-1">Orchestrate active consulting engagements with AI agents.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
            <Filter size={16} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
            <Plus size={16} />
            New Project
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-4">Project Name</th>
              <th className="px-6 py-4">Client</th>
              <th className="px-6 py-4">Track</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Progress</th>
              <th className="px-6 py-4">Agents</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockProjects.map((project) => (
              <tr key={project.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <Link to={`/projects/${project.id}`} className="font-semibold text-slate-900 hover:text-indigo-600 transition-colors">
                    {project.title}
                  </Link>
                  <div className="text-xs text-slate-500 mt-0.5">{project.id}</div>
                </td>
                <td className="px-6 py-4 text-slate-700">{project.client}</td>
                <td className="px-6 py-4">
                  <TrackBadge track={project.track} />
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={project.status} />
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-full bg-slate-200 rounded-full h-2 max-w-[100px]">
                      <div 
                        className="bg-indigo-600 h-2 rounded-full" 
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-medium text-slate-600">{project.progress}%</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex -space-x-2 overflow-hidden">
                    {project.agents.map((agent) => (
                      <img
                        key={agent.id}
                        className="inline-block h-8 w-8 rounded-full ring-2 ring-white"
                        src={agent.avatar}
                        alt={agent.name}
                        title={agent.name}
                      />
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100 transition-colors">
                    <MoreVertical size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TrackBadge({ track }: { track: ProjectTrack }) {
  return (
    <span className={cn(
      "inline-flex items-center px-2 py-1 rounded-md text-xs font-medium",
      track === 'Enterprise' ? "bg-purple-50 text-purple-700 border border-purple-200" : "bg-emerald-50 text-emerald-700 border border-emerald-200"
    )}>
      {track}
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
