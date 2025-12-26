import React, { useEffect, useRef } from 'react';
import { Terminal } from 'lucide-react';
import { LogEntry } from '../types';

interface LogConsoleProps {
  logs: LogEntry[];
  analyzing: boolean;
}

const LogConsole: React.FC<LogConsoleProps> = ({ logs, analyzing }) => {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="h-full flex flex-col bg-bio-panel border border-bio-border rounded-xl overflow-hidden backdrop-blur-md shadow-inner">
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-black/20">
        <div className="flex items-center text-gray-400">
            <Terminal size={14} className="mr-2" />
            <span className="font-mono text-[10px] uppercase tracking-widest">Live Stream</span>
        </div>
        <div className="flex space-x-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500/40"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500/40"></div>
            <div className="w-2 h-2 rounded-full bg-green-500/40"></div>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-1.5 custom-scrollbar bg-black/40">
        {logs.length === 0 && (
            <div className="text-gray-700 italic text-center mt-10 text-[10px]">System ready. Waiting for commands...</div>
        )}
        {logs.map((log) => (
          <div key={log.id} className="flex items-start group hover:bg-white/5 p-0.5 rounded transition-colors">
            <span className="text-gray-600 mr-2 min-w-[70px] select-none text-[10px] opacity-70">[{log.timestamp}]</span>
            <span className={`mr-2 font-bold text-[10px] px-1 rounded select-none ${
                log.source === 'DEPLOYER' ? 'text-tech-cyan bg-tech-cyan/10' :
                log.source === 'ENGINE' ? 'text-tech-purple bg-tech-purple/10' :
                'text-gray-400 bg-gray-800'
            }`}>{log.source}</span>
            <span className={`break-all leading-tight ${
              log.level === 'ERROR' ? 'text-red-400' : 
              log.level === 'WARN' ? 'text-tech-orange' : 
              log.level === 'SUCCESS' ? 'text-bio-accent' : 
              'text-gray-300'
          }`}>{log.message}</span>
          </div>
        ))}
        {analyzing && (
             <div className="flex items-center text-bio-accent animate-pulse mt-2 pt-2 border-t border-white/5">
                <span className="mr-2 text-[10px]">⚡</span> AI Analyzing trace...
             </div>
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
};

export default LogConsole;
