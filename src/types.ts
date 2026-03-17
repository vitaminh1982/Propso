export type ProposalPhase = 'Discovery' | 'Planning' | 'Solutioning' | 'Ready' | 'Converted';
export type Visibility = 'Private' | 'Shared';

export type AgentRole = 'BA' | 'DA' | 'IE' | 'PM' | 'PMO' | 'CS';

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  avatar: string;
  color: string;
}

export interface Proposal {
  id: string;
  title: string;
  client: string;
  phase: ProposalPhase;
  visibility: Visibility;
  createdAt: string;
  updatedAt: string;
  agents: Agent[];
  documents: {
    opportunityBrief: string;
    sow: string;
    governance: string;
    deliverables: string;
  };
  activity: ActivityItem[];
}

export type ProjectTrack = 'Quick Flow' | 'Enterprise';
export type ProjectStatus = 'Initiation' | 'Planning' | 'Execution' | 'Monitoring' | 'Closure';

export interface ProjectTask {
  id: string;
  title: string;
  assigneeId: string;
  status: 'Todo' | 'In Progress' | 'Review' | 'Done';
  dueDate: string;
}

export interface ProjectDeliverable {
  id: string;
  title: string;
  type: string;
  status: 'Draft' | 'Review' | 'Approved';
  ownerId: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  title: string;
  client: string;
  track: ProjectTrack;
  status: ProjectStatus;
  progress: number;
  createdAt: string;
  updatedAt: string;
  agents: Agent[];
  blueprints: {
    projectBrief: string;
    sow: string;
    solutionDesign: string;
    deliverablesCatalog: string;
  };
  decisionGate: {
    name: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    approver?: string;
  };
  tasks: ProjectTask[];
  deliverables: ProjectDeliverable[];
}

export interface ActivityItem {
  id: string;
  agentId: string;
  action: string;
  timestamp: string;
  content?: string;
}
