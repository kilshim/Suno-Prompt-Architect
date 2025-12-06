import React from 'react';
import { ManualOptions, GENRES, MOODS, TEMPOS } from '../types';
import { Settings2, Music, Activity, Gauge, Mic2, MicOff, AlignLeft } from 'lucide-react';

interface ManualControlsProps {
  options: ManualOptions;
  onChange: (newOptions: ManualOptions) => void;
}

const ManualControls: React.FC<ManualControlsProps> = ({ options, onChange }) => {
  const handleChange = (field: keyof ManualOptions, value: any) => {
    onChange({ ...options, [field]: value });
  };

  // Preset Configurations
  const applyPreset = (preset: string) => {
    switch (preset) {
      case 'lofi':
        onChange({ ...options, genre: 'Lo-Fi', mood: 'Chill', tempo: 'Slow (60-80 BPM)', isInstrumental: true });
        break;
      case 'cinematic':
        onChange({ ...options, genre: 'Cinematic', mood: 'Emotional', tempo: 'Slow (60-80 BPM)', isInstrumental: true });
        break;
      case 'kpop':
        onChange({ ...options, genre: 'K-Pop', mood: 'Energetic', tempo: 'Fast (120-140 BPM)', isInstrumental: false });
        break;
      case 'rock':
        onChange({ ...options, genre: 'Rock', mood: 'Aggressive', tempo: 'Fast (120-140 BPM)', isInstrumental: false });
        break;
      default:
        break;
    }
  };

  return (
    <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Settings2 className="w-5 h-5 text-blue-400" />
          <h3 className="text-lg font-semibold text-white">세부 설정</h3>
        </div>
        
        {/* Simple Presets */}
        <select 
          onChange={(e) => applyPreset(e.target.value)}
          className="text-xs bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-400 focus:outline-none focus:border-blue-500"
          defaultValue=""
        >
          <option value="" disabled>빠른 프리셋 적용...</option>
          <option value="lofi">☕️ 로파이 감성 (Lo-Fi)</option>
          <option value="cinematic">🎬 영화 같은 (Cinematic)</option>
          <option value="kpop">🎤 K-Pop 스타일</option>
          <option value="rock">🎸 강렬한 락 (Rock)</option>
        </select>
      </div>
      
      {/* Instrumental Toggle */}
      <div className="flex gap-4">
        <button
          onClick={() => handleChange('isInstrumental', false)}
          className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${
            !options.isInstrumental 
              ? 'bg-blue-500/10 border-blue-500 text-blue-400 font-bold' 
              : 'bg-slate-900 border-slate-700 text-slate-500 hover:border-slate-600'
          }`}
        >
          <Mic2 className="w-4 h-4" /> 
          <span>보컬 곡 (Vocal)</span>
        </button>
        <button
          onClick={() => handleChange('isInstrumental', true)}
          className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border transition-all ${
            options.isInstrumental 
              ? 'bg-purple-500/10 border-purple-500 text-purple-400 font-bold' 
              : 'bg-slate-900 border-slate-700 text-slate-500 hover:border-slate-600'
          }`}
        >
          <MicOff className="w-4 h-4" /> 
          <span>연주곡 (Instrumental)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Genre Selection */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-400 flex items-center gap-2">
            <Music className="w-4 h-4" /> 장르 (Genre)
          </label>
          <select
            value={options.genre}
            onChange={(e) => handleChange('genre', e.target.value)}
            className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
          >
            <option value="">✨ AI가 영상에 맞춰 자동 선택</option>
            {GENRES.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>

        {/* Mood Selection */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-400 flex items-center gap-2">
            <Activity className="w-4 h-4" /> 분위기 (Mood)
          </label>
          <select
            value={options.mood}
            onChange={(e) => handleChange('mood', e.target.value)}
            className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
          >
            <option value="">✨ AI가 영상에 맞춰 자동 선택</option>
            {MOODS.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>

        {/* Tempo Selection */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-400 flex items-center gap-2">
            <Gauge className="w-4 h-4" /> 빠르기 (Tempo)
          </label>
          <select
            value={options.tempo}
            onChange={(e) => handleChange('tempo', e.target.value)}
            className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
          >
             <option value="">✨ AI가 영상에 맞춰 자동 선택</option>
            {TEMPOS.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </div>
        
        {/* Instruments Input */}
        <div className="space-y-2">
          <label className="text-sm font-bold text-slate-400">특정 악기 (Instruments)</label>
          <input
            type="text"
            placeholder="예: Piano, Acoustic Guitar, Synthesizer"
            value={options.instruments}
            onChange={(e) => handleChange('instruments', e.target.value)}
            className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent placeholder-slate-600"
          />
        </div>
      </div>

      {/* Additional Context */}
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-400 flex items-center gap-2">
          <AlignLeft className="w-4 h-4" /> 
          추가 요구사항 (Context)
        </label>
        <textarea
          placeholder="구체적인 상황이나 원하는 느낌을 자유롭게 적어주세요. (예: '비 오는 창밖을 바라보며 듣는 차분한 느낌', '여행 브이로그 오프닝')"
          value={options.customContext}
          onChange={(e) => handleChange('customContext', e.target.value)}
          rows={3}
          className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none placeholder-slate-600"
        />
      </div>
    </div>
  );
};

export default ManualControls;