/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Download, X, Send, Loader2 } from "lucide-react";
import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Hadith } from "../data/hadiths";
import { cn } from "../lib/utils";

interface StoryCreatorProps {
  hadith: Hadith;
  onClose: () => void;
}

export default function StoryCreator({ hadith, onClose }: StoryCreatorProps) {
  const storyRef = useRef<HTMLDivElement>(null);
  const [exporting, setExporting] = useState(false);

  const downloadImage = async () => {
    if (!storyRef.current || exporting) return;
    setExporting(true);
    
    // Add small delay to let UI update state before heavy processing
    await new Promise(r => setTimeout(r, 100));

    try {
      const dataUrl = await toPng(storyRef.current, {
        quality: 0.95,
        pixelRatio: 2, 
        skipAutoScale: true,
        cacheBust: true,
      });
      const link = document.createElement("a");
      link.download = `hadis-${hadith.id}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error(err);
      alert("Rasmni saqlashda xatolik yuz berdi. Iltimos qaytadan urunib ko'ring.");
    } finally {
      setExporting(false);
    }
  };

  const shareImage = async () => {
    if (!storyRef.current || exporting) return;
    setExporting(true);
    
    await new Promise(r => setTimeout(r, 100));

    try {
      const dataUrl = await toPng(storyRef.current, {
        quality: 0.9,
        pixelRatio: 1.5, // Slightly lower than download for faster sharing
        skipAutoScale: true,
        cacheBust: true,
      });

      const blob = await (await fetch(dataUrl)).blob();
      const file = new File([blob], `hadis-${hadith.id}.png`, { type: 'image/png' });

      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Hadis',
          text: `"${hadith.text}" — ${hadith.narrator}`,
        });
      } else if (navigator.share) {
        await navigator.share({
          title: 'Hadis',
          text: `"${hadith.text}" — ${hadith.narrator}\n\n${window.location.href}`,
        });
      }
    } catch (err) {
      console.error('Share error:', err);
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'Hadis',
            text: `"${hadith.text}" — ${hadith.narrator}`,
          });
        } catch (e) {
          console.error('Share failed completely:', e);
        }
      }
    } finally {
      setExporting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-8 overflow-y-auto"
      id="story-creator-overlay"
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-3 text-white/50 hover:text-white transition-colors z-50"
        id="close-story-creator"
      >
        <X size={32} />
      </button>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 max-w-5xl w-full py-12">
        {/* Story Canvas (9:16) */}
        <div className="flex flex-col items-center gap-2">
          <div 
            ref={storyRef}
            className="relative aspect-[9/16] w-full max-w-[340px] md:max-w-[380px] bg-[#0A0A0A] overflow-hidden rounded-3xl shadow-2xl border border-[#262626]"
            id="story-canvas"
          >
            {/* Decorative Pattern Background */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
               <div className="absolute top-0 left-0 w-full h-full text-spiritual-accent opacity-5 scale-150">
                  <svg width="100%" height="100%" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71L12 2z"/></svg>
               </div>
            </div>

            <div className="relative h-full flex flex-col p-8 md:p-12 text-center items-center justify-center">
              <p className="text-[10px] text-spiritual-accent mb-6 uppercase tracking-[0.4em] font-serif font-bold">
                Hadis Xazinasi
              </p>
              
              <p className="font-serif text-2xl md:text-3xl italic leading-relaxed text-white mb-8 px-2 drop-shadow-lg">
                "{hadith.text}"
              </p>

              <div className="mt-4 w-12 h-[1px] bg-spiritual-accent/40" />
              
              <div className="mt-8 space-y-1">
                <p className="text-[#A0A0A0] font-medium uppercase tracking-[0.2em] text-[10px]">
                  {hadith.narrator}
                </p>
                <p className="text-white/20 text-[8px] font-mono tracking-widest uppercase">
                  {hadith.source}
                </p>
              </div>

              {/* Watermark Section */}
              <div className="absolute bottom-12 inset-x-0 px-8">
                <div className="h-10 border border-[#333] rounded-full flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm">
                  <span className="text-[10px] text-[#C5A059] tracking-[0.3em] uppercase font-serif italic">Hadis Xazinasi</span>
                </div>
              </div>
            </div>
          </div>
          <p className="text-[10px] text-white/30 font-mono hidden md:block">Ko'rinish 9:16 o'lchamda</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col gap-6 w-full max-w-sm">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-3xl font-serif text-white">Story Tayyor</h3>
            <p className="text-[#888] text-sm leading-relaxed">
              Rasm Telegram yoki Instagram story uchun optimal o'lchamda tayyorlandi. Galereyaga yuklab olib ulashing.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={downloadImage}
              disabled={exporting}
              className="group flex items-center justify-center gap-3 bg-spiritual-accent text-black font-bold py-4 px-8 rounded-2xl hover:bg-white transition-all transform active:scale-95 disabled:opacity-50"
              id="download-story-btn"
            >
              {exporting ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  <span>Tayyorlanmoqda...</span>
                </>
              ) : (
                <>
                  <Download size={20} />
                  <span>Galereyaga Saqlash</span>
                </>
              )}
            </button>
            
            <button
              onClick={shareImage}
              disabled={exporting}
              className="flex items-center justify-center gap-3 bg-white/5 hover:bg-white/10 text-white font-medium py-4 px-8 rounded-2xl border border-white/10 transition-all disabled:opacity-50"
              id="share-link-btn"
            >
              {exporting ? (
                 <Loader2 className="animate-spin" size={20} />
              ) : (
                 <Send size={20} />
              )}
              Ulashish (System)
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
