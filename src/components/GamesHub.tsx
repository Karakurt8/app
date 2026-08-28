import React, { useState } from 'react';
import {
  Gamepad2,
  Building,
  ShieldCheck,
  Book,
  Trophy,
  CheckCircle,
  XCircle,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Award,
  Zap,
  Timer,
  ChevronRight
} from 'lucide-react';
import { QUIZ_QUESTIONS, PROPHET_TRAITS, HOLY_BOOKS, MOSQUE_PARTS } from '../data/curriculumData';
import { playSound } from '../utils/audio';
import confetti from 'canvas-confetti';

interface GamesHubProps {
  soundEnabled: boolean;
  onEarnBadge: (badgeName: string) => void;
  earnedBadges: string[];
}

type ActiveGame = 'mosque-builder' | 'sefit-wheel' | 'books-match' | 'championship-quiz';

export const GamesHub: React.FC<GamesHubProps> = ({
  soundEnabled,
  onEarnBadge,
  earnedBadges
}) => {
  const [activeGame, setActiveGame] = useState<ActiveGame>('championship-quiz');

  return (
    <div className="max-w-6xl mx-auto px-2 sm:px-4 py-4 sm:py-6">
      
      {/* Header & Game Selector Bar */}
      <div className="bg-slate-900/80 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white/10 shadow-2xl mb-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-[0_0_10px_rgba(99,102,241,0.2)]">
                Eğlenceli Oyunlar & Alıştırmalar
              </span>
              <span className="text-xs text-amber-300 bg-amber-500/20 border border-amber-500/30 px-2.5 py-0.5 rounded-full font-semibold shadow-[0_0_10px_rgba(245,158,11,0.15)]">
                Öğrenmeyi Pekiştir!
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 mt-1.5">
              Ders Oyunları ile Bilgini Test Et ve Eğlen!
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Cami bölümlerini eşleştirin, SEFİT sıfatlarını çözün ve Büyük Bilgi Yarışmasında şampiyon olun.
            </p>
          </div>
        </div>

        {/* 4 Game Mode Switcher */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          
          {/* Game 1: Bilgi Yarışması */}
          <button
            id="btn-game-quiz"
            onClick={() => {
              if (soundEnabled) playSound('click');
              setActiveGame('championship-quiz');
            }}
            className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
              activeGame === 'championship-quiz'
                ? 'bg-amber-400 text-slate-950 border-white shadow-[0_0_20px_rgba(245,158,11,0.4)] ring-2 ring-amber-400/50'
                : 'bg-slate-950/60 border-white/10 text-slate-300 hover:bg-white/5'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <Trophy className="w-5 h-5" />
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${activeGame === 'championship-quiz' ? 'bg-black/20 text-slate-950' : 'bg-white/10 text-slate-300'}`}>
                10 Soru
              </span>
            </div>
            <div>
              <h4 className="font-extrabold text-xs sm:text-sm">Büyük Bilgi Yarışması</h4>
              <p className={`text-[11px] mt-0.5 ${activeGame === 'championship-quiz' ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                Jokerler ve Puanlama
              </p>
            </div>
          </button>

          {/* Game 2: Cami Mimarı */}
          <button
            id="btn-game-mosque"
            onClick={() => {
              if (soundEnabled) playSound('click');
              setActiveGame('mosque-builder');
            }}
            className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
              activeGame === 'mosque-builder'
                ? 'bg-emerald-500 text-slate-950 border-white shadow-[0_0_20px_rgba(16,185,129,0.4)] ring-2 ring-emerald-400/50'
                : 'bg-slate-950/60 border-white/10 text-slate-300 hover:bg-white/5'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <Building className="w-5 h-5" />
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${activeGame === 'mosque-builder' ? 'bg-black/20 text-slate-950' : 'bg-white/10 text-slate-300'}`}>
                Eşleştir
              </span>
            </div>
            <div>
              <h4 className="font-extrabold text-xs sm:text-sm">Cami Mimarı Oyunu</h4>
              <p className={`text-[11px] mt-0.5 ${activeGame === 'mosque-builder' ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                Bölümleri Doğru Tanı
              </p>
            </div>
          </button>

          {/* Game 3: SEFİT Sıfatları */}
          <button
            id="btn-game-sefit"
            onClick={() => {
              if (soundEnabled) playSound('click');
              setActiveGame('sefit-wheel');
            }}
            className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
              activeGame === 'sefit-wheel'
                ? 'bg-indigo-500 text-slate-950 border-white shadow-[0_0_20px_rgba(99,102,241,0.4)] ring-2 ring-indigo-400/50'
                : 'bg-slate-950/60 border-white/10 text-slate-300 hover:bg-white/5'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <ShieldCheck className="w-5 h-5" />
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${activeGame === 'sefit-wheel' ? 'bg-black/20 text-slate-950' : 'bg-white/10 text-slate-300'}`}>
                5 Sıfat
              </span>
            </div>
            <div>
              <h4 className="font-extrabold text-xs sm:text-sm">SEFİT Sıfat Dedektifi</h4>
              <p className={`text-[11px] mt-0.5 ${activeGame === 'sefit-wheel' ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                Olay - Sıfat Eşleştir
              </p>
            </div>
          </button>

          {/* Game 4: Kutsal Kitaplar */}
          <button
            id="btn-game-books"
            onClick={() => {
              if (soundEnabled) playSound('click');
              setActiveGame('books-match');
            }}
            className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
              activeGame === 'books-match'
                ? 'bg-teal-400 text-slate-950 border-white shadow-[0_0_20px_rgba(45,212,191,0.4)] ring-2 ring-teal-400/50'
                : 'bg-slate-950/60 border-white/10 text-slate-300 hover:bg-white/5'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <Book className="w-5 h-5" />
              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${activeGame === 'books-match' ? 'bg-black/20 text-slate-950' : 'bg-white/10 text-slate-300'}`}>
                Kitap & Suhuf
              </span>
            </div>
            <div>
              <h4 className="font-extrabold text-xs sm:text-sm">İlahi Kitaplar Sandığı</h4>
              <p className={`text-[11px] mt-0.5 ${activeGame === 'books-match' ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                Peygamber & Sayfa Eşle
              </p>
            </div>
          </button>

        </div>
      </div>

      {/* Render Active Game */}
      {activeGame === 'championship-quiz' && (
        <ChampionshipQuizGame
          soundEnabled={soundEnabled}
          onEarnBadge={onEarnBadge}
        />
      )}

      {activeGame === 'mosque-builder' && (
        <MosqueBuilderGame
          soundEnabled={soundEnabled}
          onEarnBadge={onEarnBadge}
        />
      )}

      {activeGame === 'sefit-wheel' && (
        <SefitTraitsGame
          soundEnabled={soundEnabled}
          onEarnBadge={onEarnBadge}
        />
      )}

      {activeGame === 'books-match' && (
        <BooksMatchingGame
          soundEnabled={soundEnabled}
          onEarnBadge={onEarnBadge}
        />
      )}

    </div>
  );
};

/* =========================================================================
   1. BÜYÜK 5. SINIF BİLGİ YARIŞMASI
   ========================================================================= */
const ChampionshipQuizGame: React.FC<{ soundEnabled: boolean; onEarnBadge: (badge: string) => void }> = ({
  soundEnabled,
  onEarnBadge
}) => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answered, setAnswered] = useState<boolean>(false);
  const [fiftyFiftyUsed, setFiftyFiftyUsed] = useState<boolean>(false);
  const [hintUsed, setHintUsed] = useState<boolean>(false);
  const [eliminatedOptions, setEliminatedOptions] = useState<number[]>([]);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const question = QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (index: number) => {
    if (answered || isFinished) return;
    setSelectedOption(index);
    setAnswered(true);

    const isCorrect = index === question.correctIndex;
    if (isCorrect) {
      if (soundEnabled) playSound('correct');
      setScore((prev) => prev + 10);
    } else {
      if (soundEnabled) playSound('wrong');
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      if (soundEnabled) playSound('click');
      setCurrentIdx((prev) => prev + 1);
      setSelectedOption(null);
      setAnswered(false);
      setEliminatedOptions([]);
      setShowHint(false);
    } else {
      // Finished
      setIsFinished(true);
      if (soundEnabled) playSound('victory');
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.6 }
      });
      if (score >= 70) {
        onEarnBadge('Bilgi Şampiyonu');
      }
    }
  };

  const handleUseFiftyFifty = () => {
    if (fiftyFiftyUsed || answered) return;
    setFiftyFiftyUsed(true);
    if (soundEnabled) playSound('click');
    const wrongIndices = question.options
      .map((_, i) => i)
      .filter((i) => i !== question.correctIndex);
    const toEliminate = wrongIndices.slice(0, 2);
    setEliminatedOptions(toEliminate);
  };

  const handleUseHint = () => {
    if (hintUsed || answered) return;
    setHintUsed(true);
    setShowHint(true);
    if (soundEnabled) playSound('click');
  };

  const handleRestart = () => {
    if (soundEnabled) playSound('click');
    setCurrentIdx(0);
    setScore(0);
    setSelectedOption(null);
    setAnswered(false);
    setFiftyFiftyUsed(false);
    setHintUsed(false);
    setEliminatedOptions([]);
    setShowHint(false);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl text-center max-w-2xl mx-auto animate-in zoom-in-95">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-[0_0_25px_rgba(245,158,11,0.5)] mb-4">
          <Trophy className="w-10 h-10" />
        </div>
        <span className="text-xs font-black text-amber-300 bg-amber-500/20 border border-amber-500/30 px-3 py-1 rounded-full uppercase tracking-wider shadow-[0_0_10px_rgba(245,158,11,0.2)]">
          Yarışma Tamamlandı!
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 mt-2">
          Tebrikler, Harika Bir Sonuç!
        </h3>
        <p className="text-sm text-slate-300 mt-1">
          5. Sınıf Peygamberlere İman ve Camilerimiz konusundaki performansın:
        </p>

        <div className="my-6 p-5 rounded-2xl bg-slate-950/80 border border-white/10 max-w-sm mx-auto shadow-inner">
          <div className="text-4xl font-black text-emerald-400 mb-1 drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]">
            {score} / 100 Puan
          </div>
          <span className="text-xs font-bold text-slate-400">
            Toplam 10 Soruda {score / 10} Doğru
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleRestart}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-[0_0_20px_rgba(16,185,129,0.4)] transition"
          >
            <RotateCcw className="w-4 h-4 text-slate-950" /> Yeniden Başla
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl p-5 sm:p-8 border border-white/10 shadow-2xl">
      
      {/* Quiz Top bar: Progress, Score, Jokers */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold bg-slate-950/70 text-slate-200 px-3.5 py-1.5 rounded-xl border border-white/10">
            Soru <strong className="text-emerald-400">{currentIdx + 1}</strong> / {QUIZ_QUESTIONS.length}
          </span>
          <span className="text-xs font-bold text-amber-300 bg-amber-500/20 px-3.5 py-1.5 rounded-xl border border-amber-500/30">
            Puan: <strong className="text-white">{score}</strong>
          </span>
        </div>

        {/* Joker Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleUseFiftyFifty}
            disabled={fiftyFiftyUsed || answered}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1 ${
              fiftyFiftyUsed
                ? 'bg-slate-950/40 text-slate-600 border-white/5 line-through'
                : 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
            }`}
            title="İki Yanlış Şıkkı Eler"
          >
            <Zap className="w-3.5 h-3.5 text-amber-400" /> Joker: %50
          </button>

          <button
            onClick={handleUseHint}
            disabled={hintUsed || answered}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition flex items-center gap-1 ${
              hintUsed
                ? 'bg-slate-950/40 text-slate-600 border-white/5 line-through'
                : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40 hover:bg-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.2)]'
            }`}
            title="Bilge İpucu Verir"
          >
            <HelpCircle className="w-3.5 h-3.5 text-indigo-400" /> Joker: İpucu
          </button>
        </div>
      </div>

      {/* Question Text */}
      <div className="mb-6">
        <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1.5">
          {question.category === 'prophets' ? '📖 1. Ünite: Peygamberlere İman' : '🕌 2. Ünite: Camilerimiz'}
        </span>
        <h3 className="text-base sm:text-xl font-bold text-white leading-snug">
          {question.question}
        </h3>
      </div>

      {/* Hint Alert if used */}
      {showHint && (
        <div className="mb-4 p-3.5 rounded-2xl bg-indigo-950/50 border border-indigo-500/40 text-indigo-200 text-xs flex items-center gap-2 animate-in fade-in shadow-xs">
          <Sparkles className="w-4 h-4 text-indigo-400 shrink-0" />
          <span><strong>İpucu:</strong> {question.hint}</span>
        </div>
      )}

      {/* 4 Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {question.options.map((opt, oIdx) => {
          const isEliminated = eliminatedOptions.includes(oIdx);
          const isSelected = selectedOption === oIdx;
          const isCorrect = oIdx === question.correctIndex;

          let btnClass = 'bg-slate-950/60 border-white/10 text-slate-200 hover:bg-white/5 hover:border-emerald-500/40';

          if (isEliminated) {
            btnClass = 'bg-slate-950/30 border-white/5 text-slate-600 opacity-40 cursor-not-allowed';
          } else if (answered) {
            if (isCorrect) {
              btnClass = 'bg-emerald-500 border-emerald-400 text-slate-950 font-black shadow-[0_0_20px_rgba(16,185,129,0.4)]';
            } else if (isSelected) {
              btnClass = 'bg-rose-500 border-rose-400 text-white font-bold shadow-[0_0_15px_rgba(244,63,94,0.4)]';
            } else {
              btnClass = 'bg-slate-950/40 border-white/5 text-slate-500 opacity-40';
            }
          }

          return (
            <button
              key={oIdx}
              disabled={answered || isEliminated}
              onClick={() => handleSelectOption(oIdx)}
              className={`p-4 rounded-2xl border text-left text-sm font-semibold transition-all flex items-center justify-between ${btnClass}`}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-xl bg-white/10 flex items-center justify-center font-extrabold text-xs shrink-0">
                  {String.fromCharCode(65 + oIdx)}
                </span>
                <span>{opt}</span>
              </div>
              {answered && isCorrect && <CheckCircle className="w-5 h-5 text-slate-950" />}
              {answered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-white" />}
            </button>
          );
        })}
      </div>

      {/* Answer Explanation & Next Button */}
      {answered && (
        <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 animate-in fade-in shadow-xs">
          <div className="text-xs text-slate-200 font-medium">
            <strong className="text-emerald-300">Açıklama:</strong> {question.explanation}
          </div>
          <button
            onClick={handleNextQuestion}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm shadow-[0_0_15px_rgba(16,185,129,0.35)] transition flex items-center justify-center gap-1.5 shrink-0"
          >
            <span>{currentIdx === QUIZ_QUESTIONS.length - 1 ? 'Sonuçları Gör' : 'Sonraki Soru'}</span>
            <ChevronRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>
      )}

    </div>
  );
};

