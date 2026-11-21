'use client';

import React, { useState } from 'react';
import { Sparkles, ZoomIn, Eye, CheckCircle2 } from 'lucide-react';
import { TagDetection, TagMaterial } from '../types';
import { translations, Language } from '../lib/i18n';

interface LoupeZoom300Props {
  lang: Language;
  originalPatchUrl?: string;
  inpaintedPatchUrl?: string;
  detection?: TagDetection | null;
  targetSize: string;
  material: TagMaterial;
  isProcessing?: boolean;
}

export const LoupeZoom300: React.FC<LoupeZoom300Props> = ({
  lang,
  originalPatchUrl,
  inpaintedPatchUrl,
  detection,
  targetSize,
  material,
  isProcessing = false,
}) => {
  const t = translations[lang];
  const [zoomLevel, setZoomLevel] = useState<number>(300);
  const [showOriginal, setShowOriginal] = useState<boolean>(false);

  const currentPatchUrl = showOriginal || !inpaintedPatchUrl ? originalPatchUrl : inpaintedPatchUrl;
  const originalSize = detection?.sizeBox?.originalSize || '8';

  return (
    <div className="flex flex-col h-full bg-darkroom-900 border border-darkroom-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Loupe Header */}
      <div className="px-4 py-2.5 bg-darkroom-850 border-b border-darkroom-800 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <ZoomIn className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-slate-100">{t.loupeTitle}</h3>
              <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                {zoomLevel}%
              </span>
            </div>
            <p className="text-[11px] text-slate-400">{t.loupeSubtitle}</p>
          </div>
        </div>

        {/* Zoom Level Switcher */}
        <div className="flex items-center gap-1 bg-darkroom-950 p-1 rounded-lg border border-darkroom-800 text-xs">
          {[200, 300, 400].map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setZoomLevel(lvl)}
              className={`px-2 py-0.5 rounded font-mono text-[11px] transition-colors ${
                zoomLevel === lvl
                  ? 'bg-slate-700 text-white font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {lvl}%
            </button>
          ))}
        </div>
      </div>

      {/* AI Automated Status Sub-header */}
      <div className="px-3.5 py-2 bg-darkroom-900/90 border-b border-darkroom-800 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-slate-300 text-[11px]">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>领标细节预览</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] font-mono text-slate-300">
          {targetSize === 'ORIGINAL' ? (
            <span className="text-sky-300 font-bold px-2 py-0.5 rounded bg-sky-950/80 border border-sky-500/50">
              保持原标 (原码: {originalSize})
            </span>
          ) : (
            <>
              <span className="text-slate-500">{originalSize}</span>
              <span className="text-emerald-400 font-bold">→</span>
              <span className="text-amber-400 font-bold px-1.5 py-0.2 rounded bg-amber-950/80 border border-amber-500/50">
                {showOriginal ? originalSize : targetSize}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Main Loupe Magnification Area - Pure High-Resolution Visual Inspection */}
      <div className="relative flex-1 min-h-[300px] bg-darkroom-950 flex items-center justify-center p-3 overflow-hidden checkerboard-bg">
        {/* Loading overlay */}
        {isProcessing && (
          <div className="absolute inset-0 z-30 bg-darkroom-950/80 backdrop-blur-sm flex flex-col items-center justify-center gap-2">
            <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <span className="text-xs font-mono text-emerald-400 animate-pulse">{t.processing}</span>
          </div>
        )}

        {/* Tag Canvas / Image - Clean View (Zero Bounding Boxes) */}
        <div
          className="relative transition-transform duration-200 ease-out flex items-center justify-center"
          style={{
            transform: `scale(${zoomLevel / 300})`,
          }}
        >
          {currentPatchUrl ? (
            <div className="relative rounded-lg overflow-hidden border border-slate-700 shadow-2xl select-none">
              <img
                src={currentPatchUrl}
                alt="300% Tag Loupe Crop"
                className="w-[360px] h-[360px] object-cover pointer-events-none select-none"
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-6 text-center text-slate-500 max-w-[260px]">
              <div className="p-3 rounded-full bg-slate-800/60 mb-2">
                <ZoomIn className="w-6 h-6 text-slate-500" />
              </div>
              <p className="text-xs font-semibold text-slate-300">等待上传衣服照片</p>
              <p className="text-[11px] text-slate-500 mt-1">上传衣服照片后显示局部领标视图</p>
            </div>
          )}
        </div>

        {/* Status watermark */}
        <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10 flex items-center justify-between px-3 py-1.5 rounded bg-darkroom-900/90 border border-darkroom-800 text-[11px] font-mono text-slate-300 backdrop-blur-sm">
          <div className="flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span className="text-[11px] font-medium">
              {showOriginal || targetSize === 'ORIGINAL' ? '保持原图领标' : '已改码'}
            </span>
          </div>
        </div>
      </div>

      {/* Loupe Footer Toolbar */}
      <div className="p-3 bg-darkroom-850 border-t border-darkroom-800 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setShowOriginal(!showOriginal)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
            showOriginal
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
              : 'bg-darkroom-800 text-slate-300 border-darkroom-700 hover:bg-darkroom-750'
          }`}
        >
          <Eye className="w-3.5 h-3.5" />
          {showOriginal ? t.showingOriginal : t.compareOriginal}
        </button>

        <div className="text-right">
          <span className="text-[10px] text-slate-400 block">{t.materialDetected}</span>
          <span className="text-xs font-mono font-semibold text-emerald-400">
            {material === 'woven' ? 'Woven / Fabric (织唛)' : material}
          </span>
        </div>
      </div>
    </div>
  );
};
