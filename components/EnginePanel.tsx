import React from 'react';
import { RefreshCw, Trash2, Box, Cpu } from 'lucide-react';
import { ApiActionType } from '../types';

interface EnginePanelProps {
  siteName: string;
  onAction: (action: ApiActionType) => void;
  loading: boolean;
}

const EnginePanel: React.FC<EnginePanelProps> = ({ siteName, onAction, loading }) => {
  return (
    <div className="bg-bio-panel border border-tech-purple/20 backdrop-blur-xl rounded-xl p-6 relative overflow-hidden">
       {/* Decorative */}
       <div className="absolute top-0 right-0 w-32 h-32 bg-tech-purple/5 rounded-full blur-3xl -z-10"></div>
       <div className="absolute bottom-0 left-0 w-24 h-24 bg-tech-pink/5 rounded-full blur-2xl -z-10"></div>

       <div className="flex justify-between items-center mb-6 border-b border-white/5 pb-4">
        <div className="flex items-center space-x-2">
            <Cpu size={18} className="text-tech-purple" />
            <h2 className="text-lg font-medium text-white tracking-tight">ENGINE API</h2>
        </div>
        <div className="flex items-center space-x-2">
            <div className="h-2 w-2 rounded-full bg-tech-purple animate-pulse"></div>
            <span className="text-[10px] font-mono text-tech-purple uppercase">localhost:8080</span>
        </div>
      </div>

      <div className="mb-6 p-3 bg-black/30 rounded-lg border border-white/5 flex justify-between items-center">
        <span className="text-[10px] text-gray-500 font-mono uppercase">Current Site Context</span>
        <span className="text-xs font-mono text-white">{siteName}</span>
      </div>

      <div className="space-y-3">
        {/* Context Management */}
        <div>
             <label className="text-[10px] text-gray-500 font-mono uppercase tracking-wider mb-2 block">Context & Cache</label>
             <div className="grid grid-cols-2 gap-2">
                <button
                    onClick={() => onAction('REBUILD_CONTEXT')}
                    disabled={loading}
                    className="flex items-center justify-center py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-tech-purple/5 text-tech-purple border border-tech-purple/20 hover:bg-tech-purple/10 hover:border-tech-purple/50 transition-all"
                >
                    <RefreshCw size={12} className={`mr-2 ${loading ? 'animate-spin' : ''}`} /> Rebuild Ctx
                </button>
                 <button
                    onClick={() => onAction('CLEAR_CACHE')}
                    disabled={loading}
                    className="flex items-center justify-center py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-tech-pink/5 text-tech-pink border border-tech-pink/20 hover:bg-tech-pink/10 hover:border-tech-pink/50 transition-all"
                >
                    <Trash2 size={12} className="mr-2" /> Clear Cache
                </button>
             </div>
        </div>

        {/* GraphQL & Advanced */}
        <div className="pt-2">
             <div className="grid grid-cols-2 gap-2">
                <button
                    onClick={() => onAction('REBUILD_GRAPHQL')}
                    disabled={loading}
                    className="flex items-center justify-center py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 hover:bg-indigo-500/20 hover:border-indigo-500/50 transition-all"
                >
                    <Box size={12} className="mr-2" /> Rebuild GQL
                </button>
                <button
                    onClick={() => onAction('DESTROY_CONTEXT')}
                    disabled={loading}
                    className="flex items-center justify-center py-1.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-red-500/5 text-red-400 border border-red-500/20 hover:bg-red-500/10 hover:border-red-500/50 transition-all"
                >
                    <Trash2 size={12} className="mr-2" /> Destroy Ctx
                </button>
             </div>
        </div>
      </div>
    </div>
  );
};

export default EnginePanel;
