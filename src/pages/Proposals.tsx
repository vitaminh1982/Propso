import React from 'react';
import { Link } from 'react-router-dom';
import { Plus, Filter, MoreVertical, Clock, Users } from 'lucide-react';
import { format } from 'date-fns';
import { mockProposals } from '../data/mockData';
import { cn } from '../lib/utils';
import { ProposalPhase } from '../types';

export function Proposals() {
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Proposals</h1>
          <p className="text-sm text-slate-500 mt-1">Manage and orchestrate pre-project engagements.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
            <Filter size={16} />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
            <Plus size={16} />
            New Proposal
          </button>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-medium">
            <tr>
              <th className="px-6 py-4">Proposal Name</th>
              <th className="px-6 py-4">Client</th>
              <th className="px-6 py-4">Phase</th>
              <th className="px-6 py-4">Visibility</th>
              <th className="px-6 py-4">Agents</th>
              <th className="px-6 py-4">Last Updated</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {mockProposals.map((proposal) => (
              <tr key={proposal.id} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-4">
                  <Link to={`/proposals/${proposal.id}`} className="font-semibold text-slate-900 hover:text-indigo-600 transition-colors">
                    {proposal.title}
                  </Link>
                  <div className="text-xs text-slate-500 mt-0.5">{proposal.id}</div>
                </td>
                <td className="px-6 py-4 text-slate-700">{proposal.client}</td>
                <td className="px-6 py-4">
                  <PhaseBadge phase={proposal.phase} />
                </td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "inline-flex items-center px-2 py-1 rounded-md text-xs font-medium",
                    proposal.visibility === 'Shared' ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-700"
                  )}>
                    {proposal.visibility}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex -space-x-2 overflow-hidden">
                    {proposal.agents.map((agent) => (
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
                <td className="px-6 py-4 text-slate-500 flex items-center gap-2">
                  <Clock size={14} />
                  {format(new Date(proposal.updatedAt), 'MMM d, yyyy')}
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
