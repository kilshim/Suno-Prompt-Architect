import React, { useCallback, useState } from 'react';
import { Upload, X, Film, Image as ImageIcon } from 'lucide-react';

interface MediaUploaderProps {
  onFileSelect: (file: File | null) => void;
  selectedFile: File | null;
}

const MediaUploader: React.FC<MediaUploaderProps> = ({ onFileSelect, selectedFile }) => {
  const [dragActive, setDragActive] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    const validTypes = ['video/', 'image/'];
    if (validTypes.some(type => file.type.startsWith(type))) {
      onFileSelect(file);
      setPreviewUrl(URL.createObjectURL(file));
    } else {
      alert("비디오(mp4, webm) 또는 이미지(jpg, png) 파일만 업로드 가능합니다.");
    }
  };

  const removeFile = () => {
    onFileSelect(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  };

  const isVideo = selectedFile?.type.startsWith('video/');

  return (
    <div className="w-full">
      {!selectedFile ? (
        <div
          className={`relative h-56 md:h-64 flex flex-col items-center justify-center border-2 border-dashed rounded-2xl transition-all duration-300 group ${
            dragActive
              ? "border-blue-500 bg-blue-500/10"
              : "border-slate-600 bg-slate-800/30 hover:border-slate-500 hover:bg-slate-800/50"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={handleChange}
            accept="video/*,image/*"
          />
          <div className="flex flex-col items-center pointer-events-none p-4 text-center">
            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-8 h-8 text-blue-400" />
            </div>
            <p className="text-lg font-bold text-slate-200">
              이미지 또는 영상 업로드
            </p>
            <p className="text-sm text-slate-500 mt-2">
              여기를 클릭하거나 파일을 드래그하세요
            </p>
            <div className="flex gap-2 mt-4 text-xs text-slate-600">
                <span className="bg-slate-800 px-2 py-1 rounded">MP4</span>
                <span className="bg-slate-800 px-2 py-1 rounded">MOV</span>
                <span className="bg-slate-800 px-2 py-1 rounded">JPG</span>
                <span className="bg-slate-800 px-2 py-1 rounded">PNG</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="relative rounded-2xl overflow-hidden bg-black border border-slate-700 shadow-xl group">
          <button
            onClick={removeFile}
            className="absolute top-4 right-4 z-10 p-2 bg-black/60 hover:bg-red-500/80 text-white rounded-full backdrop-blur-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="aspect-video w-full flex items-center justify-center bg-black/50 backdrop-blur-sm">
            {previewUrl && (
              isVideo ? (
                <video 
                  src={previewUrl} 
                  controls 
                  className="w-full h-full object-contain max-h-[400px]"
                />
              ) : (
                <img 
                  src={previewUrl} 
                  alt="Preview"
                  className="w-full h-full object-contain max-h-[400px]"
                />
              )
            )}
          </div>
          
          <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isVideo ? 'bg-blue-500/20' : 'bg-green-500/20'}`}>
                {isVideo ? <Film className="w-5 h-5 text-blue-400" /> : <ImageIcon className="w-5 h-5 text-green-400" />}
            </div>
            <div className="flex-1 truncate">
              <p className="text-sm font-bold text-slate-200 truncate">{selectedFile.name}</p>
              <p className="text-xs text-slate-500">{(selectedFile.size / (1024 * 1024)).toFixed(2)} MB</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MediaUploader;