/* =========================================================================
   2. CAMİ MİMARI (BÖLÜMLERİ EŞLEŞTİRME OYUNU)
   ========================================================================= */
const MosqueBuilderGame: React.FC<{ soundEnabled: boolean; onEarnBadge: (badge: string) => void }> = ({
  soundEnabled,
  onEarnBadge
}) => {
  const targetParts = [
    { name: 'Mihrap', clue: 'İmamın cemaate namaz kıldırırken durduğu kıble oyuğu', answer: 'Mihrap' },
    { name: 'Minber', clue: 'Cuma ve bayram namazlarında hutbe okunan basamaklı yüksek yer', answer: 'Minber' },
    { name: 'Vaaz Kürsüsü', clue: 'Cemaate vaaz ve dini öğüt verilen yüksekçe oturma yeri', answer: 'Vaaz Kürsüsü' },
    { name: 'Kubbe', clue: 'Caminin tavanındaki yarım küre şeklindeki örtü', answer: 'Kubbe' },
    { name: 'Minare', clue: 'Ezanın uzaklara duyurulması için yapılan göğe uzanan zarif kule', answer: 'Minare' },
    { name: 'Şerefe', clue: 'Minarenin etrafındaki korkuluklu balkon', answer: 'Şerefe' },
    { name: 'Şadırvan', clue: 'Cami avlusunda abdest alınan çeşmeli su kubbesi', answer: 'Şadırvan' },
    { name: 'Alem', clue: 'Kubbe ve minarelerin tepesindeki hilal şeklindeki madeni süs', answer: 'Alem' }
  ];

  const [currentClueIdx, setCurrentClueIdx] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentMission = targetParts[currentClueIdx];

  const handleCheck = (tagName: string) => {
    if (feedback !== null) return;
    setSelectedTag(tagName);

    if (tagName === currentMission.answer) {
      setFeedback('correct');
      if (soundEnabled) playSound('correct');
      setCorrectCount((prev) => prev + 1);

      setTimeout(() => {
        setFeedback(null);
        setSelectedTag(null);
        if (currentClueIdx < targetParts.length - 1) {
          setCurrentClueIdx((prev) => prev + 1);
        } else {
          // Completed all!
          if (soundEnabled) playSound('badge');
          confetti({ particleCount: 70, spread: 70, origin: { y: 0.7 } });
          onEarnBadge('Baş Mimar');
        }
      }, 1000);
    } else {
      setFeedback('wrong');
      if (soundEnabled) playSound('wrong');
      setTimeout(() => {
        setFeedback(null);
        setSelectedTag(null);
      }, 1000);
    }
  };

  return (
    <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl p-5 sm:p-8 border border-white/10 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs font-bold text-emerald-300 bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Cami Mimarı Görevi
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
            Doğru Mimari Bölümü Seçin!
          </h3>
        </div>
        <span className="text-xs font-bold text-slate-200 bg-slate-950/70 border border-white/10 px-3 py-1.5 rounded-xl">
          Görev: <strong className="text-emerald-400">{currentClueIdx + 1}</strong> / {targetParts.length}
        </span>
      </div>

      {/* Target Mission Clue Card */}
      <div className="bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-950 text-white rounded-2xl p-5 mb-6 border border-emerald-500/30 shadow-lg text-center">
        <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-1">
          Aranan Cami Bölümü:
        </span>
        <p className="text-base sm:text-lg font-bold text-slate-100">
          "{currentMission.clue}"
        </p>
      </div>

      {/* Options to click */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {targetParts.map((part) => {
          const isThisSelected = selectedTag === part.name;
          let btnColor = 'bg-slate-950/60 border-white/10 text-slate-200 hover:bg-white/5 hover:border-emerald-500/30';

          if (isThisSelected) {
            if (feedback === 'correct') {
              btnColor = 'bg-emerald-500 border-emerald-400 text-slate-950 font-black shadow-[0_0_20px_rgba(16,185,129,0.4)]';
            } else if (feedback === 'wrong') {
              btnColor = 'bg-rose-500 border-rose-400 text-white font-bold shadow-[0_0_15px_rgba(244,63,94,0.4)] animate-shake';
            }
          }

          return (
            <button
              key={part.name}
              disabled={feedback !== null}
              onClick={() => handleCheck(part.name)}
              className={`p-4 rounded-2xl border text-center font-bold text-xs sm:text-sm transition-all flex flex-col items-center justify-center gap-1.5 shadow-2xs ${btnColor}`}
            >
              <Building className="w-5 h-5 opacity-70" />
              <span>{part.name}</span>
            </button>
          );
        })}
      </div>

      {feedback === 'correct' && (
        <div className="mt-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-center font-bold text-xs animate-in fade-in">
          ✨ Harika! Doğru bölümü buldunuz!
        </div>
      )}
      {feedback === 'wrong' && (
        <div className="mt-4 p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-center font-bold text-xs animate-in fade-in">
          ❌ Tekrar deneyin! İpucunu dikkatle okuyun.
        </div>
      )}
    </div>
  );
};

/* =========================================================================
   3. SEFİT SIFAT DEDEKTİFİ
   ========================================================================= */
const SefitTraitsGame: React.FC<{ soundEnabled: boolean; onEarnBadge: (badge: string) => void }> = ({
  soundEnabled,
  onEarnBadge
}) => {
  const questions = [
    {
      scenario: 'Peygamber Efendimiz (s.a.v.) gençliğinde bile ticaret yaparken kimseyi kandırmamış, kimsenin malına zarar vermemiş ve herkesin güvenini kazanmıştır.',
      correctTrait: 'Emanet (Güvenilirlik)',
      explanation: 'Her konuda güvenilir olmak "Emanet" sıfatıdır.'
    },
    {
      scenario: 'Peygamberler insanların ve kralların tehditlerine aldırış etmeden Allah\'ın emir ve yasaklarını eksiksiz ve korkusuzca bildirmişlerdir.',
      correctTrait: 'Tebliğ (Mesajı Ulaştırma)',
      explanation: 'Allah\'ın vahyini değiştirmeden bildirmek "Tebliğ" sıfatıdır.'
    },
    {
      scenario: 'Kabe hakemliği sırasında Hacerü\'l-Esved taşını yerleştirmek için çıkan anlaşmazlığı, bir örtü kullanarak dâhice ve adilce çözmüştür.',
      correctTrait: 'Fetanet (Akıl ve Zeka)',
      explanation: 'Üstün zeka ve hikmetli çözümler üretmek "Fetanet" sıfatıdır.'
    },
    {
      scenario: 'Peygamberler şaka yaparken veya en zor anlarında bile asla yalana başvurmamış, daima doğrudan yana olmuşlardır.',
      correctTrait: 'Sıdk (Doğruluk)',
      explanation: 'Doğruluk ve dürüstlük "Sıdk" sıfatıdır.'
    },
    {
      scenario: 'Peygamberler günahlardan, kötü alışkanlıklardan ve ahlaksızlıklardan Allah tarafından korunmuş tertemiz bir hayat sürmüşlerdir.',
      correctTrait: 'İsmet (Günahtan Korunmuşluk)',
      explanation: 'Günahtan uzak ve temiz olmak "İsmet" sıfatıdır.'
    }
  ];

  const [idx, setIdx] = useState<number>(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const cur = questions[idx];

  const handleSelect = (traitName: string) => {
    if (feedback !== null) return;
    setSelected(traitName);

    if (traitName === cur.correctTrait) {
      setFeedback('correct');
      if (soundEnabled) playSound('correct');
      setTimeout(() => {
        setFeedback(null);
        setSelected(null);
        if (idx < questions.length - 1) {
          setIdx((prev) => prev + 1);
        } else {
          if (soundEnabled) playSound('badge');
          confetti({ particleCount: 70, spread: 70, origin: { y: 0.7 } });
          onEarnBadge('Sıfat Dedektifi');
        }
      }, 1200);
    } else {
      setFeedback('wrong');
      if (soundEnabled) playSound('wrong');
      setTimeout(() => {
        setFeedback(null);
        setSelected(null);
      }, 1000);
    }
  };

  return (
    <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl p-5 sm:p-8 border border-white/10 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs font-bold text-indigo-300 bg-indigo-500/20 border border-indigo-500/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            SEFİT Sıfat Dedektifi
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
            Bu Olay Peygamberlerin Hangi Sıfatını Gösterir?
          </h3>
        </div>
        <span className="text-xs font-bold text-slate-200 bg-slate-950/70 border border-white/10 px-3 py-1.5 rounded-xl">
          Vaka: <strong className="text-indigo-400">{idx + 1}</strong> / {questions.length}
        </span>
      </div>

      <div className="bg-gradient-to-br from-indigo-950 via-slate-950 to-teal-950 text-white rounded-2xl p-5 mb-6 border border-indigo-500/30 shadow-lg">
        <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-1">
          Olay / Örnek Davranış:
        </span>
        <p className="text-sm sm:text-base font-medium leading-relaxed text-slate-200">
          "{cur.scenario}"
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {PROPHET_TRAITS.map((t) => {
          const isSel = selected === t.name;
          let btnStyle = 'bg-slate-950/60 border-white/10 text-slate-200 hover:bg-white/5 hover:border-indigo-500/40';

          if (isSel) {
            if (feedback === 'correct') btnStyle = 'bg-emerald-500 border-emerald-400 text-slate-950 font-black shadow-[0_0_20px_rgba(16,185,129,0.4)]';
            if (feedback === 'wrong') btnStyle = 'bg-rose-500 border-rose-400 text-white font-bold shadow-[0_0_15px_rgba(244,63,94,0.4)]';
          }

          return (
            <button
              key={t.name}
              disabled={feedback !== null}
              onClick={() => handleSelect(t.name)}
              className={`p-4 rounded-2xl border text-left font-bold text-xs sm:text-sm transition-all flex items-center justify-between ${btnStyle}`}
            >
              <div>
                <span className="block text-xs text-amber-400">{t.arabicName}</span>
                <span>{t.name}</span>
              </div>
              <ShieldCheck className="w-5 h-5 opacity-60" />
            </button>
          );
        })}
      </div>

      {feedback === 'correct' && (
        <div className="mt-4 p-3 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-semibold animate-in fade-in">
          🎉 Doğru Tespit! {cur.explanation}
        </div>
      )}
    </div>
  );
};

/* =========================================================================
   4. İLAHİ KİTAPLAR VE SAYFALAR SANDIĞI
   ========================================================================= */
const BooksMatchingGame: React.FC<{ soundEnabled: boolean; onEarnBadge: (badge: string) => void }> = ({
  soundEnabled,
  onEarnBadge
}) => {
  const pairs = [
    { item: 'Tevrat', target: 'Hz. Musa (a.s.)' },
    { item: 'Zebur', target: 'Hz. Davud (a.s.)' },
    { item: 'İncil', target: 'Hz. İsa (a.s.)' },
    { item: 'Kur\'an-ı Kerim', target: 'Hz. Muhammed (s.a.v.)' },
    { item: '50 Sayfa Suhuf', target: 'Hz. Şit (a.s.)' },
    { item: '30 Sayfa Suhuf', target: 'Hz. İdris (a.s.)' }
  ];

  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [wrongAttempt, setWrongAttempt] = useState<boolean>(false);

  const handleItemClick = (name: string) => {
    if (matchedPairs.includes(name)) return;
    if (soundEnabled) playSound('click');
    setSelectedItem(name);
  };

  const handleTargetClick = (targetName: string) => {
    if (!selectedItem) return;
    const pair = pairs.find((p) => p.item === selectedItem);

    if (pair && pair.target === targetName) {
      if (soundEnabled) playSound('correct');
      const newMatched = [...matchedPairs, selectedItem];
      setMatchedPairs(newMatched);
      setSelectedItem(null);

      if (newMatched.length === pairs.length) {
        if (soundEnabled) playSound('badge');
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.7 } });
        onEarnBadge('Kutsal Kitap Muhafızı');
      }
    } else {
      if (soundEnabled) playSound('wrong');
      setWrongAttempt(true);
      setTimeout(() => setWrongAttempt(false), 800);
    }
  };

  return (
    <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl p-5 sm:p-8 border border-white/10 shadow-2xl">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-xs font-bold text-teal-300 bg-teal-500/20 border border-teal-500/30 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            İlahi Kitaplar Sandığı
          </span>
          <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1">
            Kitap ve Suhufları Gönderildiği Peygamberle Eşleştirin
          </h3>
        </div>
        <span className="text-xs font-bold text-emerald-300 bg-emerald-500/20 px-3.5 py-1.5 rounded-xl border border-emerald-500/30">
          Eşleşen: <strong className="text-white">{matchedPairs.length}</strong> / {pairs.length}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left: Books / Suhuflar */}
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            1. Kitap veya Suhufu Seçin:
          </h4>
          <div className="space-y-2">
            {pairs.map((p) => {
              const isMatched = matchedPairs.includes(p.item);
              const isSelected = selectedItem === p.item;

              return (
                <button
                  key={p.item}
                  disabled={isMatched}
                  onClick={() => handleItemClick(p.item)}
                  className={`w-full p-3.5 rounded-2xl border text-left font-bold text-xs sm:text-sm transition-all flex items-center justify-between ${
                    isMatched
                      ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300 opacity-60'
                      : isSelected
                      ? 'bg-teal-400 text-slate-950 border-white shadow-[0_0_15px_rgba(45,212,191,0.4)] scale-102 font-extrabold'
                      : 'bg-slate-950/60 border-white/10 text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <Book className="w-4 h-4" /> {p.item}
                  </span>
                  {isMatched && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Prophets */}
        <div>
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            2. Vahyedilen Peygambere Tıklayın:
          </h4>
          <div className="space-y-2">
            {pairs.map((p) => {
              const isMatched = matchedPairs.includes(p.item);

              return (
                <button
                  key={p.target}
                  onClick={() => handleTargetClick(p.target)}
                  className={`w-full p-3.5 rounded-2xl border text-left font-bold text-xs sm:text-sm transition-all flex items-center justify-between ${
                    isMatched
                      ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300 opacity-60'
                      : selectedItem
                      ? 'bg-amber-400/20 border-amber-400/40 text-amber-200 hover:bg-amber-400/30'
                      : 'bg-slate-950/40 border-white/5 text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <span>{p.target}</span>
                  {isMatched && <CheckCircle className="w-4 h-4 text-emerald-400" />}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {wrongAttempt && (
        <div className="mt-4 p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-center font-bold text-xs animate-shake">
          ❌ Eşleşmedi! Lütfen başka bir peygamberi deneyin.
        </div>
      )}
    </div>
  );
};
