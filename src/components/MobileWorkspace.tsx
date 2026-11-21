'use client';

import React, { useState, useRef } from 'react';
import {
  Menu,
  Info,
  X,
  ShieldCheck,
  Sparkles,
  Download,
  Lock,
  ChevronDown,
  ChevronUp,
  Eye,
  CheckCircle2,
  Settings,
  Camera,
  Upload,
} from 'lucide-react';
import { SizeSystem, ComplianceSettings, TagDetection, ProcessedItem } from '../types';
import { SIZE_SYSTEM_CONFIGS } from '../lib/sizeSystems';
import { translations, Language } from '../lib/i18n';
import { LanguageSelector } from './LanguageSelector';

interface MobileWorkspaceProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  sizeSystem: SizeSystem;
  onSizeSystemChange?: (sys: SizeSystem) => void;
  activeSize: string;
  onSelectSize: (size: string) => void;
  settings: ComplianceSettings;
  onSettingsChange: (settings: ComplianceSettings) => void;
  detection?: TagDetection | null;
  originalImageUrl: string;
  processedImageUrl?: string;
  loupePatchUrl?: string;
  currentResult?: ProcessedItem;
  isProcessing: boolean;
  onSaveToPhotos: () => void;
  onOpenPricing: () => void;
  onOpenAISettings?: () => void;
  onUploadImage?: (file: File) => void;
  credits?: number;
  onSwitchToPC?: () => void;
}

