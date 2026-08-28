import React, { useState, useEffect } from 'react';
import { SlideItem } from '../types';
import { PRESENTATION_SLIDES } from '../data/curriculumData';
import { PresentationVisuals } from './PresentationVisuals';
import {
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  CheckCircle,
  HelpCircle,
  Award,
  Lightbulb,
  BookOpen,
  School,
  Play,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { speakTurkishText, stopSpeaking, isSpeaking } from '../utils/speech';
import { playSound } from '../utils/audio';
import confetti from 'canvas-confetti';

interface PresentationModeProps {
  soundEnabled: boolean;
  onEarnBadge: (badgeName: string) => void;
  earnedBadges: string[];
}

export const PresentationMode: React.FC<PresentationModeProps> = ({
  soundEnabled,
  onEarnBadge,
  earnedBadges
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [revealedPointsCount, setRevealedPointsCount] = useState<number>(4);
  const [speaking, setSpeaking] = useState<boolean>(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [showQuizResult, setShowQuizResult] = useState<boolean>(false);
  const [filterUnit, setFilterUnit] = useState<'all' | 'prophets' | 'mosques'>('all');

  const filteredSlides = PRESENTATION_SLIDES.filter((s) =>
    filterUnit === 'all' ? true : s.unit === filterUnit
  );

  const slide: SlideItem = filteredSlides[currentSlideIndex] || PRESENTATION_SLIDES[0];

  // Stop speech when slide changes
  useEffect(() => {
    stopSpeaking();
    setSpeaking(false);
    setSelectedQuizOption(null);
    setShowQuizResult(false);
    setRevealedPointsCount(slide.bulletPoints.length);

    if (slide.badgeEarned && !earnedBadges.includes(slide.badgeEarned)) {
      onEarnBadge(slide.badgeEarned);
    }
  }, [currentSlideIndex, filterUnit]);

  // Keyboard navigation for smart boards
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        goToNextSlide();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        goToPrevSlide();
      } else if (e.key === ' ') {
        // Space toggle speech or next point
        e.preventDefault();
        handleToggleSpeech();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideIndex, filteredSlides.length, speaking]);

  const goToNextSlide = () => {
    if (currentSlideIndex < filteredSlides.length - 1) {
      if (soundEnabled) playSound('click');
      setCurrentSlideIndex((prev) => prev + 1);
    }
  };

  const goToPrevSlide = () => {
    if (currentSlideIndex > 0) {
      if (soundEnabled) playSound('click');
      setCurrentSlideIndex((prev) => prev - 1);
    }
  };

  const handleToggleSpeech = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      const speechContent = `${slide.title}. ${slide.subtitle}. ${slide.summary} Maddeler: ${slide.bulletPoints.join('. ')}`;
      setSpeaking(true);
      speakTurkishText(
        speechContent,
        () => setSpeaking(true),
        () => setSpeaking(false),
        () => setSpeaking(false)
      );
    }
  };

  const handleQuizAnswer = (index: number) => {
    if (!slide.interactiveQuestion || showQuizResult) return;
    setSelectedQuizOption(index);
    setShowQuizResult(true);

    const isCorrect = index === slide.interactiveQuestion.correctIndex;
    if (isCorrect) {
      if (soundEnabled) playSound('correct');
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 }
      });
      if (slide.badgeEarned) {
        onEarnBadge(slide.badgeEarned);
      }
    } else {
      if (soundEnabled) playSound('wrong');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-2 sm:px-4 py-4 sm:py-6">
      {/* Top Controls: Unit Filter + Smartboard Tip */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4 bg-slate-900/80 backdrop-blur-md border border-white/10 p-3 rounded-2xl shadow-lg">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 pl-1">
            <School className="w-4 h-4 text-emerald-400" /> Ünite Filtresi:
          </span>
          <div className="flex items-center gap-1 bg-slate-950/70 p-1 rounded-xl border border-white/10 shadow-inner">
            <button
              onClick={() => {
                setFilterUnit('all');
                setCurrentSlideIndex(0);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                filterUnit === 'all'
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Tüm Konular ({PRESENTATION_SLIDES.length})
            </button>
            <button
              onClick={() => {
                setFilterUnit('prophets');
                setCurrentSlideIndex(0);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                filterUnit === 'prophets'
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Peygamberlere İman
            </button>
            <button
              onClick={() => {
                setFilterUnit('mosques');
                setCurrentSlideIndex(0);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                filterUnit === 'mosques'
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              Camilerimizi Tanıyalım
            </button>
          </div>
        </div>

        {/* Slide Counter & Voice Narration Button */}
        <div className="flex items-center gap-2">
          <button
            id="btn-slide-speech"
            onClick={handleToggleSpeech}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-xs ${
              speaking
                ? 'bg-rose-500 text-white animate-pulse shadow-[0_0_15px_rgba(244,63,94,0.4)]'
                : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]'
            }`}
          >
            {speaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            <span>{speaking ? 'Durdur' : 'Sesli Dinle'}</span>
          </button>

          <span className="text-xs font-bold text-slate-300 bg-slate-950/70 px-3 py-1.5 rounded-xl border border-white/10 shadow-xs">
            Slayt <span className="text-emerald-400 font-extrabold">{currentSlideIndex + 1}</span> / {filteredSlides.length}
          </span>
        </div>
      </div>

      {/* Main Slide Card Container */}
      <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        
        {/* Slide Header Banner */}
        <div className={`p-5 sm:p-6 border-b border-white/10 text-white relative overflow-hidden ${
          slide.unit === 'prophets'
            ? 'bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-950'
            : 'bg-gradient-to-r from-teal-950 via-indigo-950 to-slate-950'
        }`}>
          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-0.5 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                {slide.unit === 'prophets' ? '1. Ünite: Peygamberlere İman' : '2. Ünite: Camileri Tanıyalım'}
              </span>
              {slide.badgeEarned && (
                <span className="flex items-center gap-1.5 text-xs text-amber-300 bg-amber-950/70 px-3 py-0.5 rounded-full border border-amber-500/40 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                  <Award className="w-3.5 h-3.5 text-amber-400" /> Rozet: {slide.badgeEarned}
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400">
              {slide.title}
            </h2>
            <p className="text-sm sm:text-base text-emerald-300/90 font-medium mt-1">
              {slide.subtitle}
            </p>
          </div>
        </div>

        {/* Slide Body: 2 Columns on Desktop */}
        <div className="p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Summary, Bullets, Key terms (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Summary Box */}
            <div className="bg-slate-950/70 border-l-4 border-amber-400 rounded-r-2xl p-4 shadow-md border-y border-r border-white/5">
              <p className="text-slate-200 text-sm sm:text-base font-medium leading-relaxed">
                {slide.summary}
              </p>
            </div>

            {/* Bullet Points with numbers */}
            <div>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-emerald-400" /> Temel Öğrenme Maddeleri:
              </h3>
              <div className="space-y-2.5">
                {slide.bulletPoints.map((point, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 bg-slate-950/60 border border-white/10 rounded-xl p-3.5 shadow-xs hover:border-emerald-500/50 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_8px_rgba(16,185,129,0.2)]">
                      {idx + 1}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Terms Pill Bar */}
            {slide.keyTerms && slide.keyTerms.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-amber-400" /> Önemli Kavramlar:
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {slide.keyTerms.map((term, i) => (
                    <div
                      key={i}
                      className="bg-amber-950/30 border border-amber-500/30 rounded-xl p-2.5 text-xs text-amber-100 shadow-xs"
                    >
                      <strong className="font-bold text-amber-300 block text-xs mb-0.5">
                        {term.term}:
                      </strong>
                      <span className="text-slate-300 text-[11px] leading-tight">
                        {term.definition}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Classroom Tip / Discussion Corner */}
            {slide.classroomTip && (
              <div className="bg-teal-950/40 border border-teal-500/40 rounded-xl p-3.5 flex items-start gap-3 shadow-xs">
                <div className="p-2 bg-teal-500/20 text-teal-300 border border-teal-500/30 rounded-lg shrink-0">
                  <Lightbulb className="w-4 h-4 text-teal-300" />
                </div>
                <div>
                  <span className="text-xs font-bold text-teal-300 block">
                    👨‍🏫 Sınıf İçi Etkinlik & Düşünelim:
                  </span>
                  <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                    {slide.classroomTip}
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Visual Infographic & Quick Interactive Question (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Dynamic Visual Component */}
            <PresentationVisuals type={slide.visualType} />

            {/* Interactive Checkpoint Mini-Quiz on slide */}
            {slide.interactiveQuestion && (
              <div className="bg-slate-950/70 border border-white/10 rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-2 mb-2 text-slate-200">
                  <HelpCircle className="w-4 h-4 text-amber-400" />
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
                    Hızlı Pekiştirme Sorusu
                  </h4>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-100 mb-3">
                  {slide.interactiveQuestion.question}
                </p>

                <div className="space-y-2">
                  {slide.interactiveQuestion.options.map((option, oIdx) => {
                    const isSelected = selectedQuizOption === oIdx;
                    const isCorrect = oIdx === slide.interactiveQuestion?.correctIndex;
                    let btnStyle = 'bg-slate-900/90 border-white/10 text-slate-200 hover:bg-slate-800 hover:border-emerald-400/50';

                    if (showQuizResult) {
                      if (isCorrect) {
                        btnStyle = 'bg-emerald-500 text-slate-950 font-bold border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]';
                      } else if (isSelected) {
                        btnStyle = 'bg-rose-500/80 border-rose-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.3)]';
                      } else {
                        btnStyle = 'bg-slate-950/50 border-white/5 text-slate-500 opacity-50';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={showQuizResult}
                        onClick={() => handleQuizAnswer(oIdx)}
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm border transition flex items-center justify-between ${btnStyle}`}
                      >
                        <span>{option}</span>
                        {showQuizResult && isCorrect && <CheckCircle className="w-4 h-4 text-slate-950" />}
                      </button>
                    );
                  })}
                </div>

                {showQuizResult && (
                  <div className="mt-3 p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-xs animate-in fade-in shadow-[0_0_15px_rgba(16,185,129,0.15)]">
                    <p className="font-medium">
                      {slide.interactiveQuestion.explanation}
                    </p>
                  </div>
                )}
              </div>
            )}

          </div>

        </div>

        {/* Slide Navigation Bottom Bar */}
        <div className="bg-slate-950/80 border-t border-white/10 px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <button
            id="btn-prev-slide"
            onClick={goToPrevSlide}
            disabled={currentSlideIndex === 0}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition shadow-xs ${
              currentSlideIndex === 0
                ? 'bg-slate-900/40 text-slate-600 border border-white/5 cursor-not-allowed'
                : 'bg-slate-900 text-slate-200 border border-white/10 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <ChevronLeft className="w-4 h-4" /> Önceki Slayt
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-[50%] py-1">
            {filteredSlides.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => {
                  if (soundEnabled) playSound('click');
                  setCurrentSlideIndex(dotIdx);
                }}
                className={`h-2.5 rounded-full transition-all ${
                  dotIdx === currentSlideIndex
                    ? 'w-7 bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.6)]'
                    : 'w-2.5 bg-slate-700 hover:bg-slate-600'
                }`}
                title={`Slayt ${dotIdx + 1}`}
              />
            ))}
          </div>

          <button
            id="btn-next-slide"
            onClick={goToNextSlide}
            disabled={currentSlideIndex === filteredSlides.length - 1}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition shadow-xs ${
              currentSlideIndex === filteredSlides.length - 1
                ? 'bg-slate-900/40 text-slate-600 border border-white/5 cursor-not-allowed'
                : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-extrabold shadow-[0_0_15px_rgba(16,185,129,0.35)]'
            }`}
          >
            Sonraki Slayt <ChevronRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>

      </div>

      {/* Keyboard Shortcut Hint for Smart Boards */}
      <div className="mt-3 text-center text-xs text-slate-400">
        💡 İpucu: Akıllı tahta veya klavyede <strong className="text-slate-300">← Sol / Sağ → Ok Tuşları</strong> ile slaytlar arasında gezinebilir, <strong className="text-slate-300">Boşluk (Space)</strong> ile sesli dinleyebilirsiniz.
      </div>
    </div>
  );
};
