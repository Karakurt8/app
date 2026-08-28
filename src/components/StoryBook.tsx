import React, { useState, useEffect } from 'react';
import { PROPHET_STORIES } from '../data/curriculumData';
import { ProphetStory } from '../types';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Volume2,
  VolumeX,
  Award,
  Sparkles,
  Heart,
  Quote,
  CheckCircle2,
  Star,
  MapPin,
  Clock
} from 'lucide-react';
import { speakTurkishText, stopSpeaking } from '../utils/speech';
import { playSound } from '../utils/audio';
import confetti from 'canvas-confetti';

interface StoryBookProps {
  soundEnabled: boolean;
  onEarnBadge: (badgeName: string) => void;
  readStories: string[];
  setReadStories: React.Dispatch<React.SetStateAction<string[]>>;
}

export const StoryBook: React.FC<StoryBookProps> = ({
  soundEnabled,
  onEarnBadge,
  readStories,
  setReadStories
}) => {
  const [selectedStoryIndex, setSelectedStoryIndex] = useState<number>(0);
  const [currentChapterIndex, setCurrentChapterIndex] = useState<number>(0);
  const [speaking, setSpeaking] = useState<boolean>(false);
  const [completedChapters, setCompletedChapters] = useState<number[]>([]);

  const story: ProphetStory = PROPHET_STORIES[selectedStoryIndex];
  const chapter = story.chapters[currentChapterIndex];

  useEffect(() => {
    stopSpeaking();
    setSpeaking(false);
    setCurrentChapterIndex(0);
    setCompletedChapters([]);
  }, [selectedStoryIndex]);

  const handleSelectStory = (idx: number) => {
    if (soundEnabled) playSound('click');
    setSelectedStoryIndex(idx);
  };

  const handleNextChapter = () => {
    if (currentChapterIndex < story.chapters.length - 1) {
      if (soundEnabled) playSound('flip');
      const newCompleted = [...completedChapters, currentChapterIndex];
      setCompletedChapters(newCompleted);
      setCurrentChapterIndex((prev) => prev + 1);
    } else {
      // Finished story!
      if (soundEnabled) playSound('badge');
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.7 }
      });
      if (!readStories.includes(story.id)) {
        const updated = [...readStories, story.id];
        setReadStories(updated);
        onEarnBadge(story.badge);
      }
    }
  };

  const handlePrevChapter = () => {
    if (currentChapterIndex > 0) {
      if (soundEnabled) playSound('flip');
      setCurrentChapterIndex((prev) => prev - 1);
    }
  };

  const handleToggleSpeech = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      setSpeaking(true);
      const textToSpeak = `${chapter.title}. ${chapter.content}. Kıssadan hisse: ${chapter.keyMoral}`;
      speakTurkishText(
        textToSpeak,
        () => setSpeaking(true),
        () => setSpeaking(false),
        () => setSpeaking(false)
      );
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-2 sm:px-4 py-4 sm:py-6">
      
      {/* Header & Prophet Selector Carousel */}
      <div className="bg-slate-900/80 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white/10 shadow-2xl mb-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-4">
          <div>
            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-[0_0_10px_rgba(245,158,11,0.2)]">
              Kıssa Bahçesi
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 mt-1.5">
              Peygamberlerimizin İbret Dolu ve Sürükleyici Kıssaları
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Cesaret, sabır, dürüstlük ve affedicilikle dolu örnek hayatları adım adım okuyun ve dinleyin.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-slate-950/70 border border-amber-500/30 px-3.5 py-1.5 rounded-2xl shadow-xs">
            <Award className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-amber-200">
              Okunan Kıssalar: <strong className="text-white">{readStories.length}</strong> / {PROPHET_STORIES.length}
            </span>
          </div>
        </div>

        {/* Prophet Story Selector Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {PROPHET_STORIES.map((item, idx) => {
            const isSel = selectedStoryIndex === idx;
            const isRead = readStories.includes(item.id);
            return (
              <button
                key={item.id}
                id={`btn-story-${item.id}`}
                onClick={() => handleSelectStory(idx)}
                className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden flex flex-col justify-between ${
                  isSel
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.35)] scale-102'
                    : isRead
                    ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-200 hover:bg-emerald-950/50'
                    : 'bg-slate-950/60 border-white/10 text-slate-300 hover:bg-white/5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${isSel ? 'text-slate-900' : 'text-slate-400'}`}>
                      Kıssa {idx + 1}
                    </span>
                    {isRead && <Star className={`w-3.5 h-3.5 fill-current ${isSel ? 'text-slate-950' : 'text-amber-400'}`} />}
                  </div>
                  <h4 className="font-extrabold text-xs sm:text-sm line-clamp-1">
                    {item.prophetName}
                  </h4>
                </div>
                <span className={`text-[11px] font-medium mt-2 line-clamp-1 ${isSel ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                  {item.theme.split(',')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Active Storybook Card */}
      <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
        
        {/* Story Header Banner */}
        <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-950 p-5 sm:p-7 text-white border-b border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-black bg-amber-400 text-slate-950 px-3 py-0.5 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.4)]">
                {story.prophetName}
              </span>
              <span className="text-xs text-emerald-300 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {story.periodOrLocation}
              </span>
            </div>

            {/* Audio narration button */}
            <button
              id="btn-voice-story"
              onClick={handleToggleSpeech}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition shadow-xs ${
                speaking
                  ? 'bg-rose-500 text-white animate-pulse shadow-[0_0_15px_rgba(244,63,94,0.4)]'
                  : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-extrabold shadow-[0_0_15px_rgba(16,185,129,0.3)]'
              }`}
            >
              {speaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              <span>{speaking ? 'Durdur' : 'Sesli Dinle'}</span>
            </button>
          </div>

          <h3 className="text-xl sm:text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400">
            {story.title}
          </h3>
          <p className="text-xs sm:text-sm text-emerald-300/90 mt-1 font-medium">
            🌟 Ana Tema: {story.theme}
          </p>
        </div>

        {/* Story Content Area */}
        <div className="p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Chapter Reading Column (8 Cols) */}
          <div className="lg:col-span-8 space-y-5">
            
            {/* Chapter Progress Tabs */}
            <div className="flex items-center gap-2 pb-3 border-b border-white/10 overflow-x-auto">
              {story.chapters.map((ch, chIdx) => (
                <button
                  key={chIdx}
                  onClick={() => {
                    if (soundEnabled) playSound('click');
                    setCurrentChapterIndex(chIdx);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    currentChapterIndex === chIdx
                      ? 'bg-emerald-500 text-slate-950 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
                      : completedChapters.includes(chIdx)
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-slate-950/60 text-slate-300 border border-white/10 hover:bg-white/5'
                  }`}
                >
                  <span>Bölüm {chIdx + 1}</span>
                  {completedChapters.includes(chIdx) && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                </button>
              ))}
            </div>

            {/* Chapter Title & Text Box */}
            <div className="space-y-4">
              <h4 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-amber-400" />
                {chapter.title}
              </h4>

              <div className="bg-slate-950/70 border border-amber-500/20 rounded-3xl p-5 sm:p-6 shadow-inner">
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-serif">
                  {chapter.content}
                </p>
              </div>

              {/* Key Moral for this chapter */}
              <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-2xl p-4 flex items-start gap-3 shadow-xs">
                <div className="p-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 rounded-xl shrink-0">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-300 block uppercase tracking-wider">
                    Kıssadan Hisse & Dersimiz:
                  </span>
                  <p className="text-xs sm:text-sm text-slate-200 mt-0.5 font-medium leading-relaxed">
                    {chapter.keyMoral}
                  </p>
                </div>
              </div>
            </div>

            {/* Story Paging Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-white/10">
              <button
                id="btn-prev-chapter"
                onClick={handlePrevChapter}
                disabled={currentChapterIndex === 0}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                  currentChapterIndex === 0
                    ? 'bg-slate-950/40 text-slate-600 border border-white/5 cursor-not-allowed'
                    : 'bg-slate-950 text-slate-200 border border-white/10 hover:bg-slate-800'
                }`}
              >
                <ChevronLeft className="w-4 h-4" /> Önceki Bölüm
              </button>

              <span className="text-xs font-semibold text-slate-400">
                Bölüm <strong className="text-emerald-400">{currentChapterIndex + 1}</strong> / {story.chapters.length}
              </span>

              <button
                id="btn-next-chapter"
                onClick={handleNextChapter}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.35)] transition"
              >
                <span>{currentChapterIndex === story.chapters.length - 1 ? 'Kıssayı Tamamla ✨' : 'Sonraki Bölüm'}</span>
                <ChevronRight className="w-4 h-4 text-slate-950" />
              </button>
            </div>

          </div>

          {/* Right Sidebar: Quranic Verse & Daily Life Lessons (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Quran Verse Box */}
            {story.quranVerse && (
              <div className="bg-gradient-to-br from-indigo-950 via-slate-950 to-teal-950 text-white rounded-3xl p-5 border border-indigo-500/30 shadow-lg">
                <div className="flex items-center gap-2 text-amber-300 text-xs font-bold mb-2">
                  <Quote className="w-4 h-4 text-amber-400" />
                  <span>Kur'an-ı Kerim'den Ayet</span>
                </div>
                
                <p className="font-serif text-right text-lg text-emerald-300 my-2 leading-loose" dir="rtl">
                  {story.quranVerse.text}
                </p>

                <p className="text-xs text-slate-200 font-medium leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-white/10">
                  {story.quranVerse.meaning}
                </p>

                <span className="text-[11px] text-indigo-300 block text-right mt-2 font-semibold">
                  — {story.quranVerse.surah}
                </span>
              </div>
            )}

            {/* Life Lessons for 5th Graders */}
            <div className="bg-slate-950/70 border border-white/10 rounded-3xl p-5 shadow-lg">
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5">
                <Heart className="w-4 h-4 text-rose-400" /> Hayatımıza Yansıyan Değerler:
              </h5>
              <ul className="space-y-2.5">
                {story.lifeLessons.map((lesson, lIdx) => (
                  <li key={lIdx} className="text-xs text-slate-200 flex items-start gap-2 leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};
