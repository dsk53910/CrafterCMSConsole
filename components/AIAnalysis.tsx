import React from 'react';
import { Sparkles, Bot } from 'lucide-react';

interface AIAnalysisProps {
  content: string;
  loading: boolean;
}

const AIAnalysis: React.FC<AIAnalysisProps> = ({ content, loading }) => {
  if (!content && !loading) return null;

  return (
    <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-indigo-900/30 to-purple-900/30 border border-purple-500/30 backdrop-blur-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl -z-10"></div>
      
      <div className="flex items-center mb-3 text-purple-300">
        <Bot size={20} className="mr-2" />
        <h3 className="font-semibold tracking-wide">GEMINI NEURAL INSIGHT</h3>
      </div>

      <div className="text-gray-200 text-sm leading-relaxed font-light min-h-[60px]">
        {loading ? (
           <div className="flex space-x-1 items-center h-full">
             <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0s'}}></span>
             <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s'}}></span>
             <span className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s'}}></span>
           </div>
        ) : (
            <p className="whitespace-pre-wrap">{content}</p>
        )}
      </div>
    </div>
  );
};

export default AIAnalysis;
