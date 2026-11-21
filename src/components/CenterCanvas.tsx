'use client';

import React, { useState, useRef } from 'react';
import {
  Upload,
  CheckCircle2,
  Eye,
  Sparkles,
  Camera,
  Layers,
} from 'lucide-react';
import { ComplianceSettings, TagDetection } from '../types';
import { translations, Language } from '../lib/i18n';

interface CenterCanvasProps {
  lang: Language;
  originalImageUrl: string;
  processedImageUrl?: string;
  settings: ComplianceSettings;
  isProcessing: boolean;
  onUploadImage: (file: File) => void;
  canvasDimensions: { width: number; height: number };
  detection?: TagDetection | null;
  onRepositionTag?: (newCenter: { x: number; y: number }) => void;
}

export const CenterCanvas: React.FC<CenterCanvasProps> = ({
  lang,
  originalImageUrl,
  processedImageUrl,
  settings,
  isProcessing,
  onUploadImage,
  canvasDimensions,
  detection,
  onRepositionTag,
}) => {
  const t = translations[lang];
  const [isHoldingCompare, setIsHoldingCompare] = useState<boolean>(false);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);

  const displayImage = isHoldingCompare || !processedImageUrl ? originalImageUrl : processedImageUrl;
  const hasImage = Boolean(originalImageUrl);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onUploadImage(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onUploadImage(e.target.files[0]);
    }
    e.target.value = '';
  };

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onRepositionTag || !imageContainerRef.current) return;
    const rect = imageContainerRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const clickY = e.clientY - rect.top;
    const scaleX = canvasDimensions.width / rect.width;
    const scaleY = canvasDimensions.height / rect.height;
    const realX = Math.round(clickX * scaleX);
    const realY = Math.round(clickY * scaleY);
    onRepositionTag({ x: realX, y: realY });
  };

  return (
    <div className="relative flex flex-col h-full bg-darkroom-900 border border-darkroom-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Top Header Bar - Clean SaaS Title (Zero Samples) */}
      <div className="px-4 py-2.5 bg-darkroom-850 border-b border-darkroom-800 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <h3 className="text-sm font-semibold text-slate-100">{t.centerCanvasTitle}</h3>
          {settings.pureWhite ? (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-200 border border-slate-700">
              #FFFFFF Pure White
            </span>
          ) : (
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">
              Original Background
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Status badge */}
        </div>
      </div>

      {/* Main Canvas Viewport */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragOver(true);
        }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        className="relative flex-1 min-h-[420px] flex items-center justify-center p-4 overflow-hidden bg-darkroom-950"
      >
        {/* Subtle grid in background */}
        <div className="absolute inset-0 opacity-15 pointer-events-none checkerboard-bg" />

        {/* Processing Spinner Overlay */}
        {isProcessing && (
          <div className="absolute inset-0 z-30 bg-darkroom-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-3">
            <div className="w-10 h-10 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm font-medium text-emerald-400 font-mono animate-pulse">
              AI 正在识别领标与原位纱线重绘中...
            </p>
          </div>
        )}

        {/* Drag Over Active Overlay */}
        {isDragOver && (
          <div className="absolute inset-0 z-40 bg-emerald-950/85 border-2 border-dashed border-emerald-400 flex flex-col items-center justify-center gap-2">
            <Upload className="w-12 h-12 text-emerald-400 animate-bounce" />
            <p className="text-base font-bold text-white">松开鼠标上传衣服照片</p>
            <p className="text-xs text-emerald-300 font-mono">AI 将自动识别领口与尺码并完成原位替换</p>
          </div>
        )}

        {/* Content Area: Empty State OR Garment Image Container */}
        {hasImage ? (
          <div
            ref={imageContainerRef}
            onClick={handleImageClick}
            style={{
              aspectRatio: `${canvasDimensions.width} / ${canvasDimensions.height}`,
            }}
            className="relative max-w-full max-h-[580px] flex items-center justify-center shadow-2xl rounded-lg overflow-hidden border border-slate-800 bg-white select-none cursor-crosshair group"
            title="点击衣服任意位置可微调领标定位"
          >
            <img
              src={displayImage}
              alt="Flat-lay clothing preview"
              className="w-full h-full object-fill pointer-events-none transition-all duration-200"
            />

            {/* Interactive Tag & Size Bounding Box Overlay */}
            {detection && !isHoldingCompare && (
              <div
                style={{
                  left: `${(detection.tagBbox.x / canvasDimensions.width) * 100}%`,
                  top: `${(detection.tagBbox.y / canvasDimensions.height) * 100}%`,
                  width: `${(detection.tagBbox.width / canvasDimensions.width) * 100}%`,
                  height: `${(detection.tagBbox.height / canvasDimensions.height) * 100}%`,
                }}
                className="absolute border border-emerald-400 bg-emerald-500/15 rounded pointer-events-none transition-all shadow-[0_0_8px_rgba(52,211,153,0.4)] z-20"
              >
                <span className="absolute -top-4 left-0 whitespace-nowrap text-[8px] font-mono px-1 py-0.2 rounded bg-emerald-950/90 text-emerald-300 border border-emerald-500/40 opacity-75 group-hover:opacity-100 transition-opacity">
                  领标 (点击可微调)
                </span>
              </div>
            )}
          </div>
        ) : (
          /* High-End Direct Upload Empty State (No Samples Confusion) */
          <div
            onClick={() => fileInputRef.current?.click()}
            className="group relative z-10 flex flex-col items-center justify-center p-10 sm:p-14 text-center border-2 border-dashed border-slate-700/80 hover:border-emerald-500/80 rounded-2xl cursor-pointer transition-all bg-darkroom-900/60 hover:bg-darkroom-900/90 max-w-md w-full shadow-2xl backdrop-blur-sm"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 group-hover:scale-110 flex items-center justify-center text-emerald-400 mb-4 transition-transform shadow-lg shadow-emerald-950/50">
              <Upload className="w-8 h-8" />
            </div>
            <h4 className="text-base font-bold text-white mb-1.5 group-hover:text-emerald-300 transition-colors">
              点击或拖拽上传衣服平铺图
            </h4>
            <p className="text-xs text-slate-400 mb-5 max-w-xs leading-relaxed">
              支持 JPG、PNG、WebP 格式图片，自动识别领标并修改尺码。
            </p>

            <button
              type="button"
              className="px-5 py-2 rounded-xl text-xs font-semibold bg-emerald-600 group-hover:bg-emerald-500 text-white shadow-lg shadow-emerald-950/60 flex items-center gap-2 transition-colors pointer-events-none"
            >
              <Camera className="w-4 h-4" />
              <span>选择图片</span>
            </button>

            <div className="mt-5 pt-4 border-t border-slate-800/80 w-full flex items-center justify-center gap-4 text-[11px] font-mono text-slate-400">
              <span>JPG / PNG / WebP</span>
            </div>
          </div>
        )}

        {/* Floating Compare & Re-upload Controls (When Image Loaded) */}
        {hasImage && (
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            <button
              type="button"
              onMouseDown={() => setIsHoldingCompare(true)}
              onMouseUp={() => setIsHoldingCompare(false)}
              onTouchStart={() => setIsHoldingCompare(true)}
              onTouchEnd={() => setIsHoldingCompare(false)}
              className={`px-4 py-2 rounded-full font-medium text-xs shadow-lg backdrop-blur-md flex items-center gap-2 transition-all select-none cursor-pointer border ${
                isHoldingCompare
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold scale-105'
                  : 'bg-darkroom-900/90 text-slate-200 border-darkroom-700 hover:bg-darkroom-800 hover:border-slate-500'
              }`}
            >
              <Eye className="w-3.5 h-3.5 text-amber-400" />
              <span>{isHoldingCompare ? t.showingOriginal : t.holdToCompare}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-4 py-2 rounded-full font-medium text-xs shadow-lg bg-emerald-600 hover:bg-emerald-500 text-white flex items-center gap-1.5 transition-colors cursor-pointer shadow-emerald-950/50"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>更换衣服照片</span>
            </button>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* Canvas Bottom Bar Details */}
      <div className="px-4 py-2.5 bg-darkroom-850 border-t border-darkroom-800 flex items-center justify-between text-xs text-slate-400">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-emerald-400 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {settings.pureWhite ? 'RGB(255, 255, 255) Pure White' : 'Original Background Preserved'}
          </span>
          <span className="hidden md:inline text-slate-500">|</span>
          <span className="hidden md:inline font-mono text-slate-400">
            {canvasDimensions.width} × {canvasDimensions.height} px
          </span>
        </div>

        <div className="text-[11px] font-mono text-slate-400">
          平铺画板
        </div>
      </div>
    </div>
  );
};
