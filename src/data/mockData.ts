import { Agent, Proposal, Project } from '../types';

export const agents: Record<string, Agent> = {
  ba1: { id: 'ba1', name: 'Alex (BA)', role: 'BA', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', color: 'bg-blue-100 text-blue-700' },
  da1: { id: 'da1', name: 'Sam (DA)', role: 'DA', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam', color: 'bg-indigo-100 text-indigo-700' },
  ie1: { id: 'ie1', name: 'Jordan (IE)', role: 'IE', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan', color: 'bg-emerald-100 text-emerald-700' },
  pm1: { id: 'pm1', name: 'Taylor (PM)', role: 'PM', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor', color: 'bg-amber-100 text-amber-700' },
  pmo1: { id: 'pmo1', name: 'Casey (PMO)', role: 'PMO', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Casey', color: 'bg-orange-100 text-orange-700' },
  cs1: { id: 'cs1', name: 'Riley (CS)', role: 'CS', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Riley', color: 'bg-purple-100 text-purple-700' },
};

export const mockProposals: Proposal[] = [
  {
    id: 'prop-1001',
    title: 'Enterprise Data Lake Migration',
    client: 'Acme Corp',
    phase: 'Discovery',
    visibility: 'Shared',
    createdAt: '2026-03-10T09:00:00Z',
    updatedAt: '2026-03-16T14:30:00Z',
    agents: [agents.ba1, agents.da1, agents.ie1],
    documents: {
      opportunityBrief: '# Opportunity Brief\n\n**Client:** Acme Corp\n\n**Pain Points:**\n- Siloed data across 5 legacy systems.\n- High latency in reporting (T+2 days).\n- Increasing licensing costs for on-prem storage.\n\n**Strategic Goals:**\n- Unify data into a single cloud-native data lake.\n- Enable near real-time analytics.\n- Reduce TCO by 30% over 3 years.',
      sow: 'Drafting in progress...',
      governance: 'Standard Enterprise Flow',
      deliverables: '- Current State Architecture\n- Future State Architecture\n- Migration Roadmap',
    },
    activity: [
      { id: 'act-1', agentId: 'ba1', action: 'created the Opportunity Brief draft', timestamp: '2026-03-10T09:15:00Z' },
      { id: 'act-2', agentId: 'ie1', action: 'added industry benchmarks to the brief', timestamp: '2026-03-11T10:00:00Z' },
      { id: 'act-3', agentId: 'da1', action: 'analyzed current data volume metrics', timestamp: '2026-03-12T11:30:00Z', content: 'Found ~50TB of active data and 200TB of cold storage.' },
    ]
  },
  {
    id: 'prop-1002',
    title: 'AI-Powered Customer Support',
    client: 'GlobalTech',
    phase: 'Planning',
    visibility: 'Private',
    createdAt: '2026-03-05T10:00:00Z',
    updatedAt: '2026-03-15T16:45:00Z',
    agents: [agents.pm1, agents.pmo1, agents.ba1],
    documents: {
      opportunityBrief: '# Opportunity Brief\n\n**Client:** GlobalTech\n\n**Pain Points:**\n- High support ticket volume.\n- Long resolution times.\n\n**Strategic Goals:**\n- Implement AI chatbot for L1 support.\n- Deflect 40% of tickets.',
      sow: '# Statement of Work\n\n## Scope\n1. Integration of LLM-based chatbot with Zendesk.\n2. Training on historical ticket data.\n3. Deployment to web and mobile channels.\n\n## Timeline\n12 weeks total.',
      governance: 'Agile Delivery (2-week sprints)',
      deliverables: '- AI Chatbot MVP\n- Training Data Pipeline\n- Performance Dashboard',
    },
    activity: [
      { id: 'act-4', agentId: 'pm1', action: 'transitioned proposal to Planning phase', timestamp: '2026-03-14T09:00:00Z' },
      { id: 'act-5', agentId: 'pmo1', action: 'drafted initial SOW timeline', timestamp: '2026-03-15T14:00:00Z' },
    ]
  },
  {
    id: 'prop-1003',
    title: 'Supply Chain Optimization',
    client: 'Logisync',
    phase: 'Solutioning',
    visibility: 'Shared',
    createdAt: '2026-02-20T08:00:00Z',
    updatedAt: '2026-03-17T10:20:00Z',
    agents: [agents.cs1, agents.ie1, agents.pm1],
    documents: {
      opportunityBrief: 'Completed.',
      sow: 'Completed.',
      governance: 'Enterprise Flow with Steering Committee',
      deliverables: 'Completed.',
    },
    activity: [
      { id: 'act-6', agentId: 'cs1', action: 'finalized solution architecture', timestamp: '2026-03-16T15:00:00Z' },
      { id: 'act-7', agentId: 'ie1', action: 'reviewed against industry best practices', timestamp: '2026-03-17T09:00:00Z', content: 'Looks solid. Aligns with standard logistics 4.0 patterns.' },
    ]
  }
];

export const mockProjects: Project[] = [
  {
    id: 'proj-2001',
    title: 'Cloud Infrastructure Modernization',
    client: 'FinServe Inc',
    track: 'Enterprise',
    status: 'Planning',
    progress: 25,
    createdAt: '2026-03-01T08:00:00Z',
    updatedAt: '2026-03-17T09:00:00Z',
    agents: [agents.pm1, agents.ba1, agents.ie1, agents.pmo1, agents.cs1],
    blueprints: {
      projectBrief: '# Project Brief\n\n**Business Case:** Legacy infrastructure is causing 99.5% uptime (target 99.99%) and high maintenance costs.\n**Target Users:** Internal IT, Customer-facing applications.\n**North Star:** A fully resilient, multi-region cloud architecture with automated failover and 40% reduced operational overhead.',
      sow: '# SOW / PRD\n\n**Epics:**\n1. Infrastructure as Code (IaC) Setup\n2. Database Migration\n3. Application Containerization\n4. Security & Compliance Audit\n\n**User Stories:**\n- As a DevOps engineer, I want to deploy environments using Terraform so that deployments are repeatable.',
      solutionDesign: '# Solution Design\n\n**Tech Stack:** AWS (EKS, RDS, Route53), Terraform, Datadog.\n**To-Be State:** Microservices architecture deployed on Kubernetes across 3 availability zones.',
      deliverablesCatalog: '1. Architecture Document (Draft)\n2. Terraform Scripts (Not Started)\n3. Migration Runbook (Not Started)',
    },
    decisionGate: {
      name: 'Phase 1 Architecture Approval',
      status: 'Pending',
      approver: 'Client CTO',
    },
    tasks: [
      { id: 't1', title: 'Draft initial IaC templates', assigneeId: 'cs1', status: 'In Progress', dueDate: '2026-03-20' },
      { id: 't2', title: 'Review compliance requirements', assigneeId: 'ie1', status: 'Done', dueDate: '2026-03-15' },
      { id: 't3', title: 'Finalize SOW document', assigneeId: 'pm1', status: 'Review', dueDate: '2026-03-18' },
    ],
    deliverables: [
      { id: 'd1', title: 'Current State Assessment', type: 'Document', status: 'Approved', ownerId: 'ba1', updatedAt: '2026-03-10T10:00:00Z' },
      { id: 'd2', title: 'Future State Architecture', type: 'Diagram', status: 'Review', ownerId: 'cs1', updatedAt: '2026-03-16T14:00:00Z' },
    ]
  },
  {
    id: 'proj-2002',
    title: 'Customer Portal Redesign',
    client: 'RetailMax',
    track: 'Quick Flow',
    status: 'Execution',
    progress: 60,
    createdAt: '2026-02-15T10:00:00Z',
    updatedAt: '2026-03-16T16:30:00Z',
    agents: [agents.pm1, agents.ba1, agents.pmo1],
    blueprints: {
      projectBrief: '# Project Brief\n\n**Business Case:** Low user engagement on the current portal due to poor UX.\n**North Star:** A modern, responsive, and accessible customer portal that increases self-service resolution by 25%.',
      sow: '# SOW\n\n**Scope:** UI/UX redesign, frontend implementation in React, integration with existing backend APIs.',
      solutionDesign: '# Solution Design\n\n**Tech Stack:** React, Tailwind CSS, Vite.',
      deliverablesCatalog: '1. UI Mockups (Approved)\n2. Frontend Codebase (In Progress)',
    },
    decisionGate: {
      name: 'Design Sign-off',
      status: 'Approved',
      approver: 'Product Owner',
    },
    tasks: [
      { id: 't4', title: 'Implement Dashboard UI', assigneeId: 'ba1', status: 'In Progress', dueDate: '2026-03-19' },
      { id: 't5', title: 'QA Testing Phase 1', assigneeId: 'pmo1', status: 'Todo', dueDate: '2026-03-25' },
    ],
    deliverables: [
      { id: 'd3', title: 'Figma Prototypes', type: 'Design', status: 'Approved', ownerId: 'ba1', updatedAt: '2026-03-01T09:00:00Z' },
    ]
  }
];
