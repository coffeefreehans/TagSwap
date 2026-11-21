'use client';

import React, { useState } from 'react';
import { X, Check, Sparkles, CreditCard, ShieldCheck, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';
import { translations, Language } from '../lib/i18n';

interface BillingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  currentCredits: number;
  onAddCredits: (amount: number) => void;
}

export const BillingModal: React.FC<BillingModalProps> = ({
  isOpen,
  onClose,
  lang,
  currentCredits,
  onAddCredits,
}) => {
  const t = translations[lang];
  const [currency, setCurrency] = useState<'USD' | 'JPY'>('USD');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [isProcessingCheckout, setIsProcessingCheckout] = useState<boolean>(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleCheckout = (creditsToAdd: number) => {
    setIsProcessingCheckout(true);
    setTimeout(() => {
      setIsProcessingCheckout(false);
      setCheckoutSuccess(true);
      onAddCredits(creditsToAdd);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
      setTimeout(() => {
        setCheckoutSuccess(false);
        onClose();
      }, 1600);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-4xl bg-darkroom-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Modal Header */}
        <div className="px-6 py-5 bg-darkroom-850 border-b border-slate-800 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" />
              <h2 className="text-lg font-bold text-white">{t.pricingTitle}</h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{t.pricingSubtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            {/* Currency switch */}
            <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
              <button
                onClick={() => setCurrency('USD')}
                className={`px-2.5 py-1 rounded font-mono font-medium transition-colors ${
                  currency === 'USD' ? 'bg-slate-700 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                USD ($)
              </button>
              <button
                onClick={() => setCurrency('JPY')}
                className={`px-2.5 py-1 rounded font-mono font-medium transition-colors ${
                  currency === 'JPY' ? 'bg-slate-700 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                JPY (¥)
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Success Alert */}
        {checkoutSuccess && (
          <div className="mx-6 mt-4 p-3 rounded-lg bg-emerald-950 border border-emerald-500 text-emerald-300 text-xs flex items-center gap-2 animate-bounce">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{t.checkoutSuccess}</span>
          </div>
        )}

        {/* Pricing Cards Grid */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-5 overflow-y-auto max-h-[70vh]">
          {/* 1. Free Trial */}
          <div className="rounded-xl bg-darkroom-950 border border-slate-800 p-5 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">{t.plans.free.name}</h3>
              <p className="text-xs text-slate-400 mt-1">{t.plans.free.tagline}</p>
              <div className="my-4">
                <span className="text-2xl font-bold font-mono text-white">$0</span>
                <span className="text-xs text-slate-500"> / forever</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {t.plans.free.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => {
                onAddCredits(10);
                onClose();
              }}
              className="mt-6 w-full py-2.5 rounded-lg bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 border border-emerald-500/40 text-xs font-semibold transition-colors cursor-pointer"
            >
              {currentCredits <= 0 ? '免费补满 10 点体验算力 (+10 Credits)' : `${t.plans.free.button} (${currentCredits} left)`}
            </button>
          </div>

          {/* 2. Pay-As-You-Go ($9.99 / 50 Credits) */}
          <div className="rounded-xl bg-darkroom-950 border border-slate-700 p-5 flex flex-col justify-between relative">
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-200">{t.plans.payg.name}</h3>
              </div>
              <p className="text-xs text-slate-400 mt-1">{t.plans.payg.tagline}</p>
              <div className="my-4">
                <span className="text-2xl font-bold font-mono text-white">
                  {currency === 'USD' ? t.plans.payg.priceUSD : t.plans.payg.priceJPY}
                </span>
                <span className="text-xs text-slate-400"> / 50 Credits</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {t.plans.payg.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => handleCheckout(50)}
              disabled={isProcessingCheckout}
              className="mt-6 w-full py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isProcessingCheckout ? t.processing : t.plans.payg.button}</span>
            </button>
          </div>

          {/* 3. Pro Reseller ($14.99/mo or ¥2,200/mo) */}
          <div className="rounded-xl bg-gradient-to-b from-darkroom-850 to-darkroom-950 border-2 border-emerald-500/80 p-5 flex flex-col justify-between relative shadow-lg shadow-emerald-950/40">
            <div className="absolute -top-3 right-4 px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-bold tracking-wider uppercase">
              {t.plans.pro.badge}
            </div>
            <div>
              <h3 className="text-sm font-semibold text-emerald-300">{t.plans.pro.name}</h3>
              <p className="text-xs text-slate-400 mt-1">{t.plans.pro.tagline}</p>
              <div className="my-4">
                <span className="text-2xl font-bold font-mono text-white">
                  {currency === 'USD' ? t.plans.pro.priceUSD : t.plans.pro.priceJPY}
                </span>
                <span className="text-xs text-slate-400 block text-[11px] mt-0.5">
                  or {currency === 'USD' ? '$119/yr' : '¥17,800/年'}
                </span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {t.plans.pro.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => handleCheckout(250)}
              disabled={isProcessingCheckout}
              className="mt-6 w-full py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-950/60 transition-all cursor-pointer"
            >
              <CreditCard className="w-3.5 h-3.5" />
              <span>{isProcessingCheckout ? t.processing : t.plans.pro.button}</span>
            </button>
          </div>
        </div>

        {/* Modal Footer / Legal Compliance */}
        <div className="px-6 py-3 bg-darkroom-950 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Powered by Lemon Squeezy (Merchant of Record). Automatic VAT/GST & JP Consumption Tax compliance.</span>
          </div>
          <span className="font-mono text-slate-500">SSL 256-Bit Encrypted</span>
        </div>
      </div>
    </div>
  );
};
