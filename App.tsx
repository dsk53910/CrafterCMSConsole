import React, { useState, useEffect } from 'react';
import { LayoutDashboard, Activity, Database, Settings, ShieldCheck, Cpu, GitBranch, Search } from 'lucide-react';
import { Project, DeploymentStatus, Environment, LogEntry, ApiActionType } from './types';
import { MOCK_PROJECTS } from './constants';
import BioBackground from './components/BioBackground';
import DeployCard from './components/DeployCard';
import EnginePanel from './components/EnginePanel';
import LogConsole from './components/LogConsole';
import AIAnalysis from './components/AIAnalysis';
import { CrafterApi } from './services/crafterApi';
import { analyzeDeploymentLogs, generateReleaseNotes } from './services/geminiService';

const App: React.FC = () => {
  const [activeProject, setActiveProject] = useState<Project>(MOCK_PROJECTS[0]);
  const [environment, setEnvironment] = useState<Environment>(Environment.DEV);
  const [status, setStatus] = useState<DeploymentStatus>(DeploymentStatus.IDLE);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [aiInsight, setAiInsight] = useState<string>("");
  const [isBusy, setIsBusy] = useState(false);
  const [releaseNotes, setReleaseNotes] = useState<string>("");

  const addLog = (message: string, type: 'INFO' | 'WARN' | 'ERROR' | 'SUCCESS' = 'INFO', source: 'DEPLOYER' | 'ENGINE' | 'SYSTEM' = 'SYSTEM') => {
    setLogs(prev => [...prev, {
        id: crypto.randomUUID(),
        timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
        level: type,
        source: source,
        message: message
    }]);
  };

  // Load initial notes
  useEffect(() => {
    generateReleaseNotes(activeProject.name, activeProject.branch).then(setReleaseNotes);
    addLog(`Switched context to project: ${activeProject.name}`, 'INFO', 'SYSTEM');
  }, [activeProject]);

  const handleApiAction = async (action: ApiActionType) => {
    setIsBusy(true);
    
    try {
        switch(action) {
            case 'DEPLOY_TARGET':
                setStatus(DeploymentStatus.DEPLOYING);
                addLog(`Initiating deployment for ${activeProject.siteName} on ${environment}...`, 'INFO', 'DEPLOYER');
                await CrafterApi.deployer.deployTarget(environment, activeProject.siteName);
                addLog(`Deployment successful. Target updated.`, 'SUCCESS', 'DEPLOYER');
                setStatus(DeploymentStatus.SUCCESS);
                break;

            case 'DEPLOY_ALL':
                setStatus(DeploymentStatus.DEPLOYING);
                addLog(`Deploying ALL targets...`, 'WARN', 'DEPLOYER');
                await CrafterApi.deployer.deployAll();
                addLog(`All targets processed.`, 'SUCCESS', 'DEPLOYER');
                setStatus(DeploymentStatus.SUCCESS);
                break;

            case 'UNLOCK':
                addLog(`Unlocking target ${activeProject.siteName}...`, 'INFO', 'DEPLOYER');
                await CrafterApi.deployer.unlockTarget(environment, activeProject.siteName);
                addLog(`Target unlocked.`, 'SUCCESS', 'DEPLOYER');
                break;
            
            case 'RECREATE_INDEX':
                addLog(`Recreating search index...`, 'INFO', 'DEPLOYER');
                await CrafterApi.deployer.recreateIndex(environment, activeProject.siteName);
                addLog(`Index recreation job submitted.`, 'SUCCESS', 'DEPLOYER');
                break;

            case 'CLEAR_CACHE':
                addLog(`Clearing Engine cache...`, 'INFO', 'ENGINE');
                await CrafterApi.engine.clearCache(activeProject.siteName);
                addLog(`Cache flushed.`, 'SUCCESS', 'ENGINE');
                break;

            case 'REBUILD_CONTEXT':
                addLog(`Rebuilding site context...`, 'INFO', 'ENGINE');
                await CrafterApi.engine.rebuildContext(activeProject.siteName);
                addLog(`Context rebuilt.`, 'SUCCESS', 'ENGINE');
                break;

            case 'REBUILD_GRAPHQL':
                addLog(`Rebuilding GraphQL schema...`, 'INFO', 'ENGINE');
                await CrafterApi.engine.rebuildGraphQL(activeProject.siteName);
                addLog(`GraphQL schema ready.`, 'SUCCESS', 'ENGINE');
                break;
            
            case 'DESTROY_CONTEXT':
                addLog(`Destroying site context...`, 'WARN', 'ENGINE');
                await CrafterApi.engine.destroyContext(activeProject.siteName);
                addLog(`Context destroyed.`, 'SUCCESS', 'ENGINE');
                break;
        }

        // Trigger AI analysis on success of major actions
        if (['DEPLOY_TARGET', 'DEPLOY_ALL', 'REBUILD_CONTEXT'].includes(action)) {
            const analysis = await analyzeDeploymentLogs(logs.slice(-5)); // Analyze last 5 logs
            setAiInsight(analysis);
        }

    } catch (e) {
        addLog(`Action failed: ${e}`, 'ERROR', 'SYSTEM');
        setStatus(DeploymentStatus.FAILED);
    } finally {
        setIsBusy(false);
    }
  };

  return (
    <div className="min-h-screen text-gray-300 font-sans overflow-hidden flex selection:bg-bio-accent/30 selection:text-white">
      <BioBackground />

      {/* Slim Sidebar */}
      <aside className="w-16 lg:w-20 border-r border-white/5 bg-bio-panel/90 backdrop-blur-2xl flex flex-col items-center justify-between py-6 z-20">
        <div className="space-y-8 flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-bio-accent to-tech-cyan flex items-center justify-center shadow-lg shadow-bio-accent/20">
                <ShieldCheck className="text-black w-6 h-6" />
            </div>
            <nav className="space-y-4">
                {[LayoutDashboard, Activity, Database, Cpu].map((Icon, idx) => (
                    <button key={idx} className={`p-3 rounded-xl transition-all ${idx === 0 ? 'bg-white/10 text-white shadow-inner border border-white/10' : 'text-gray-500 hover:text-white hover:bg-white/5'}`}>
                        <Icon size={20} />
                    </button>
                ))}
            </nav>
        </div>
        <button className="p-3 text-gray-500 hover:text-white transition-all"><Settings size={20} /></button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 lg:p-6 flex flex-col h-screen overflow-hidden relative z-10">
        
        {/* Top Bar */}
        <header className="flex justify-between items-start mb-6">
            <div>
                <div className="flex items-center space-x-2 text-gray-400 text-[10px] font-mono uppercase tracking-widest mb-1">
                    <span>Crafter CMS</span>
                    <span className="text-gray-600">/</span>
                    <span>Matrix Console</span>
                </div>
                <h1 className="text-xl font-light text-white tracking-tight">Active Operations</h1>
            </div>

            <div className="flex items-center bg-bio-panel/80 border border-white/10 rounded-full p-1 pl-4 backdrop-blur-md">
                 <Search size={14} className="text-gray-500 mr-2" />
                 <div className="h-4 w-[1px] bg-gray-700 mr-2"></div>
                 <div className="flex space-x-1">
                    {MOCK_PROJECTS.map(p => (
                        <button 
                            key={p.id}
                            onClick={() => setActiveProject(p)}
                            className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full transition-all ${activeProject.id === p.id ? 'bg-bio-accent text-black shadow-lg shadow-bio-accent/20' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                        >
                            {p.name.split(' ')[0]}
                        </button>
                    ))}
                </div>
            </div>
        </header>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full pb-2 min-h-0">
            
            {/* Center Stage: Controls */}
            <div className="lg:col-span-7 flex flex-col space-y-4 overflow-y-auto custom-scrollbar pr-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <DeployCard 
                        project={activeProject}
                        env={environment}
                        status={status}
                        onAction={handleApiAction}
                        onEnvChange={setEnvironment}
                    />
                    <EnginePanel 
                        siteName={activeProject.siteName}
                        onAction={handleApiAction}
                        loading={isBusy}
                    />
                </div>

                {/* Release Notes / Info Panel */}
                <div className="flex-1 min-h-[200px] bg-bio-panel border border-white/5 rounded-xl p-5 relative overflow-hidden">
                    <div className="flex justify-between items-center mb-3">
                         <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center">
                            <GitBranch size={12} className="mr-2" /> Release Intelligence
                         </h3>
                    </div>
                    {releaseNotes ? (
                        <div className="text-xs text-gray-400 font-mono leading-relaxed whitespace-pre-wrap">
                            {releaseNotes}
                        </div>
                    ) : (
                         <div className="h-full flex items-center justify-center text-gray-600 text-xs italic">Awaiting neural analysis...</div>
                    )}
                </div>
            </div>

            {/* Right Stage: Logs & AI */}
            <div className="lg:col-span-5 flex flex-col h-full min-h-0 space-y-4">
                <div className="flex-1 flex flex-col min-h-0">
                    <LogConsole logs={logs} analyzing={isBusy && false} />
                </div>
                <div className="shrink-0">
                    <AIAnalysis content={aiInsight} loading={isBusy} />
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;
