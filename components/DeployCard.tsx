import React from 'react';
import { Play, Unlock, Database, Layers, Server } from 'lucide-react';
import { Project, DeploymentStatus, Environment, ApiActionType } from '../types';

interface DeployCardProps {
  project: Project;
  env: Environment;
  status: DeploymentStatus;
  onAction: (action: ApiActionType) => void;
  onEnvChange: (env: Environment) => void;
}

const DeployCard: React.FC<DeployCardProps> = ({ project, env, status, onAction, onEnvChange }) => {
  const isBusy = status === DeploymentStatus.DEPLOYING || status === DeploymentStatus.BUILDING;

  return (
    <div className="bg-bio-panel border border-tech-cyan/20 backdrop-blur-xl rounded-xl p-6 relative overflow-hidden group">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-tech-cyan/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-bio-accent/5 rounded-full blur-2xl -z-10"></div>

      <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
        <div className="flex items-center space-x-2">
            <Server size={18} className="text-tech-cyan" />
            <h2 className="text-lg font-medium text-white tracking-tight">DEPLOYER API</h2>
        </div>
        <div className="flex items-center space-x-2">
            <div className="h-2 w-2 rounded-full bg-tech-cyan animate-pulse"></div>
            <span className="text-[10px] font-mono text-tech-cyan uppercase">localhost:8082</span>
        </div>
      </div>

      {/* Environment Selector */}
      <div className="mb-6">
        <label className="text-[10px] text-gray-500 font-mono uppercase tracking-wider mb-2 block">Target Environment</label>
        <div className="flex space-x-1 bg-black/40 p-1 rounded-lg border border-white/5">
            {Object.values(Environment).map((e) => (
                <button
                    key={e}
                    onClick={() => onEnvChange(e)}
                    className={`flex-1 py-1.5 rounded text-[10px] font-bold uppercase tracking-wide transition-all ${
                        env === e 
                        ? 'bg-tech-cyan/20 text-tech-cyan border border-tech-cyan/30 shadow-[0_0_10px_rgba(6,182,212,0.2)]' 
                        : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                    }`}
                >
                    {e}
                </button>
            ))}
        </div>
      </div>

      {/* Deployment Actions */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button 
            onClick={() => onAction('DEPLOY_TARGET')}
            disabled={isBusy}
            className={`col-span-2 flex items-center justify-center py-2 px-4 rounded-lg text-xs font-bold uppercase tracking-wider transition-all
            ${isBusy 
                ? 'bg-gray-800/50 text-gray-500 cursor-not-allowed border border-gray-700' 
                : 'bg-bio-accent/10 text-bio-accent border border-bio-accent/40 hover:bg-bio-accent/20 hover:shadow-[0_0_15px_rgba(74,222,128,0.2)]'
            }`}
        >
            <Play size={14} className="mr-2" /> Deploy Target
        </button>
        
        <button 
             onClick={() => onAction('DEPLOY_ALL')}
             disabled={isBusy}
             className="flex items-center justify-center py-2 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-tech-cyan/5 text-tech-cyan border border-tech-cyan/20 hover:bg-tech-cyan/10 hover:border-tech-cyan/40 transition-all"
        >
            <Layers size={12} className="mr-2" /> Deploy All
        </button>
      </div>

      {/* Maintenance Actions */}
      <div className="border-t border-white/5 pt-4">
        <label className="text-[10px] text-gray-500 font-mono uppercase tracking-wider mb-3 block">Target Maintenance</label>
        <div className="grid grid-cols-2 gap-3">
             <button 
                onClick={() => onAction('UNLOCK')}
                className="flex items-center justify-center py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-tech-orange/5 text-tech-orange border border-tech-orange/20 hover:bg-tech-orange/10 hover:border-tech-orange/40 transition-all"
             >
                <Unlock size={12} className="mr-2" /> Unlock
             </button>
             <button 
                onClick={() => onAction('RECREATE_INDEX')}
                className="flex items-center justify-center py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-tech-purple/5 text-tech-purple border border-tech-purple/20 hover:bg-tech-purple/10 hover:border-tech-purple/40 transition-all"
             >
                <Database size={12} className="mr-2" /> Recreate Index
             </button>
        </div>
      </div>
    </div>
  );
};

export default DeployCard;
