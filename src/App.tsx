/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Heart, Home, Scroll, Sparkles, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import confetti from "canvas-confetti";
import { Hadith } from "./types";
import HadithCard from "./components/HadithCard";
import StoryCreator from "./components/StoryCreator";
import { cn } from "./lib/utils";
import { toCyrillic } from "./lib/scriptConverter";

type Tab = "home" | "saved" | "explore";
type Script = "latin" | "cyrillic";
type Theme = "emerald" | "ivory";

export default function App() {
  const [hadiths, setHadiths] = useState<Hadith[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState<Tab>("home");
  const [script, setScript] = useState<Script>(() => {
    const saved = localStorage.getItem("app_script");
    return (saved as Script) || "latin";
  });
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem("app_theme");
    return (saved as Theme) || "emerald";
  });
  
  const categoryScrollRef = useRef<HTMLDivElement>(null);
  const sourceScrollRef = useRef<HTMLDivElement>(null);

  const scrollContainer = (ref: React.RefObject<HTMLDivElement>, direction: 'left' | 'right') => {
    if (ref.current) {
      const scrollAmount = 200;
      ref.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const scrollCategories = (direction: 'left' | 'right') => scrollContainer(categoryScrollRef, direction);
  const scrollSources = (direction: 'left' | 'right') => scrollContainer(sourceScrollRef, direction);
  
  const [favorites, setFavorites] = useState<number[]>(() => {
    const saved = localStorage.getItem("hadiths_favorites");
    return saved ? JSON.parse(saved) : [];
  });
  const [selectedForStory, setSelectedForStory] = useState<Hadith | null>(null);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>("Barchasi");
  const [selectedSource, setSelectedSource] = useState<string>("Barchasi");

  const [completedToday, setCompletedToday] = useState<number>(() => {
    const saved = localStorage.getItem("app_daily_count");
    const lastDate = localStorage.getItem("app_last_date");
    const today = new Date().toDateString();
    if (lastDate !== today) {
      localStorage.setItem("app_last_date", today);
      localStorage.setItem("app_daily_count", "0");
      return 0;
    }
    return saved ? parseInt(saved) : 0;
  });

  const [streak, setStreak] = useState<number>(() => {
    const saved = localStorage.getItem("app_streak");
    return saved ? parseInt(saved) : 0;
  });

  const DAILY_GOAL = 5;

  const handleHadithComplete = () => {
    setCompletedToday(prev => {
      const newVal = prev + 1;
      localStorage.setItem("app_daily_count", newVal.toString());
      if (newVal === DAILY_GOAL) {
        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.6 },
          colors: ["#C5A059", "#ffffff", "#8B7355"],
        });

        // Streak logic
        const lastGoalDate = localStorage.getItem("app_last_goal_date");
        const today = new Date().toDateString();
        if (lastGoalDate !== today) {
          const newStreak = streak + 1;
          setStreak(newStreak);
          localStorage.setItem("app_streak", newStreak.toString());
          localStorage.setItem("app_last_goal_date", today);
        }
      }
      return newVal;
    });
  };

  const t = (txt: string) => script === 'cyrillic' ? toCyrillic(txt) : txt;

  useEffect(() => {
    localStorage.setItem("app_script", script);
  }, [script]);

  useEffect(() => {
    localStorage.setItem("app_theme", theme);
    document.body.className = `theme-${theme}`;
  }, [theme]);

  useEffect(() => {
    fetch("/api/hadiths")
      .then((res) => res.json())
      .then((data) => {
        setHadiths(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    localStorage.setItem("hadiths_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const isFav = prev.includes(id);
      if (!isFav) {
        confetti({
          particleCount: 40,
          spread: 70,
          origin: { y: 0.8 },
          colors: ["#d4af37", "#ffffff"],
        });
        return [...prev, id];
      }
      return prev.filter((fid) => fid !== id);
    });
  };

  const nextHadith = () => {
    setFeaturedIndex((prev) => (prev + 1) % (search ? filteredHadiths.length : hadiths.length));
    handleHadithComplete();
    
    // Add some haptic/visual feedback
    if (window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
  };

  const prevHadith = () => {
    const listLen = search ? filteredHadiths.length : hadiths.length;
    setFeaturedIndex((prev) => (prev - 1 + listLen) % listLen);
    
    if (window.navigator.vibrate) {
      window.navigator.vibrate(10);
    }
  };

  const categories = useMemo(() => {
    const cats = Array.from(new Set(hadiths.map(h => h.category)));
    return ["Barchasi", ...cats];
  }, [hadiths]);

  const sources = ["Barchasi", "Sahihi Buxoriy", "Sahihi Muslim", "Termiziy", "Nasoi", "Abu Dovud"];

  const filteredHadiths = useMemo(() => {
    let list = hadiths;
    if (activeTab === "saved") {
      list = hadiths.filter((h) => favorites.includes(h.id));
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(
        (h) =>
          h.text.toLowerCase().includes(q) ||
          h.narrator.toLowerCase().includes(q) ||
          h.category.toLowerCase().includes(q)
      );
    }
    if (selectedCategory !== "Barchasi") {
      list = list.filter(h => h.category === selectedCategory);
    }
    if (selectedSource !== "Barchasi") {
      list = list.filter(h => h.source === selectedSource);
    }
    return list;
  }, [hadiths, activeTab, favorites, search, selectedCategory, selectedSource]);

  return (
    <div className={cn("min-h-screen pb-32 transition-colors duration-500", 
      theme === 'emerald' ? 'bg-[#051105]' : theme === 'midnight' ? 'bg-[#050511]' : theme === 'ivory' ? 'bg-[#FFFDF0]' : 'bg-[#0A0A0A]'
    )}>
      {/* Header */}
      <header className={cn("sticky top-0 z-40 backdrop-blur-xl border-b h-20 px-4 md:px-10 flex items-center justify-between transition-colors duration-300",
        theme === 'emerald' ? 'bg-[#051105]/80 border-white/5' : 'bg-[#FFFDF0]/80 border-black/5'
      )}>
        <div className="flex items-center gap-6">
          <div className="flex flex-col">
            <h1 className={cn("text-2xl md:text-3xl font-serif italic tracking-tighter leading-none flex items-baseline gap-1",
              theme === 'emerald' ? 'text-white' : 'text-emerald-900'
            )}>
              Hadis<span className="text-spiritual-accent">Xazinasi</span>
            </h1>
            <p className="text-[8px] md:text-[10px] uppercase tracking-[0.4em] text-spiritual-accent font-bold opacity-60">
              {t('Ilm va Hikmat')}
            </p>
          </div>
          
          <div className="relative flex-1 max-w-xs ml-8 hidden lg:block">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={16} />
            <input
              type="text"
              placeholder={t("Qidirish...")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent border-none py-2 pl-8 pr-6 text-sm text-[var(--text-main)] focus:outline-none placeholder-[var(--text-muted)]"
              id="search-input"
            />
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
           {/* Daily Target */}
           <div className="hidden sm:flex items-center gap-4 mr-4">
              <div className="flex flex-col items-end">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{t('Kunlik maqsad')}</span>
                  <span className="text-sm font-serif italic text-spiritual-accent">{completedToday}/{DAILY_GOAL}</span>
                </div>
                <div className="w-24 h-1 bg-white/5 rounded-full mt-1 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min((completedToday / DAILY_GOAL) * 100, 100)}%` }}
                    className="h-full bg-spiritual-accent"
                  />
                </div>
              </div>
              
              {streak > 0 && (
                <div className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-spiritual-accent/10 border border-spiritual-accent/20">
                  <span className="text-spiritual-accent text-xs font-bold leading-none">{streak}</span>
                  <Sparkles size={12} className="text-spiritual-accent" />
                </div>
              )}
           </div>

           {/* Script Toggle */}
           <button 
             onClick={() => setScript(s => s === 'latin' ? 'cyrillic' : 'latin')}
             className={cn("text-[10px] font-bold uppercase tracking-widest transition-colors border px-2.5 py-1.5 rounded-lg",
               theme === 'emerald' ? 'text-[#666] hover:text-spiritual-accent border-white/10' : 'text-emerald-900/60 hover:text-emerald-900 border-emerald-900/10'
             )}
             id="script-toggle"
           >
             {script === 'latin' ? 'LAT' : 'KRI'}
           </button>

           {/* Theme Toggle Switch */}
           <button 
             onClick={() => setTheme(t => t === 'emerald' ? 'ivory' : 'emerald')}
             className={cn("relative w-12 h-6 rounded-full transition-colors duration-300",
               theme === 'emerald' ? 'bg-emerald-900/50' : 'bg-emerald-100'
             )}
             id="theme-toggle"
           >
              <motion.div 
                animate={{ x: theme === 'emerald' ? 2 : 26 }}
                className={cn("absolute top-1 w-4 h-4 rounded-full shadow-sm",
                  theme === 'emerald' ? 'bg-white' : 'bg-emerald-900'
                )}
              />
           </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8 md:py-20 text-[var(--text-main)]">
        <div className="mb-16 text-center">
          <div className="mb-6 inline-block bg-spiritual-accent/10 text-spiritual-accent px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase border border-spiritual-accent/30">
            {activeTab === "home" ? t("Sahih al-Buxoriy & Muslim") : activeTab === "saved" ? t("Mening Kutubxonam") : t("Kashf qiling")}
          </div>
          
          <h2 className="text-3xl md:text-7xl font-serif italic mb-6 leading-tight text-[var(--text-main)] px-2">
            {activeTab === "home" ? (
              <>{t("Amallar")} <span className="text-spiritual-accent">{t("niyatga")}</span> {t("bog'liqdir")}</>
            ) : activeTab === "saved" ? (
              <>{t("Saqlangan")} <span className="text-spiritual-accent">{t("hikmatlar")}</span></>
            ) : (
              <>{t("Sahih")} <span className="text-spiritual-accent">{t("ilmlar")}</span></>
            )}
          </h2>
          <p className="text-[#666] max-w-2xl mx-auto text-sm md:text-base italic leading-relaxed">
            {t("Bizning loyiha orqali imomlarimizdan qolgan eng ishonchli sahih hadislarni o'rganing va ularni qalbingizga muhrlang.")}
          </p>
          
          {/* Mobile Search */}
          <div className="relative mt-8 md:hidden max-w-sm mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" size={18} />
            <input
              type="text"
              placeholder={t("Qidiruv...")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={cn("w-full rounded-2xl py-4 pl-12 pr-6 text-sm focus:outline-none backdrop-blur-md transition-all",
                theme === 'emerald' ? "bg-white/5 border border-white/10" : "bg-emerald-900/5 border border-emerald-900/10"
              )}
              id="mobile-search-input"
            />
          </div>
        </div>

        <div className="mb-10 -mx-4 md:mx-0">
          <div className="flex flex-col gap-6 px-4 md:px-0">
            {/* Categories scrollable list */}
            <div className="flex flex-col gap-3 relative group">
              <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-spiritual-accent/60">{t("Mavzular")}</span>
                <div className="flex items-center gap-3">
                  {selectedCategory !== "Barchasi" && (
                    <button onClick={() => setSelectedCategory("Barchasi")} className="text-[9px] font-bold text-spiritual-accent uppercase">{t("Tozalash")}</button>
                  )}
                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => scrollCategories('left')}
                      className="w-9 h-9 md:w-8 md:h-8 flex items-center justify-center rounded-lg bg-spiritual-accent/10 text-spiritual-accent hover:bg-spiritual-accent/20 transition-colors active:scale-90"
                    >
                      <ChevronLeft size={18} className="md:size-3.5" />
                    </button>
                    <button 
                      onClick={() => scrollCategories('right')}
                      className="w-9 h-9 md:w-8 md:h-8 flex items-center justify-center rounded-lg bg-spiritual-accent/10 text-spiritual-accent hover:bg-spiritual-accent/20 transition-colors active:scale-90"
                    >
                      <ChevronRight size={18} className="md:size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
              <div 
                ref={categoryScrollRef}
                className="flex gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth -mx-4 px-4 md:mx-0 md:px-0"
              >
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setFeaturedIndex(0);
                    }}
                    className={cn(
                      "px-5 py-2.5 rounded-2xl text-xs whitespace-nowrap transition-all border active:scale-95 touch-manipulation",
                      selectedCategory === cat 
                        ? "bg-spiritual-accent text-emerald-950 border-spiritual-accent font-bold shadow-lg shadow-spiritual-accent/20" 
                        : theme === 'emerald' 
                          ? "bg-white/5 text-white/50 border-white/10" 
                          : "bg-emerald-900/5 text-emerald-950/50 border-emerald-900/10"
                    )}
                  >
                    {t(cat)}
                  </button>
                ))}
              </div>
            </div>

            {/* Sources scrollable list */}
            <div className="hidden md:flex flex-col gap-3 relative group">
               <div className="flex items-center justify-between px-1">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-spiritual-accent/60">{t("Manbalar")}</span>
                <div className="flex items-center gap-3">
                  {selectedSource !== "Barchasi" && (
                    <button onClick={() => setSelectedSource("Barchasi")} className="text-[9px] font-bold text-spiritual-accent uppercase">{t("Tozalash")}</button>
                  )}
                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => scrollSources('left')}
                      className="w-9 h-9 md:w-8 md:h-8 flex items-center justify-center rounded-lg bg-spiritual-accent/10 text-spiritual-accent hover:bg-spiritual-accent/20 transition-colors active:scale-90"
                    >
                      <ChevronLeft size={18} className="md:size-3.5" />
                    </button>
                    <button 
                      onClick={() => scrollSources('right')}
                      className="w-9 h-9 md:w-8 md:h-8 flex items-center justify-center rounded-lg bg-spiritual-accent/10 text-spiritual-accent hover:bg-spiritual-accent/20 transition-colors active:scale-90"
                    >
                      <ChevronRight size={18} className="md:size-3.5" />
                    </button>
                  </div>
                </div>
              </div>
              <div 
                ref={sourceScrollRef}
                className="flex gap-2 overflow-x-auto pb-2 no-scrollbar scroll-smooth -mx-4 px-4 md:mx-0 md:px-0"
              >
                {sources.map(src => (
                  <button
                    key={src}
                    onClick={() => {
                      setSelectedSource(src);
                      setFeaturedIndex(0);
                    }}
                    className={cn(
                      "px-5 py-2.5 rounded-2xl text-xs whitespace-nowrap transition-all border active:scale-95 touch-manipulation",
                      selectedSource === src 
                        ? "bg-spiritual-accent text-emerald-950 border-spiritual-accent font-bold shadow-lg shadow-spiritual-accent/20" 
                        : theme === 'emerald' 
                          ? "bg-white/5 text-white/50 border-white/10" 
                          : "bg-emerald-900/5 text-emerald-950/50 border-emerald-900/10"
                    )}
                  >
                    {t(src)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="max-w-3xl mx-auto py-12 space-y-8">
             {[1, 2].map(i => (
               <div key={i} className={cn("rounded-[32px] p-8 md:p-12 border border-dashed flex flex-col gap-6",
                 theme === 'emerald' ? "bg-white/[0.02] border-white/10" : "bg-emerald-900/[0.02] border-emerald-900/10"
               )}>
                  <div className="w-12 h-12 rounded-2xl bg-spiritual-accent/10 animate-pulse" />
                  <div className="space-y-3">
                    <div className="h-4 bg-spiritual-accent/10 w-full rounded-full animate-pulse" />
                    <div className="h-4 bg-spiritual-accent/10 w-5/6 rounded-full animate-pulse" />
                    <div className="h-4 bg-spiritual-accent/10 w-4/6 rounded-full animate-pulse" />
                  </div>
                  <div className="flex gap-4 pt-4">
                    <div className="h-8 w-24 bg-spiritual-accent/5 rounded-xl animate-pulse" />
                    <div className="h-8 w-24 bg-spiritual-accent/5 rounded-xl animate-pulse" />
                  </div>
               </div>
             ))}
          </div>
        ) : activeTab === "home" && !search && selectedCategory === "Barchasi" && selectedSource === "Barchasi" ? (
           <div className="max-w-3xl mx-auto">
              <AnimatePresence mode="wait">
                <HadithCard
                  key={hadiths[featuredIndex]?.id || "empty"}
                  hadith={hadiths[featuredIndex]}
                  isFavorite={favorites.includes(hadiths[featuredIndex]?.id)}
                  onToggleFavorite={toggleFavorite}
                  onShare={(h) => setSelectedForStory(h)}
                  onNext={nextHadith}
                  onPrev={prevHadith}
                  script={script}
                />
              </AnimatePresence>
           </div>
        ) : filteredHadiths.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
             <div className="w-16 h-16 rounded-full bg-spiritual-accent/10 flex items-center justify-center text-spiritual-accent mb-6">
                <Search size={32} />
             </div>
             <h3 className="text-xl font-serif italic mb-2">{t("Hech narsa topilmadi")}</h3>
             <p className="text-[var(--text-muted)] text-sm max-w-xs">{t("Filtrlarni o'zgartirib ko'ring yoki boshqa so'z bilan qidirib ko'ring.")}</p>
             <button 
               onClick={() => {
                setSearch("");
                setSelectedCategory("Barchasi");
                setSelectedSource("Barchasi");
               }}
               className="mt-6 text-spiritual-accent text-sm font-bold border-b border-spiritual-accent/30 pb-0.5"
             >
               {t("Filtrlarni tozalash")}
             </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <AnimatePresence mode="popLayout">
              {filteredHadiths.map((hadith) => (
                <HadithCard
                  key={hadith.id}
                  hadith={hadith}
                  isFavorite={favorites.includes(hadith.id)}
                  onToggleFavorite={toggleFavorite}
                  onShare={(h) => setSelectedForStory(h)}
                  script={script}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* Navigation Bar / Footer Tabs */}
      <footer className={cn("fixed bottom-0 inset-x-0 z-50 h-[72px] sm:h-20 border-t backdrop-blur-xl transition-all duration-300",
         theme === 'ivory' ? 'bg-[#FFFDF0]/80 border-emerald-900/5' : 'bg-[#051105]/95 border-white/5'
      )}>
        <div className="active-glow absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[1px] bg-spiritual-accent blur-[2px]" />
        
        <div className="max-w-md mx-auto h-full flex items-center justify-between px-6">
          <NavButton
            active={activeTab === "home"}
            onClick={() => setActiveTab("home")}
            icon={<div className={activeTab === "home" ? "text-spiritual-accent" : (theme === 'ivory' ? "text-[#888]" : "text-white")}><Home size={22} /></div>}
            label={t("Asosiy")}
            id="nav-home"
            theme={theme}
          />
          <NavButton
            active={activeTab === "explore"}
            onClick={() => setActiveTab("explore")}
            icon={<div className={activeTab === "explore" ? "text-spiritual-accent" : (theme === 'ivory' ? "text-[#888]" : "text-white")}><Sparkles size={22} /></div>}
            label={t("Turkumlar")}
            id="nav-explore"
            theme={theme}
          />
          <div className="relative">
            <NavButton
              active={activeTab === "saved"}
              onClick={() => setActiveTab("saved")}
              icon={<div className={activeTab === "saved" ? "text-spiritual-accent" : (theme === 'ivory' ? "text-[#888]" : "text-white")}><Heart size={22} /></div>}
              label={t("Xatcho'p")}
              id="nav-saved"
              theme={theme}
            />
            {favorites.length > 0 && (
              <span className="absolute top-2 right-4 w-4 h-4 bg-spiritual-accent text-black text-[9px] font-bold rounded-full flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AnimatePresence>
        {selectedForStory && (
          <StoryCreator
            hadith={selectedForStory}
            onClose={() => setSelectedForStory(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function NavButton({
  active,
  onClick,
  icon,
  label,
  id,
  theme
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  id: string;
  theme: Theme;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative flex flex-col items-center justify-center py-3 px-6 rounded-full transition-all gap-1",
        active ? "text-spiritual-accent" : (theme === 'ivory' ? "text-[#888] hover:text-[#444]" : "text-white/40 hover:text-white/60")
      )}
      id={id}
    >
      {active && (
        <motion.div
          layoutId="nav-pill"
          className={cn("absolute inset-0 rounded-full z-0", 
            theme === 'ivory' ? "bg-spiritual-accent/5" : "bg-white/5"
          )}
          transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
        />
      )}
      <div className="relative z-10">{icon}</div>
      <span className={cn(
        "relative z-10 text-[9px] font-bold tracking-widest",
        active ? "text-spiritual-accent" : (theme === 'ivory' ? "text-[#888]" : "text-white")
      )}>
        {label}
      </span>
    </button>
  );
}
