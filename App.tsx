
import React, { useState, useEffect } from 'react';
import { GenerationMode, ManualOptions, GeneratedResult } from './types';
import MediaUploader from './components/VideoUploader';
import ManualControls from './components/ManualControls';
import ResultCard from './components/ResultCard';
import { generateMusicPrompt } from './services/geminiService';
import { Sparkles, Wand2, Sliders, Loader2, Music4, Key, Settings, Trash2, ExternalLink } from 'lucide-react';

const App: React.FC = () => {
  const [mediaFile, setMediaFile] = useState<File | null>(null);
  const [mode, setMode] = useState<GenerationMode>(GenerationMode.AUTO);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GeneratedResult | null>(null);
  const [userApiKey, setUserApiKey] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  
  const [manualOptions, setManualOptions] = useState<ManualOptions>({
    genre: '',
    mood: '',
    tempo: '',
    instruments: '',
    customContext: '',
    isInstrumental: false,
  });

  useEffect(() => {
    const savedKey = localStorage.getItem('gemini_api_key');
    if (savedKey) setUserApiKey(savedKey);
  }, []);

  const handleSaveKey = (key: string) => {
    setUserApiKey(key);
    localStorage.setItem('gemini_api_key', key);
  };

  const handleDeleteKey = () => {
    setUserApiKey('');
    localStorage.removeItem('gemini_api_key');
  };

  const handleGenerate = async () => {
    if (!mediaFile) return;

    setIsGenerating(true);
    setResult(null);

    try {
      const jsonResponse = await generateMusicPrompt(mediaFile, mode, manualOptions, userApiKey);
      const parsedResult: GeneratedResult = JSON.parse(jsonResponse);
      setResult(parsedResult);
    } catch (error) {
      console.error("Generation failed:", error);
      alert("프롬프트 생성에 실패했습니다. API 키를 확인하거나 다시 시도해주세요.\n\n" + error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-200 pb-10 font-sans flex flex-col">
      
      {/* Header */}
      <header className="border-b border-slate-800 bg-[#0f172a]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Music4 className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400 hidden md:block">
              Suno Architect
            </h1>
            <h1 className="text-xl font-bold text-blue-400 md:hidden">Suno Arch</h1>
          </div>
          
          <div className="flex items-center gap-3">
             <button 
              onClick={() => setShowSettings(!showSettings)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-xs font-medium ${
                userApiKey 
                ? 'bg-blue-500/10 border-blue-500/50 text-blue-400' 
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Key className="w-3.5 h-3.5" />
              {userApiKey ? 'API Key 설정됨' : 'API Key 설정'}
            </button>
          </div>
        </div>
        
        {/* Settings Panel */}
        {showSettings && (
          <div className="border-t border-slate-800 bg-slate-900/50 animate-fadeIn">
            <div className="max-w-5xl mx-auto px-6 py-4">
              <label className="block text-sm font-medium text-slate-400 mb-2">
                Gemini API Key (자신의 키를 사용하려면 입력하세요)
              </label>
              <div className="flex gap-2">
                <input 
                  type="password" 
                  value={userApiKey}
                  onChange={(e) => handleSaveKey(e.target.value)}
                  placeholder="AI Studio에서 발급받은 API Key를 입력하세요 (비워두면 기본값 사용)"
                  className="flex-1 bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
                {userApiKey && (
                  <button 
                    onClick={handleDeleteKey}
                    title="API Key 삭제"
                    className="px-3 py-2 bg-red-500/10 border border-red-500/50 hover:bg-red-500/20 rounded-lg text-sm text-red-400 transition-colors whitespace-nowrap flex items-center gap-2"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span className="hidden sm:inline">삭제</span>
                  </button>
                )}
                <button 
                   onClick={() => setShowSettings(false)}
                   className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm text-slate-300 transition-colors whitespace-nowrap"
                >
                  닫기
                </button>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                * 입력한 키는 브라우저(로컬 스토리지)에만 저장되며 서버로 전송되지 않습니다.
              </p>
            </div>
          </div>
        )}
      </header>

      <main className="max-w-5xl mx-auto px-4 md:px-6 py-10 space-y-10 flex-1 w-full">
        
        {/* Intro */}
        <div className="text-center space-y-4 max-w-2xl mx-auto animate-fadeUp">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight word-keep-all leading-tight">
            영상과 이미지로 만드는 <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">나만의 Suno 배경음악</span>
          </h2>
          <p className="text-slate-400 text-base md:text-lg word-keep-all">
            미디어의 분위기를 분석하여 Suno AI에 최적화된 프롬프트를 생성해드립니다.
          </p>
        </div>

        {/* Step 1: Upload */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-blue-400 uppercase tracking-wider">
            <span className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 ring-1 ring-blue-500/50">1</span>
            미디어 업로드
          </div>
          <MediaUploader 
            onFileSelect={(f) => {
                setMediaFile(f);
                setResult(null); 
            }} 
            selectedFile={mediaFile} 
          />
        </div>

        {/* Step 2: Controls */}
        {mediaFile && (
          <div className="space-y-6 animate-fadeUp">
             <div className="flex items-center gap-2 text-sm font-bold text-blue-400 uppercase tracking-wider">
              <span className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 ring-1 ring-blue-500/50">2</span>
              생성 모드 설정
            </div>

            {/* Mode Toggle */}
            <div className="flex p-1 bg-slate-900 rounded-xl border border-slate-800 w-full md:w-fit mx-auto md:mx-0">
              <button
                onClick={() => setMode(GenerationMode.AUTO)}
                className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold transition-all ${
                  mode === GenerationMode.AUTO
                    ? 'bg-gradient-to-b from-slate-700 to-slate-800 text-white shadow-lg ring-1 ring-slate-600'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Wand2 className={`w-4 h-4 ${mode === GenerationMode.AUTO ? 'text-blue-400' : ''}`} />
                자동 분석 (Auto)
              </button>
              <button
                onClick={() => setMode(GenerationMode.MANUAL)}
                className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-bold transition-all ${
                  mode === GenerationMode.MANUAL
                    ? 'bg-gradient-to-b from-slate-700 to-slate-800 text-white shadow-lg ring-1 ring-slate-600'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Sliders className={`w-4 h-4 ${mode === GenerationMode.MANUAL ? 'text-blue-400' : ''}`} />
                수동 설정 (Manual)
              </button>
            </div>

            {/* Manual Controls Panel */}
            {mode === GenerationMode.MANUAL && (
              <ManualControls options={manualOptions} onChange={setManualOptions} />
            )}

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className={`
                w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all relative overflow-hidden group
                ${isGenerating 
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-xl shadow-blue-900/30'
                }
              `}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span>분석 및 프롬프트 작성 중...</span>
                </>
              ) : (
                <>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 blur-xl"></div>
                  <Sparkles className="w-6 h-6 relative z-10" />
                  <span className="relative z-10">프롬프트 생성하기</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Step 3: Result */}
        {result && (
           <div className="space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-blue-400 uppercase tracking-wider">
              <span className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 ring-1 ring-blue-500/50">3</span>
              결과 확인
            </div>
            <ResultCard result={result} />
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="w-full py-8 border-t border-slate-800/50 mt-10">
        <div className="max-w-5xl mx-auto px-4 flex flex-col items-center gap-2">
          <p className="text-slate-500 text-sm">© 2025 Suno Architect</p>
          <a 
            href="https://xn--design-hl6wo12cquiba7767a.com/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-blue-400 transition-colors text-sm flex items-center gap-1.5 group"
          >
            <span>떨림과울림Design.com</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100" />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default App;
