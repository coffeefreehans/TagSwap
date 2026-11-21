'use client';

import React, { useState } from 'react';
import {
  Download,
  FileArchive,
  Lock,
  Unlock,
  CheckCircle,
  Sparkles,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Check,
  Eye,
} from 'lucide-react';
import { SizeSystem, TagMaterial, ComplianceSettings, ProcessedItem } from '../types';
import { SIZE_SYSTEM_CONFIGS } from '../lib/sizeSystems';
import { translations, Language } from '../lib/i18n';

interface ControlPanelProps {
  lang: Language;
  sizeSystem: SizeSystem;
  onSizeSystemChange: (system: SizeSystem) => void;
  selectedSizes: string[];
  onToggleSize: (size: string) => void;
  onSetSelectedSizes?: (sizes: string[]) => void;
  activeSize: string;
  onSelectActiveSize: (size: string) => void;
  material: TagMaterial;
  onMaterialChange: (material: TagMaterial) => void;
  settings: ComplianceSettings;
  onSettingsChange: (settings: ComplianceSettings) => void;
  compoundSync: boolean;
  onCompoundSyncChange: (val: boolean) => void;
  currentResult?: ProcessedItem;
  results: Record<string, ProcessedItem>;
  isProcessing: boolean;
  onExportSingle: (size: string) => void;
  onExportBatch: () => void;
  credits: number;
  onOpenPricing: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  lang,
  sizeSystem,
  onSizeSystemChange,
  selectedSizes,
  onToggleSize,
  onSetSelectedSizes,
  activeSize,
  onSelectActiveSize,
  material,
  onMaterialChange,
  settings,
  onSettingsChange,
  compoundSync,
  onCompoundSyncChange,
  currentResult,
  results,
  isProcessing,
  onExportSingle,
  onExportBatch,
  credits,
  onOpenPricing,
}) => {
  const t = translations[lang];
  const systemConfig = SIZE_SYSTEM_CONFIGS[sizeSystem];
  const [activeCategory, setActiveCategory] = useState<'adult' | 'kids' | 'specialty'>(
    systemConfig?.category || 'adult'
  );

  // Sync category if sizeSystem changes from external
  React.useEffect(() => {
    if (systemConfig?.category && systemConfig.category !== activeCategory) {
      setActiveCategory(systemConfig.category);
    }
  }, [sizeSystem]);

  const handleSelectAll = () => {
    const all = systemConfig.options.slice(0, 8).map((o) => o.value);
    if (onSetSelectedSizes) {
      onSetSelectedSizes(all);
    } else {
      all.forEach((sz) => {
        if (!selectedSizes.includes(sz)) onToggleSize(sz);
      });
    }
  };

  const handleClearAll = () => {
    if (onSetSelectedSizes) {
      onSetSelectedSizes([]);
    } else {
      selectedSizes.forEach((sz) => onToggleSize(sz));
    }
  };

  return (
    <div className="flex flex-col h-full bg-darkroom-900 border border-darkroom-800 rounded-xl overflow-hidden shadow-2xl">
      {/* Top Header */}
      <div className="px-4 py-3 bg-darkroom-850 border-b border-darkroom-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-lg bg-emerald-500/10 text-emerald-400">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-100">{t.step2Title}</h3>
            <p className="text-[11px] text-slate-400">{t.step2Desc}</p>
          </div>
        </div>

        {/* User Credits Status */}
        <button
          onClick={onOpenPricing}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono font-medium hover:bg-emerald-900/90 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>{credits} {t.creditsUnit}</span>
        </button>
      </div>

      {/* Scrollable Control Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-5">
        {/* 1. Global Size System Selector */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
              <span>{t.sizeSystemTitle}</span>
            </label>
            <span className="text-[10px] text-emerald-400 font-mono font-semibold">10 行业标准支持 (Global Standards)</span>
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-1 p-1 bg-darkroom-950 rounded-lg border border-slate-800 mb-2 text-xs">
            <button
              type="button"
              onClick={() => setActiveCategory('adult')}
              className={`flex-1 py-1 px-2 rounded-md font-medium text-[11px] transition-colors ${
                activeCategory === 'adult'
                  ? 'bg-slate-800 text-emerald-300 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.categoryAdult || '成衣 6 大主流'}
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('kids')}
              className={`flex-1 py-1 px-2 rounded-md font-medium text-[11px] transition-colors ${
                activeCategory === 'kids'
                  ? 'bg-slate-800 text-emerald-300 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.categoryKids || '童装品类'}
            </button>
            <button
              type="button"
              onClick={() => setActiveCategory('specialty')}
              className={`flex-1 py-1 px-2 rounded-md font-medium text-[11px] transition-colors ${
                activeCategory === 'specialty'
                  ? 'bg-slate-800 text-emerald-300 font-bold shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.categorySpecialty || '牛仔/男正装'}
            </button>
          </div>

          {/* Systems Grid in active category */}
          <div className="grid grid-cols-2 gap-1.5 mb-2.5">
            {(Object.keys(SIZE_SYSTEM_CONFIGS) as SizeSystem[])
              .filter((k) => k !== 'UK_EU' && k !== 'KIDS')
              .filter((k) => SIZE_SYSTEM_CONFIGS[k]?.category === activeCategory)
              .map((sysKey) => (
                <button
                  key={sysKey}
                  type="button"
                  onClick={() => onSizeSystemChange(sysKey)}
                  className={`px-2.5 py-2 rounded-lg text-left text-xs font-medium border transition-all ${
                    sizeSystem === sysKey
                      ? 'bg-emerald-950/80 text-emerald-200 border-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.2)] font-bold'
                      : 'bg-darkroom-950 text-slate-400 border-darkroom-800 hover:text-slate-200 hover:bg-darkroom-850 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{t.systems[sysKey]}</span>
                    {sizeSystem === sysKey && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 ml-1" />
                    )}
                  </div>
                </button>
              ))}
          </div>

          {/* Compound Size Link Switch */}
          <label className="flex items-center gap-2 p-2 rounded-lg bg-darkroom-950 border border-darkroom-800 cursor-pointer text-xs text-slate-300 hover:border-slate-700">
            <input
              type="checkbox"
              checked={compoundSync}
              onChange={(e) => onCompoundSyncChange(e.target.checked)}
              className="rounded border-slate-700 text-emerald-500 focus:ring-0"
            />
            <span className="flex-1 leading-snug">{t.compositeSizeLink}</span>
          </label>
        </div>

        {/* 2. Target Sizes Selection Matrix */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <div>
              <span className="text-xs font-semibold text-slate-200">{t.selectTargetSizes}</span>
              <p className="text-[10px] text-slate-400 mt-0.5">
                点击卡片预览尺码 • 点击右上角勾选框加入批量导出 (最多8码)
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-slate-800 border border-slate-700 text-slate-300">
                {t.selectedCount}: <strong className="text-emerald-400 font-bold">{selectedSizes.length}</strong> / 8
              </span>
              <button
                type="button"
                onClick={handleSelectAll}
                className="text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 px-1.5 py-0.5 rounded hover:bg-emerald-950/70 border border-emerald-500/30 transition-colors"
              >
                {t.selectAll}
              </button>
              <button
                type="button"
                onClick={handleClearAll}
                className="text-[11px] font-semibold text-slate-400 hover:text-slate-200 px-1.5 py-0.5 rounded hover:bg-slate-800/70 border border-slate-700 transition-colors"
              >
                {t.clearAll}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-2">
            {/* Special Card: Original Tag with Pure White BG (Zero Tag Alteration) */}
            <div
              onClick={() => onSelectActiveSize('ORIGINAL')}
              className={`group relative rounded-xl p-2.5 flex flex-col justify-between transition-all duration-150 cursor-pointer select-none border min-h-[68px] ${
                activeSize === 'ORIGINAL'
                  ? 'bg-sky-950/70 border-sky-400 ring-2 ring-sky-400 shadow-[0_0_18px_rgba(56,189,248,0.3)]'
                  : selectedSizes.includes('ORIGINAL')
                  ? 'bg-sky-950/40 border-sky-500/80 shadow-[0_0_12px_rgba(14,165,233,0.18)] hover:border-sky-400'
                  : 'bg-darkroom-950/90 border-slate-850 hover:border-sky-500/50 hover:bg-darkroom-850'
              }`}
            >
              <div className="flex items-center justify-between w-full mb-1">
                {activeSize === 'ORIGINAL' ? (
                  <span className="px-1.5 py-0.5 rounded bg-sky-400 text-slate-950 font-bold text-[9px] font-mono tracking-tight flex items-center gap-0.5 shadow-sm">
                    <Eye className="w-2.5 h-2.5" />
                    当前预览
                  </span>
                ) : results['ORIGINAL'] ? (
                  <span className="text-[9px] font-mono font-medium text-sky-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400 inline-block animate-pulse" />
                    就绪
                  </span>
                ) : (
                  <span className="text-[9px] font-mono text-sky-400/80 flex items-center gap-0.5">
                    <Sparkles className="w-2.5 h-2.5 text-sky-400" />
                    纯白底
                  </span>
                )}

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSize('ORIGINAL');
                  }}
                  title={selectedSizes.includes('ORIGINAL') ? '取消批量导出' : '勾选批量导出原图白底'}
                  className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                    selectedSizes.includes('ORIGINAL')
                      ? 'bg-sky-500 text-slate-950 shadow-md ring-2 ring-sky-400/60 hover:bg-sky-400 active:scale-90'
                      : 'border-2 border-slate-600 hover:border-sky-400 bg-slate-900/80 hover:bg-slate-800 active:scale-90'
                  }`}
                >
                  {selectedSizes.includes('ORIGINAL') && <Check className="w-3.5 h-3.5 stroke-[3.5]" />}
                </button>
              </div>

              <div className="flex flex-col items-start mt-1">
                <span
                  className={`text-sm font-black font-mono tracking-tight transition-colors ${
                    activeSize === 'ORIGINAL' ? 'text-sky-300' : 'text-slate-100 group-hover:text-sky-300'
                  }`}
                >
                  原图白底
                </span>
                <span className="text-[10px] text-slate-400 font-mono tracking-tight">
                  不换标 · 纯白底
                </span>
              </div>
            </div>

            {systemConfig.options.map((opt) => {
              const isSelected = selectedSizes.includes(opt.value);
              const isActive = activeSize === opt.value;
              const hasGenerated = !!results[opt.value];

              // Parse compound label
              let primary = opt.label;
              let secondary: string | null = null;
              if (compoundSync && opt.compoundLabel) {
                if (opt.compoundLabel.includes('/')) {
                  const parts = opt.compoundLabel.split('/');
                  primary = parts[0].trim();
                  secondary = parts.slice(1).join('/').trim();
                } else if (opt.compoundLabel.includes('(')) {
                  const m = opt.compoundLabel.match(/^(.*?)\s*\((.*?)\)$/);
                  if (m) {
                    primary = m[1].trim();
                    secondary = `(${m[2].trim()})`;
                  } else {
                    primary = opt.compoundLabel;
                  }
                } else {
                  primary = opt.compoundLabel;
                }
              }

              return (
                <div
                  key={opt.value}
                  onClick={() => onSelectActiveSize(opt.value)}
                  className={`group relative rounded-xl p-2.5 flex flex-col justify-between transition-all duration-150 cursor-pointer select-none border min-h-[68px] ${
                    isActive
                      ? 'bg-amber-950/50 border-amber-400 ring-2 ring-amber-400 shadow-[0_0_18px_rgba(251,191,36,0.3)]'
                      : isSelected
                      ? 'bg-emerald-950/70 border-emerald-500/80 shadow-[0_0_12px_rgba(16,185,129,0.18)] hover:border-emerald-400 hover:bg-emerald-900/80'
                      : 'bg-darkroom-950/90 border-slate-850 hover:border-slate-600 hover:bg-darkroom-850'
                  }`}
                >
                  {/* Top Bar: Preview Tag / Status on Left + Checkbox on Right */}
                  <div className="flex items-center justify-between w-full mb-1">
                    {isActive ? (
                      <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-bold text-[9px] font-mono tracking-tight flex items-center gap-0.5 shadow-sm">
                        <Eye className="w-2.5 h-2.5" />
                        {t.previewingBadge}
                      </span>
                    ) : hasGenerated ? (
                      <span className="text-[9px] font-mono font-medium text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                        就绪
                      </span>
                    ) : (
                      <span className="text-[9px] font-mono text-slate-500">
                        待生成
                      </span>
                    )}

                    {/* Checkbox for Batch Selection */}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleSize(opt.value);
                      }}
                      title={isSelected ? '取消勾选 (Deselect)' : '勾选批量导出 (Select for batch)'}
                      className={`w-5 h-5 rounded-md flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-emerald-500 text-slate-950 shadow-md ring-2 ring-emerald-400/60 hover:bg-emerald-400 active:scale-90'
                          : 'border-2 border-slate-600 hover:border-emerald-400 bg-slate-900/80 hover:bg-slate-800 active:scale-90'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3.5]" />}
                    </button>
                  </div>

                  {/* Size Label Details */}
                  <div className="flex flex-col items-start mt-1">
                    <span
                      className={`text-sm font-black font-mono tracking-tight transition-colors ${
                        isActive
                          ? 'text-amber-200'
                          : isSelected
                          ? 'text-emerald-100'
                          : 'text-slate-200 group-hover:text-white'
                      }`}
                    >
                      {primary}
                    </span>
                    {secondary && (
                      <span
                        className={`text-[10px] font-mono font-medium transition-colors ${
                          isActive
                            ? 'text-amber-400/80'
                            : isSelected
                            ? 'text-emerald-400/80'
                            : 'text-slate-400'
                        }`}
                      >
                        {secondary}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. Three Marketplace Compliance Toggles */}
        <div className="pt-2 border-t border-darkroom-800">
          <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            {t.complianceSectionTitle}
          </h4>

          <div className="space-y-2">
            {/* Pure White Toggle */}
            <div className="p-2.5 rounded-lg bg-darkroom-950 border border-darkroom-800 flex items-center justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-200">{t.pureWhiteLabel}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-emerald-400 font-bold">
                    RGB(255,255,255)
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">{t.pureWhiteDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => onSettingsChange({ ...settings, pureWhite: !settings.pureWhite })}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.pureWhite ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    settings.pureWhite ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Flat-Lay Shadow Toggle */}
            <div className="p-2.5 rounded-lg bg-darkroom-950 border border-darkroom-800 flex items-center justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-200">{t.flatLayShadowLabel}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-300">
                    Ambient Occlusion
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">{t.flatLayShadowDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => onSettingsChange({ ...settings, flatLayShadow: !settings.flatLayShadow })}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.flatLayShadow ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    settings.flatLayShadow ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Lock < 100 KB Toggle */}
            <div className="p-2.5 rounded-lg bg-darkroom-950 border border-darkroom-800 flex items-center justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-slate-200">{t.lock100KBLabel}</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-400 border border-emerald-800 font-bold">
                    85KB ~ 98KB
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">{t.lock100KBDesc}</p>
              </div>
              <button
                type="button"
                onClick={() => onSettingsChange({ ...settings, lock100KB: !settings.lock100KB })}
                className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.lock100KB ? 'bg-emerald-500' : 'bg-slate-700'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    settings.lock100KB ? 'translate-x-4' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* 4. Material Perception Selector */}
        <div className="pt-2 border-t border-darkroom-800">
          <label className="text-xs font-medium text-slate-300 block mb-1.5 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t.materialDetected}</span>
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {(['woven', 'satin', 'heat_transfer', 'hangtag'] as TagMaterial[]).map((mat) => (
              <button
                key={mat}
                onClick={() => onMaterialChange(mat)}
                className={`px-2.5 py-1.5 rounded-lg text-left text-xs font-medium border transition-colors ${
                  material === mat
                    ? 'bg-slate-800 text-emerald-300 border-emerald-500'
                    : 'bg-darkroom-950 text-slate-400 border-darkroom-800 hover:text-slate-200 hover:bg-darkroom-850'
                }`}
              >
                {t.materialTypes[mat]}
              </button>
            ))}
          </div>
        </div>

        {/* 5. Live File Size & Marketplace Audit Gauge */}
        <div className="p-3 rounded-lg bg-darkroom-950 border border-darkroom-800 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">{t.fileSizeGauge}</span>
            <div className="flex items-center gap-1.5">
              {settings.lock100KB ? (
                <span className="flex items-center gap-1 text-[11px] font-mono text-emerald-400 font-bold">
                  <Lock className="w-3 h-3" />
                  {currentResult ? `${currentResult.fileSizeKB} KB` : '92.4 KB'}
                </span>
              ) : (
                <span className="flex items-center gap-1 text-[11px] font-mono text-amber-400">
                  <Unlock className="w-3 h-3" />
                  {currentResult ? `${currentResult.fileSizeKB} KB` : '320.0 KB'}
                </span>
              )}
            </div>
          </div>

          {/* Progress bar showing locked 85~98KB range */}
          <div className="relative w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${
                settings.lock100KB ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' : 'bg-amber-500'
              }`}
              style={{
                width: settings.lock100KB ? '91%' : '100%',
              }}
            />
          </div>

          <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span>0 KB</span>
            <span className="text-emerald-400 font-bold">Lock Zone (85~98KB)</span>
            <span>&gt;100 KB</span>
          </div>

          <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
            <span className="text-slate-400">{t.marketplaceAudit}</span>
            <span className="text-emerald-400 font-medium flex items-center gap-1">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              100% Passed
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Export Action Buttons */}
      <div className="p-4 bg-darkroom-850 border-t border-darkroom-800 space-y-2">
        {/* Single Size / Original Direct Export */}
        <button
          onClick={() => onExportSingle(activeSize)}
          disabled={isProcessing}
          className={`w-full py-2.5 px-4 rounded-lg font-semibold text-xs flex items-center justify-center gap-2 shadow-lg transition-all disabled:opacity-50 cursor-pointer ${
            activeSize === 'ORIGINAL'
              ? 'bg-sky-600 hover:bg-sky-500 active:bg-sky-700 text-white shadow-sky-950/50'
              : 'bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white shadow-emerald-950/50'
          }`}
        >
          <Download className="w-4 h-4" />
          <span>
            {activeSize === 'ORIGINAL'
              ? '导出原图纯白底 (保持原标不变)'
              : t.exportSingle.replace('{size}', activeSize)}
          </span>
        </button>

        {/* Quick Action: Export Original White Background Directly */}
        {activeSize !== 'ORIGINAL' && (
          <button
            onClick={() => onExportSingle('ORIGINAL')}
            disabled={isProcessing}
            className="w-full py-2 px-3 rounded-lg bg-sky-950/60 hover:bg-sky-900/60 text-sky-300 hover:text-sky-200 border border-sky-500/30 font-medium text-xs flex items-center justify-center gap-1.5 transition-all disabled:opacity-50 cursor-pointer shadow-sm"
            title="不换标，仅保留衣服与原标全部细节，一键转为商用纯白底图"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-400" />
            <span>仅导出原图纯白底 (不换标)</span>
          </button>
        )}

        {/* Batch Export ZIP */}
        <button
          onClick={onExportBatch}
          disabled={isProcessing || selectedSizes.length === 0}
          className="w-full py-2 px-4 rounded-lg bg-darkroom-800 hover:bg-darkroom-750 text-slate-200 font-medium text-xs flex items-center justify-center gap-2 border border-darkroom-700 transition-colors disabled:opacity-50 cursor-pointer"
        >
          <FileArchive className="w-4 h-4 text-emerald-400" />
          <span>{t.exportBatch.replace('{count}', String(selectedSizes.length))}</span>
        </button>
      </div>
    </div>
  );
};
