export enum Environment {
  DEV = 'dev',
  QA = 'qa',
  STAGING = 'staging',
  PROD = 'prod'
}

export enum DeploymentStatus {
  IDLE = 'IDLE',
  BUILDING = 'BUILDING',
  DEPLOYING = 'DEPLOYING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  LOCKED = 'LOCKED'
}

export interface Project {
  id: string;
  name: string;
  siteName: string; // Corresponds to 'site_name' in API
  repoUrl: string;
  lastDeploy: string;
  status: DeploymentStatus;
  branch: string;
}

export interface LogEntry {
  id: string;
  timestamp: string;
  source: 'DEPLOYER' | 'ENGINE' | 'SYSTEM';
  level: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS';
  message: string;
}

export type ApiActionType = 
  | 'DEPLOY_TARGET' 
  | 'DEPLOY_ALL' 
  | 'UNLOCK' 
  | 'RECREATE_INDEX' 
  | 'CLEAR_CACHE' 
  | 'REBUILD_CONTEXT' 
  | 'REBUILD_GRAPHQL'
  | 'DESTROY_CONTEXT';