export const MobileWorkspace: React.FC<MobileWorkspaceProps> = ({
  lang,
  onLanguageChange,
  sizeSystem,
  onSizeSystemChange,
  activeSize,
  onSelectSize,
  settings,
  onSettingsChange,
  detection,
  originalImageUrl,
  processedImageUrl,
  loupePatchUrl,
  currentResult,
  isProcessing,
  onSaveToPhotos,
  onOpenPricing,
  onOpenAISettings,
  onUploadImage,
  credits = 10,
  onSwitchToPC,
}) => {
  const t = translations[lang];
  const systemConfig = SIZE_SYSTEM_CONFIGS[sizeSystem];
  const [showOriginal, setShowOriginal] = useState<boolean>(false);
  const [isZoomMinimized, setIsZoomMinimized] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && onUploadImage) {
      onUploadImage(e.target.files[0]);
    }
    e.target.value = '';
  };

  const displayImage = showOriginal || !processedImageUrl ? originalImageUrl : processedImageUrl;
  const originalSize = detection?.sizeBox?.originalSize || '8';

  return (
    <div className="w-full md:max-w-[430px] mx-auto min-h-[100dvh] bg-slate-950 text-slate-100 flex flex-col relative select-none pb-6">
      {/* Mobile Top Navigation */}
      <header className="px-3.5 py-2.5 bg-darkroom-900/95 backdrop-blur-md border-b border-slate-800 flex items-center justify-between z-30 sticky top-0">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            className="w-8 h-8 rounded-lg bg-slate-850 hover:bg-slate-800 active:bg-slate-700 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="菜单导航"
          >
            <Menu className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-sm tracking-tight text-white">
              TagSwap AI
            </span>
            <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">
              PWA
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/40 active:bg-emerald-600/60 border border-emerald-500/50 text-emerald-300 text-xs font-semibold transition-all shadow-sm cursor-pointer"
            title="拍照或更换衣服照片"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>更换图片</span>
          </button>
          
          <button
            type="button"
            onClick={onOpenPricing}
            className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-850 hover:bg-slate-800 active:bg-slate-700 text-emerald-400 text-xs font-mono font-bold border border-slate-700/80 cursor-pointer shadow-sm"
            title="查看或充值点数"
          >
            <Sparkles className="w-3 h-3 text-emerald-400" />
            <span>{credits}</span>
          </button>
          
          <LanguageSelector currentLang={lang} onLanguageChange={onLanguageChange} />
        </div>
      </header>

      {/* Slide-over Mobile Sidebar Drawer */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMenuOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative w-[280px] max-w-[80vw] bg-darkroom-900 border-r border-slate-800 h-full p-4 flex flex-col justify-between shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            <div className="space-y-4">
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xs">
                    TS
                  </div>
                  <span className="font-bold text-sm text-white">TagSwap 移动工作台</span>
                </div>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-1 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Account Points Card */}
              <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-400">账户算力点数</span>
                  <span className="text-xs font-mono font-bold text-emerald-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    {credits} 点
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    onOpenPricing();
                  }}
                  className="w-full py-1.5 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center gap-1 shadow-md transition-all cursor-pointer"
                >
                  <span>充值点数 / 升级专业版</span>
                </button>
              </div>

              {/* Menu Navigation List */}
              <div className="space-y-1">
                {onOpenAISettings && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onOpenAISettings();
                    }}
                    className="w-full p-2.5 rounded-lg hover:bg-slate-800/80 flex items-center justify-between text-xs text-slate-200 transition-colors cursor-pointer text-left"
                  >
                    <span className="flex items-center gap-2">
                      <Settings className="w-4 h-4 text-sky-400" />
                      <span>AI 识别与提示词配置</span>
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">自定义</span>
                  </button>
                )}

                {onSwitchToPC && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsMenuOpen(false);
                      onSwitchToPC();
                    }}
                    className="w-full p-2.5 rounded-lg hover:bg-slate-800/80 flex items-center justify-between text-xs text-slate-200 transition-colors cursor-pointer text-left"
                  >
                    <span className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400" />
                      <span>切换电脑宽屏工作台</span>
                    </span>
                    <span className="text-[10px] text-emerald-400 font-mono">3屏矩阵</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    fileInputRef.current?.click();
                  }}
                  className="w-full p-2.5 rounded-lg hover:bg-slate-800/80 flex items-center gap-2 text-xs text-slate-200 transition-colors cursor-pointer text-left"
                >
                  <Camera className="w-4 h-4 text-amber-400" />
                  <span>拍照或从相册选图</span>
                </button>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="pt-3 border-t border-slate-800/80 text-[10px] text-slate-500 flex items-center justify-between font-mono">
              <span>TagSwap AI Mobile v1.0</span>
              <span className="text-emerald-500/80">● 在线服务就绪</span>
            </div>
          </div>
        </div>
      )}

      {/* 1. TOP ZOOM CARD: 300% Tag Zoom */}
      <div className="px-4 pt-3 z-20">
        <div className="rounded-2xl bg-darkroom-900 border border-slate-800 shadow-xl overflow-hidden">
          <div className="px-3 py-1.5 bg-darkroom-850 flex items-center justify-between border-b border-slate-800/80">
            <span className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {t.mobileZoomHeader} (300%)
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-slate-400">
                领标细节
              </span>
              <button
                onClick={() => setIsZoomMinimized(!isZoomMinimized)}
                className="text-slate-400 hover:text-white p-0.5 ml-1"
              >
                {isZoomMinimized ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {!isZoomMinimized && (
            <div className="relative h-[120px] bg-slate-950 flex items-center justify-center p-2 overflow-hidden checkerboard-bg">
              {loupePatchUrl ? (
                <div className="relative w-[280px] h-[105px] rounded-lg overflow-hidden border border-slate-700 flex items-center justify-center select-none">
                  <img
                    src={loupePatchUrl}
                    alt="300% mobile tag zoom"
                    className="w-full h-full object-cover pointer-events-none"
                  />
                  <div className="absolute bottom-1 right-1 px-1.5 py-0.2 rounded bg-darkroom-950/80 border border-darkroom-800 text-[9px] font-mono text-amber-300">
                    {originalSize} → {activeSize}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-2">
                  <span className="text-[11px] text-slate-400">等待上传衣服照片</span>
                  <span className="text-[9px] text-slate-500 mt-0.5">上传衣服照片后显示局部领标视图</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 2. CENTER CANVAS: Pure White Preview or Mobile Upload */}
      <div className="flex-1 px-4 py-3 flex flex-col items-center justify-center relative">
        {originalImageUrl ? (
          <div className="w-full max-w-[340px] aspect-square rounded-2xl bg-white shadow-2xl overflow-hidden relative border border-slate-800 flex items-center justify-center group">
            <img
              src={displayImage}
              alt="Pure white mobile preview"
              className="w-full h-full object-contain pointer-events-none"
            />

            {/* Top-Right Quick Change Badge */}
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[11px] font-medium shadow-md backdrop-blur-md bg-darkroom-900/90 hover:bg-darkroom-850 active:scale-95 text-slate-200 border border-slate-700/80 flex items-center gap-1 transition-all cursor-pointer z-20"
              title="更换照片"
            >
              <Upload className="w-3 h-3 text-emerald-400" />
              <span>更换照片</span>
            </button>

            {/* Bottom Actions Bar: Hold to Compare & Change Image */}
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20 w-[calc(100%-1.5rem)] justify-center">
              {/* Long Press Compare Button */}
              <button
                type="button"
                onMouseDown={() => setShowOriginal(true)}
                onMouseUp={() => setShowOriginal(false)}
                onTouchStart={() => setShowOriginal(true)}
                onTouchEnd={() => setShowOriginal(false)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg backdrop-blur-md flex items-center gap-1.5 transition-all select-none cursor-pointer shrink-0 ${
                  showOriginal
                    ? 'bg-amber-500 text-slate-950 font-bold scale-105'
                    : 'bg-darkroom-900/90 text-slate-200 border border-slate-700'
                }`}
              >
                <Eye className="w-3.5 h-3.5 text-amber-400" />
                <span>{showOriginal ? t.showingOriginal : t.holdToCompare}</span>
              </button>

              {/* Replace Image Button */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold shadow-lg backdrop-blur-md bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white flex items-center gap-1.5 transition-all select-none cursor-pointer shrink-0"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>更换图片</span>
              </button>
            </div>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="w-full max-w-[340px] aspect-square rounded-2xl bg-darkroom-900 shadow-2xl overflow-hidden relative border-2 border-dashed border-slate-700 hover:border-emerald-500/80 flex flex-col items-center justify-center p-6 text-center cursor-pointer transition-all"
          >
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shadow-inner mb-3">
              <Camera className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-100">拍照或上传衣服照片</p>
              <p className="text-xs text-slate-400 mt-1">自动识别领标并修改尺码</p>
            </div>
            <span className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium transition-colors shadow-lg">
              <Upload className="w-3.5 h-3.5" />
              选择照片
            </span>
          </div>
        )}
      </div>

      {/* 3. BOTTOM SHEET CONTROLS: Single Thumb Hotzone (PRD Section 3.2) */}
      <div className="mx-4 rounded-3xl bg-darkroom-900/95 backdrop-blur-xl border border-slate-800 p-4 shadow-2xl space-y-3.5">
        {/* Horizontal System Switcher for Mobile */}
        {onSizeSystemChange && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-[11px]">
            {([
              'US_NUMERIC',
              'INTL_ALPHA',
              'UK',
              'EU',
              'JP',
              'CN',
              'KIDS_AGE',
              'KIDS_HEIGHT',
              'JEANS',
              'MENS_SUIT',
            ] as SizeSystem[]).map((sys) => (
              <button
                key={sys}
                type="button"
                onClick={() => onSizeSystemChange(sys)}
                className={`px-2.5 py-1 rounded-full whitespace-nowrap font-medium transition-colors shrink-0 ${
                  sizeSystem === sys
                    ? 'bg-emerald-600 text-white font-bold shadow-sm'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {t.systems[sys]}
              </button>
            ))}
          </div>
        )}

        {/* Single Row Horizontal Capsule Size Selector */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs font-semibold text-slate-300 shrink-0">尺码</span>
          <div className="flex items-center gap-1.5">
            {/* Original Tag (Pure White BG without swap) */}
            <button
              onClick={() => onSelectSize('ORIGINAL')}
              className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-1 justify-center transition-all shrink-0 whitespace-nowrap ${
                activeSize === 'ORIGINAL'
                  ? 'bg-sky-400 text-slate-950 shadow-md ring-2 ring-sky-300'
                  : 'bg-sky-950/60 text-sky-300 border border-sky-500/40 hover:bg-sky-900/60'
              }`}
            >
              <Sparkles className="w-3 h-3 text-sky-400" />
              原图白底
            </button>

            {systemConfig.options.map((opt) => {
              const isSelected = activeSize === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => onSelectSize(opt.value)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono font-bold flex items-center justify-center transition-all shrink-0 whitespace-nowrap ${
                    isSelected
                      ? 'bg-white text-slate-950 shadow-md ring-2 ring-emerald-400'
                      : 'bg-slate-800/80 text-slate-300 border border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Compliance Toggles */}
        <div className="space-y-2 pt-1 border-t border-slate-800/80">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">Pure White</span>
            <button
              onClick={() => onSettingsChange({ ...settings, pureWhite: !settings.pureWhite })}
              className={`px-3 py-1 rounded-full text-[11px] font-bold font-mono transition-colors ${
                settings.pureWhite ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {settings.pureWhite ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300">Flat-Lay Shadow</span>
            <button
              onClick={() => onSettingsChange({ ...settings, flatLayShadow: !settings.flatLayShadow })}
              className={`px-3 py-1 rounded-full text-[11px] font-bold font-mono transition-colors ${
                settings.flatLayShadow ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {settings.flatLayShadow ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-300 flex items-center gap-1">
              Lock &lt; 100 KB
              <Lock className="w-3 h-3 text-emerald-400" />
            </span>
            <button
              onClick={() => onSettingsChange({ ...settings, lock100KB: !settings.lock100KB })}
              className={`px-3 py-1 rounded-full text-[11px] font-bold font-mono transition-colors ${
                settings.lock100KB ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
              }`}
            >
              {settings.lock100KB ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Full Width Save Button (Save to Photos) */}
        <button
          onClick={onSaveToPhotos}
          disabled={isProcessing}
          className={`w-full py-3.5 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 shadow-xl transition-all disabled:opacity-50 cursor-pointer ${
            activeSize === 'ORIGINAL'
              ? 'bg-sky-400 hover:bg-sky-300 active:bg-sky-500 text-slate-950 shadow-sky-950/60'
              : 'bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 shadow-emerald-950/60'
          }`}
        >
          <Download className="w-4 h-4" />
          <span>{activeSize === 'ORIGINAL' ? '保存原图纯白底 (保持原标)' : t.saveToPhotos}</span>
        </button>
      </div>

      {/* Hidden File Input: Always mounted for instant camera/file upload & replacement */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  );
};
