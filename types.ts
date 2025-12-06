export enum GenerationMode {
  AUTO = 'AUTO',
  MANUAL = 'MANUAL',
}

export interface ManualOptions {
  genre: string;
  mood: string;
  tempo: string;
  instruments: string;
  customContext: string;
  isInstrumental: boolean;
}

export interface GeneratedResult {
  title: string;
  prompt: string;
  tags: string[];
  explanation: string;
  lyricsTopic?: string;
}

export const GENRES = [
  "Lo-Fi", "Cinematic", "Electronic", "Rock", "Hip Hop", 
  "Jazz", "Ambient", "Classical", "Synthwave", "Acoustic Pop", "K-Pop", "Ballad"
];

export const MOODS = [
  "Energetic", "Melancholic", "Chill", "Suspenseful", 
  "Happy", "Dark", "Romantic", "Inspiring", "Aggressive", "Dreamy", "Emotional"
];

export const TEMPOS = [
  "Slow (60-80 BPM)", "Medium (90-110 BPM)", "Fast (120-140 BPM)", "Very Fast (150+ BPM)"
];