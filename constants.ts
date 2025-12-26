import { Project, DeploymentStatus, Environment } from './types';

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p-001',
    name: 'Corporate Portal V2',
    siteName: 'corp-portal',
    repoUrl: 'git@github.com:acme/corp-portal.git',
    lastDeploy: '2023-10-24 14:30',
    status: DeploymentStatus.SUCCESS,
    branch: 'main'
  },
  {
    id: 'p-002',
    name: 'E-Commerce Storefront',
    siteName: 'store-front',
    repoUrl: 'git@github.com:acme/store-front.git',
    lastDeploy: '2023-10-23 09:15',
    status: DeploymentStatus.FAILED,
    branch: 'release/v2.1'
  },
  {
    id: 'p-003',
    name: 'Intranet Hub',
    siteName: 'intranet',
    repoUrl: 'git@github.com:acme/intranet.git',
    lastDeploy: '2023-10-20 18:00',
    status: DeploymentStatus.IDLE,
    branch: 'develop'
  }
];

export const MOCK_LOGS_TEMPLATE = [
  // Keeping this for reference if needed, though mostly using live generation now
  "[INFO] Initializing...",
];
