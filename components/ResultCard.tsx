import React, { useState } from 'react';
import { GeneratedResult } from '../types';
import { Copy, Check, Music2, Sparkles, ExternalLink, Mic } from 'lucide-react';

interface ResultCardProps {
  result: GeneratedResult;
}

const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const openSuno = () => {
    window.open('https://suno.com/create', '_blank');
  };

  return (
    <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl animate-fadeUp">
      
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 text-blue-400 mb-1">
            <Music2 className="w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-wider">추천 음악 스타일</span>
          </div>
          <h2 className="text-2xl font-bold text-white leading-tight">{result.title}</h2>
        </div>
        <div className="bg-blue-500/10 p-2 rounded-lg">
          <Sparkles className="w-6 h-6 text-blue-400" />
        </div>
      </div>

      {/* Prompt Box */}
      <div className="space-y-2 mb-4">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider ml-1">Suno AI 프롬프트 (영어)</label>
        <div className="relative group">
          <div className="bg-black/30 border border-slate-700 rounded-xl p-4 pr-12 text-slate-200 font-mono text-sm leading-relaxed min-h-[100px]">
            {result.prompt}
          </div>
          <button
            onClick={handleCopy}
            className="absolute top-2 right-2 p-2 rounded-lg bg-slate-700/50 hover:bg-blue-600 text-slate-300 hover:text-white transition-all"
            title="클립보드에 복사"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mb-6">
        <button 
          onClick={openSuno}
          className="w-full py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 transition-transform hover:-translate-y-0.5"
        >
          <ExternalLink className="w-5 h-5" />
          Suno에서 바로 만들기
        </button>
      </div>

      {/* Explanation */}
      <div className="space-y-4 mb-6">
         <div className="bg-slate-800/50 p-4 rounded-xl border-l-4 border-blue-500">
           <p className="text-slate-300 text-sm italic">
            "{result.explanation}"
           </p>
         </div>

         {/* Lyrics Topic Recommendation */}
         {result.lyricsTopic && (
           <div className="flex items-start gap-3 p-3 bg-purple-500/10 border border-purple-500/20 rounded-xl">
             <Mic className="w-5 h-5 text-purple-400 mt-0.5" />
             <div>
               <p className="text-xs text-purple-400 font-bold uppercase mb-1">추천 가사 테마</p>
               <p className="text-slate-300 text-sm">{result.lyricsTopic}</p>
             </div>
           </div>
         )}
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        {result.tags.map((tag, idx) => (
          <span 
            key={idx} 
            className="px-3 py-1 bg-slate-800 border border-slate-600 rounded-full text-xs font-medium text-slate-300 hover:border-blue-500 transition-colors cursor-default"
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ResultCard;