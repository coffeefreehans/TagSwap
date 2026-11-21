'use client';

import React, { useState, useEffect } from 'react';
import {
  X,
  Cpu,
  Sparkles,
  CheckCircle2,
  Sliders,
  Key,
  Globe,
  Server,
  Zap,
  Check,
  Code2,
  Save,
} from 'lucide-react';
import { AISettings, AIProvider } from '../types';

interface AISettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AISettings;
  onSave: (newSettings: AISettings) => void;
}

export const AISettingsModal: React.FC<AISettingsModalProps> = ({
  isOpen,
  onClose,
  settings: initialSettings,
  onSave,
}) => {
  const [form, setForm] = useState<AISettings>(initialSettings);
  const [isTesting, setIsTesting] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<{ success: boolean; latency?: number; message?: string } | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Load configuration directly from backend on modal open
  useEffect(() => {
    if (isOpen) {
      fetch('/api/ai-config')
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.config) {
            setForm((prev) => ({
              ...prev,
              ...data.config,
            }));
          }
        })
        .catch(() => {});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Test backend connectivity to the selected AI provider
  const handleTestConnection = async () => {
    setIsTesting(true);
    setTestResult(null);
    try {
      const res = await fetch('/api/ai-config/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setTestResult({
        success: Boolean(data.success),
        latency: data.latencyMs,
        message: data.message || (data.success ? '通信正常' : '连接失败'),
      });
    } catch (err: any) {
      setTestResult({
        success: false,
        message: err.message || '网络连接失败',
      });
    } finally {
      setIsTesting(false);
    }
  };

  // Persist configuration to backend server (backend/ai_config.json)
  const handleSaveToBackend = async () => {
    setIsSaving(true);
    setSaveSuccess(false);
    try {
      const res = await fetch('/api/ai-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        onSave(data.config || form);
        setSaveSuccess(true);
        setTimeout(() => {
          setSaveSuccess(false);
          onClose();
        }, 1200);
      }
    } catch (err: any) {
      alert('保存到后端失败: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-2xl bg-darkroom-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-darkroom-850 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                AI 服务与接口配置
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                  后端持久化存储
                </span>
              </h2>
              <p className="text-xs text-slate-400">
                配置自定义 API 接口、本地引擎与图像重绘参数
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-darkroom-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {/* AI Provider Switcher */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              AI 驱动引擎
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              <button
                type="button"
                onClick={() => setForm({ ...form, provider: 'custom' })}
                className={`p-2.5 rounded-xl text-left border transition-all ${
                  form.provider === 'custom'
                    ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-sm ring-1 ring-emerald-400/50'
                    : 'bg-darkroom-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-darkroom-850'
                }`}
              >
                <div className="text-xs font-bold text-slate-100 flex items-center gap-1">
                  <Code2 className="w-3.5 h-3.5 text-emerald-400" />
                  自定义 API
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-1">OpenAI 兼容</div>
              </button>

              <button
                type="button"
                onClick={() => setForm({ ...form, provider: 'local_neural' })}
                className={`p-2.5 rounded-xl text-left border transition-all ${
                  form.provider === 'local_neural'
                    ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-sm ring-1 ring-emerald-400/50'
                    : 'bg-darkroom-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-darkroom-850'
                }`}
              >
                <div className="text-xs font-bold text-slate-100 flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-sky-400" />
                  本地引擎
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-1">OCR + Telea</div>
              </button>

              <button
                type="button"
                onClick={() => setForm({ ...form, provider: 'gemini' })}
                className={`p-2.5 rounded-xl text-left border transition-all ${
                  form.provider === 'gemini'
                    ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-sm ring-1 ring-emerald-400/50'
                    : 'bg-darkroom-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-darkroom-850'
                }`}
              >
                <div className="text-xs font-bold text-slate-100 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  Gemini
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-1">1.5 Flash / Pro</div>
              </button>

              <button
                type="button"
                onClick={() => setForm({ ...form, provider: 'openai' })}
                className={`p-2.5 rounded-xl text-left border transition-all ${
                  form.provider === 'openai'
                    ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-sm ring-1 ring-emerald-400/50'
                    : 'bg-darkroom-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-darkroom-850'
                }`}
              >
                <div className="text-xs font-bold text-slate-100 flex items-center gap-1">
                  <Key className="w-3.5 h-3.5 text-indigo-400" />
                  OpenAI
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-1">官方接口</div>
              </button>

              <button
                type="button"
                onClick={() => setForm({ ...form, provider: 'comfyui' })}
                className={`p-2.5 rounded-xl text-left border transition-all ${
                  form.provider === 'comfyui'
                    ? 'bg-emerald-500/15 border-emerald-400 text-white shadow-sm ring-1 ring-emerald-400/50'
                    : 'bg-darkroom-950 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-darkroom-850'
                }`}
              >
                <div className="text-xs font-bold text-slate-100 flex items-center gap-1">
                  <Server className="w-3.5 h-3.5 text-purple-400" />
                  ComfyUI
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-1">本地 SD 服务</div>
              </button>
            </div>
          </div>

          {/* Provider Specific Configuration */}
          {form.provider === 'custom' && (
            <div className="space-y-3.5 p-4 rounded-xl bg-darkroom-950 border border-slate-800">
              <div className="text-xs font-semibold text-slate-200 flex items-center gap-1.5">
                <Code2 className="w-4 h-4 text-emerald-400" />
                自定义 API 配置 (支持 DeepSeek / Qwen / Ollama / 任意 OpenAI 兼容端点)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono text-slate-300 block mb-1">
                    API Base URL (接口地址)
                  </label>
                  <input
                    type="text"
                    placeholder="https://api.openai.com/v1"
                    value={form.customApiUrl || ''}
                    onChange={(e) => setForm({ ...form, customApiUrl: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg bg-darkroom-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-slate-300 block mb-1">
                    API Key (密钥)
                  </label>
                  <input
                    type="password"
                    placeholder="sk-..."
                    value={form.customApiKey || ''}
                    onChange={(e) => setForm({ ...form, customApiKey: e.target.value })}
                    className="w-full px-3 py-1.5 rounded-lg bg-darkroom-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-mono text-slate-300 block mb-1">
                  模型名称 (Model)
                </label>
                <input
                  type="text"
                  placeholder="deepseek-chat / gpt-4o / qwen-vl-plus"
                  value={form.customModel || ''}
                  onChange={(e) => setForm({ ...form, customModel: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-darkroom-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-slate-300 block mb-1">
                  自定义重绘提示词 / 指令 (Prompt)
                </label>
                <textarea
                  rows={2}
                  placeholder="输入自定义重绘指令..."
                  value={form.customPrompt || ''}
                  onChange={(e) => setForm({ ...form, customPrompt: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-darkroom-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>
            </div>
          )}

          {form.provider === 'local_neural' && (
            <div className="p-3.5 rounded-xl bg-darkroom-950 border border-slate-800 text-xs text-slate-300 space-y-1">
              <div className="text-emerald-400 font-semibold">本地引擎就绪</div>
              <p className="text-[11px] text-slate-400">
                使用本地深度学习 OCR 与 OpenCV Telea 算法，直接在服务器本地执行。
              </p>
            </div>
          )}

          {form.provider === 'gemini' && (
            <div className="space-y-3 p-3.5 rounded-xl bg-darkroom-950 border border-slate-800">
              <div>
                <label className="text-[11px] font-mono text-slate-300 block mb-1">
                  Gemini API Key
                </label>
                <input
                  type="password"
                  placeholder="AIzaSy..."
                  value={form.geminiApiKey || ''}
                  onChange={(e) => setForm({ ...form, geminiApiKey: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-darkroom-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-slate-300 block mb-1">模型代号</label>
                <select
                  value={form.geminiModel || 'gemini-1.5-flash'}
                  onChange={(e) => setForm({ ...form, geminiModel: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-darkroom-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="gemini-1.5-flash">gemini-1.5-flash</option>
                  <option value="gemini-1.5-pro">gemini-1.5-pro</option>
                </select>
              </div>
            </div>
          )}

          {form.provider === 'openai' && (
            <div className="space-y-3 p-3.5 rounded-xl bg-darkroom-950 border border-slate-800">
              <div>
                <label className="text-[11px] font-mono text-slate-300 block mb-1">OpenAI API Key</label>
                <input
                  type="password"
                  placeholder="sk-..."
                  value={form.openaiApiKey || ''}
                  onChange={(e) => setForm({ ...form, openaiApiKey: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-darkroom-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="text-[11px] font-mono text-slate-300 block mb-1">API Base URL</label>
                <input
                  type="text"
                  placeholder="https://api.openai.com/v1"
                  value={form.openaiBaseUrl || ''}
                  onChange={(e) => setForm({ ...form, openaiBaseUrl: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-darkroom-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
            </div>
          )}

          {form.provider === 'comfyui' && (
            <div className="space-y-3 p-3.5 rounded-xl bg-darkroom-950 border border-slate-800">
              <div>
                <label className="text-[11px] font-mono text-slate-300 block mb-1">
                  ComfyUI 服务地址
                </label>
                <input
                  type="text"
                  placeholder="http://127.0.0.1:8188"
                  value={form.comfyuiEndpoint || ''}
                  onChange={(e) => setForm({ ...form, comfyuiEndpoint: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg bg-darkroom-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
              </div>
            </div>
          )}

          {/* Inpainting Hyperparameters Fine-Tuning */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-2 flex items-center gap-1.5">
              <Sliders className="w-3.5 h-3.5 text-sky-400" />
              重绘参数设置
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-xl bg-darkroom-950 border border-slate-800">
              {/* Telea Inpaint Radius */}
              <div>
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-slate-300">重绘扩散半径</span>
                  <span className="font-mono text-emerald-400 font-bold">{form.inpaintRadius} px</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="7"
                  step="1"
                  value={form.inpaintRadius}
                  onChange={(e) => setForm({ ...form, inpaintRadius: parseInt(e.target.value, 10) })}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {/* Matting Model */}
              <div>
                <div className="text-xs text-slate-300 mb-1.5">背景抠图模型</div>
                <select
                  value={form.mattingModel || 'birefnet'}
                  onChange={(e) => setForm({ ...form, mattingModel: e.target.value as any })}
                  className="w-full px-3 py-1.5 rounded-lg bg-darkroom-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="birefnet">BiRefNet (通用高精度)</option>
                  <option value="u2net">U2-Net (快速模型)</option>
                  <option value="isnet">IS-Net (高频边缘模型)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Connection Test Output Box */}
          {testResult && (
            <div
              className={`p-3 rounded-xl border flex items-center justify-between text-xs animate-fade-in ${
                testResult.success
                  ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300'
                  : 'bg-rose-950/30 border-rose-500/40 text-rose-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{testResult.message}</span>
              </div>
              {testResult.latency !== undefined && (
                <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-black/40">
                  {testResult.latency} ms
                </span>
              )}
            </div>
          )}

          {saveSuccess && (
            <div className="p-3 rounded-xl border bg-emerald-950/40 border-emerald-500/50 text-emerald-300 text-xs flex items-center gap-2 animate-fade-in">
              <Check className="w-4 h-4 text-emerald-400" />
              <span>配置已保存至服务器 (backend/ai_config.json)</span>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3.5 bg-darkroom-850 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleTestConnection}
            disabled={isTesting}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-darkroom-950 hover:bg-darkroom-900 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium transition-colors disabled:opacity-50"
          >
            <Zap className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin text-amber-400' : 'text-emerald-400'}`} />
            <span>{isTesting ? '正在测试...' : '测试连接'}</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg text-slate-400 hover:text-slate-200 text-xs font-medium transition-colors"
            >
              取消
            </button>
            <button
              type="button"
              onClick={handleSaveToBackend}
              disabled={isSaving}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-900/40 transition-colors disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isSaving ? '正在保存...' : '保存至后端'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
