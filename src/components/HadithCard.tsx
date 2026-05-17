/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Quote, Sparkles, Share2, Heart, Loader2, ChevronRight, ChevronLeft, Copy, Check } from "lucide-react";
import { Hadith } from "../data/hadiths";
import { cn } from "../lib/utils";
import { toCyrillic } from "../lib/scriptConverter";

interface HadithCardProps {
  hadith: Hadith;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  onShare: (hadith: Hadith) => void;
  onNext?: () => void;
  onPrev?: () => void;
  script?: 'latin' | 'cyrillic';
}

const HadithCard: React.FC<HadithCardProps> = ({ hadith, isFavorite, onToggleFavorite, onShare, onNext, onPrev, script = 'latin' }) => {
  const [insight, setInsight] = React.useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = React.useState(false);
  const [copied, setCopied] = React.useState(false);

  const t = (txt: string) => script === 'cyrillic' ? toCyrillic(txt) : txt;

  // Reset insight when hadith changes
  React.useEffect(() => {
    setInsight(null);
    setCopied(false);
  }, [hadith?.id]);

  const fetchInsight = async () => {
    if (insight || loadingInsight) return;
    setLoadingInsight(true);
    try {
      const res = await fetch("/api/gemini/insight", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hadithText: hadith.text }),
      });
      const data = await res.json();
      setInsight(data.insight);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingInsight(false);
    }
  };

  const copyToClipboard = () => {
    const text = `"${hadith.text}"\n\n— ${hadith.narrator} (${hadith.source})`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="group relative bg-[var(--card-bg,#1A1A1A)] rounded-3xl p-6 md:p-8 border border-[var(--border-color,#262626)] hover:border-spiritual-accent/30 transition-all shadow-xl"
      id={`hadith-card-${hadith.id}`}
    >
      <div className="absolute top-4 right-4 md:top-6 md:right-8 flex gap-2 md:gap-3 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <motion.button
          whileTap={{ scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          onClick={copyToClipboard}
          className="p-2.5 rounded-full border border-[var(--border-color,#333)] text-[var(--text-muted,#444)] hover:border-spiritual-accent hover:text-spiritual-accent transition-all bg-[var(--card-bg)]"
          title={t("Nusxa olish")}
        >
          {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => onToggleFavorite(hadith.id)}
          className={cn(
            "p-2.5 rounded-full border transition-all",
            isFavorite 
              ? "text-spiritual-accent bg-spiritual-accent/10 border-spiritual-accent/30" 
              : "text-[var(--text-muted,#444)] border-[var(--border_color,#333)] hover:border-spiritual-accent/50 hover:text-spiritual-accent"
          )}
          id={`fav-btn-${hadith.id}`}
        >
          <Heart 
            size={18} 
            fill={isFavorite ? "currentColor" : "none"} 
            className={cn(isFavorite && "animate-[pulse_0.4s_ease-in-out_1]")}
          />
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.8 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => onShare(hadith)}
          className="p-2.5 rounded-full border border-[var(--border-color,#333)] text-[var(--text-muted,#444)] hover:border-[var(--text-main,white)] hover:text-[var(--text-main,white)] transition-all"
          id={`share-btn-${hadith.id}`}
        >
          <Share2 size={18} />
        </motion.button>
      </div>

      <div className="flex flex-col h-full">
        <div className="text-spiritual-accent/10 mb-4 md:mb-6 group-hover:text-spiritual-accent/20 transition-colors">
          <Quote className="w-8 h-8 md:w-10 md:h-10" fill="currentColor" />
        </div>

        <p className="font-serif text-xl md:text-3xl leading-relaxed mb-6 md:mb-8 italic text-[var(--text-main,#E0E0E0)]/90 group-hover:text-[var(--text-main,white)] transition-colors">
          "{t(hadith.text)}"
        </p>

        <div className="mt-auto space-y-4">
          <div className="flex flex-row items-start md:items-center gap-6 md:gap-8 overflow-x-auto no-scrollbar pb-1">
            <div className="flex flex-col min-w-fit">
              <span className="text-[9px] md:text-[10px] text-[var(--text-muted,#444)] uppercase tracking-widest font-bold mb-1">{t('Roviy')}</span>
              <span className="text-xs md:text-sm font-medium text-spiritual-accent whitespace-nowrap">{t(hadith.narrator)}</span>
            </div>
            <div className="flex flex-col min-w-fit">
              <span className="text-[9px] md:text-[10px] text-[var(--text-muted,#444)] uppercase tracking-widest font-bold mb-1">{t('Manba')}</span>
              <span className="text-xs md:text-sm text-[var(--text-muted,#666)] font-mono whitespace-nowrap">{t(hadith.source)}</span>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--border-color,#222)] flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <AnimatePresence mode="wait">
                {!insight ? (
                  <motion.button
                    key="insight-btn"
                    onClick={fetchInsight}
                    disabled={loadingInsight}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-[var(--text-muted,#444)] hover:text-spiritual-accent text-[10px] font-bold uppercase tracking-widest transition-colors disabled:opacity-50"
                    id={`insight-btn-${hadith.id}`}
                  >
                    {loadingInsight ? (
                      <Loader2 className="animate-spin" size={14} />
                    ) : (
                      <Sparkles size={14} />
                    )}
                    {t("Tushunish oson")}
                  </motion.button>
                ) : (
                  <motion.div
                    key="insight-content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-spiritual-accent/5 rounded-2xl p-5 md:p-6 border border-spiritual-accent/10 flex-1 relative"
                  >
                    <button 
                      onClick={() => setInsight(null)}
                      className="absolute top-4 right-4 text-spiritual-accent/40 hover:text-spiritual-accent transition-colors"
                      title={t("Berkitish")}
                    >
                      <Check size={16} /> 
                    </button>
                    <div className="flex items-center gap-2 text-spiritual-accent text-[10px] font-bold uppercase tracking-widest mb-3">
                      <Sparkles size={12} /> {t("Tushunish oson")}
                    </div>
                    <p className="text-sm md:text-base text-[var(--text-main,#E0E0E0)]/80 leading-relaxed italic pr-6 text-balance">
                      {t(insight)}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Navigation buttons for desktop - hidden on mobile when insight is open or always stack differently? */}
            <div className="hidden md:flex items-center gap-2">
              {onPrev && (
                <button
                  onClick={onPrev}
                  className="flex items-center gap-1.5 text-[var(--text-muted,#444)] hover:text-spiritual-accent transition-colors group/prev"
                  id={`prev-hadith-btn-ds-${hadith.id}`}
                >
                  <div className="w-8 h-8 rounded-full border border-[var(--border-color,#333)] flex items-center justify-center group-hover/prev:border-spiritual-accent transition-colors">
                    <ChevronLeft size={16} className="group-hover/prev:-translate-x-0.5 transition-transform" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest hidden md:inline">{t('Orqaga')}</span>
                </button>
              )}

              {onNext && (
                <button
                  onClick={onNext}
                  className="flex items-center gap-1.5 text-spiritual-accent hover:text-white transition-colors group/next"
                  id={`next-hadith-btn-ds-${hadith.id}`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-widest">{t('Keyingi')}</span>
                  <div className="w-8 h-8 rounded-full border border-spiritual-accent/30 flex items-center justify-center group-hover/next:border-white transition-colors">
                    <ChevronRight size={16} className="group-hover/next:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              )}
            </div>
          </div>

          {/* Mobile specific navigation - always bottom for easier thumb reach */}
          <div className="flex md:hidden items-center justify-between border-t border-[var(--border-color)]/30 pt-4">
             {onPrev ? (
                <button
                  onClick={onPrev}
                  className="flex items-center gap-2 text-[var(--text-muted,#444)] active:text-spiritual-accent font-bold uppercase text-[10px] tracking-widest"
                >
                   <ChevronLeft size={18} /> {t('Orqaga')}
                </button>
             ) : <div />}

             {onNext ? (
                <button
                  onClick={onNext}
                  className="flex items-center gap-2 text-spiritual-accent font-bold uppercase text-[10px] tracking-widest"
                >
                   {t('Keyingi')} <ChevronRight size={18} />
                </button>
             ) : <div />}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HadithCard;
