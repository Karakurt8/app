import React, { useState } from 'react';
import {
  HelpCircle,
  Send,
  Sparkles,
  Bot,
  User,
  Volume2,
  VolumeX,
  Lightbulb,
  MessageSquareQuote,
  Loader2
} from 'lucide-react';
import { speakTurkishText, stopSpeaking } from '../utils/speech';
import { playSound } from '../utils/audio';

interface AskGuideProps {
  soundEnabled: boolean;
}

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export const AskGuide: React.FC<AskGuideProps> = ({ soundEnabled }) => {
  const [questionInput, setQuestionInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'Selamün Aleyküm sevgili öğrencim! Ben senin Din Kültürü dersi Bilge Öğretmeninim. Peygamberlerimizin hayatı, güzel ahlakları, sıfatları ve camilerimizin muhteşem mimarisi hakkında aklına takılan her şeyi bana sorabilirsin!',
      timestamp: 'Şimdi'
    }
  ]);

  const presetQuestions = [
    'Nebi ile Resul arasındaki temel fark nedir?',
    'Caminin minberi ile vaaz kürsüsü arasındaki fark nedir?',
    'Hz. Yunus balığın karnında hangi duayı etmiştir?',
    'Peygamber Efendimize neden Muhammedü\'l-Emin denmiştir?',
    'Külliye nedir ve içinde hangi bölümler bulunur?',
    'Camiye girerken hangi adaba dikkat etmeliyiz?'
  ];

  const handleAskQuestion = async (textToSend?: string) => {
    const query = (textToSend || questionInput).trim();
    if (!query || loading) return;

    if (soundEnabled) playSound('click');

    const userMsg: Message = {
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setQuestionInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/ask-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: query, topic: '5. Sınıf Peygamberlere İman ve Camilerimiz' })
      });

      const data = await response.json();
      const botMsg: Message = {
        role: 'assistant',
        content: data.answer || 'Harika bir soru! Peygamberlerimiz dürüstlük ve sabrın timsalidir, camilerimiz ise huzur yuvalarımızdır.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, botMsg]);
      if (soundEnabled) playSound('correct');
    } catch (err) {
      console.error(err);
      const fallbackMsg: Message = {
        role: 'assistant',
        content:
          'Peygamberlerimiz bize daima doğruyu, adaleti ve sevgiyi öğretmiştir. Camilerimiz ise hep birlikte omuz omuza saf tuttuğumuz huzur mekanlarıdır.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setLoading(false);
    }
  };

  const handleReadAloud = (text: string, idx: number) => {
    if (speakingIdx === idx) {
      stopSpeaking();
      setSpeakingIdx(null);
    } else {
      setSpeakingIdx(idx);
      speakTurkishText(
        text,
        () => setSpeakingIdx(idx),
        () => setSpeakingIdx(null),
        () => setSpeakingIdx(null)
      );
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-2 sm:px-4 py-4 sm:py-6">
      
      {/* Header */}
      <div className="bg-slate-900/80 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white/10 shadow-2xl mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-0.5 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.15)]">
              Yapay Zeka Destekli Ders Asistanı
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 mt-1">
              Bilge Öğretmene Sor
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              5. sınıf din kültürü konuları hakkında aklına takılanları sor, pedagojik ve anlaşılır cevaplar al!
            </p>
          </div>
        </div>

        {/* Suggested Quick Questions */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Örnek Sorulardan Birini Seç:
          </span>
          <div className="flex flex-wrap gap-2">
            {presetQuestions.map((q, qIdx) => (
              <button
                key={qIdx}
                onClick={() => handleAskQuestion(q)}
                disabled={loading}
                className="px-3.5 py-1.5 rounded-xl bg-slate-950/60 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-300 border border-white/10 hover:border-emerald-500/40 text-xs font-semibold transition-all shadow-xs"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl border border-white/10 shadow-2xl overflow-hidden mb-4 flex flex-col h-[480px]">
        
        {/* Messages List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg, idx) => {
            const isBot = msg.role === 'assistant';
            return (
              <div
                key={idx}
                className={`flex items-start gap-3 ${isBot ? 'justify-start' : 'justify-end'}`}
              >
                {isBot && (
                  <div className="w-8 h-8 rounded-xl bg-emerald-500 text-slate-950 font-black flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(16,185,129,0.35)] mt-1">
                    <Bot className="w-4 h-4 text-slate-950" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-3xl p-4 text-xs sm:text-sm leading-relaxed shadow-sm relative ${
                    isBot
                      ? 'bg-slate-950/70 border border-white/10 text-slate-200 rounded-tl-xs'
                      : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-tr-xs font-medium border border-emerald-400/40 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.content}</p>
                  
                  <div className="flex items-center justify-between gap-3 mt-2 pt-2 border-t border-white/10 text-[10px] text-slate-400">
                    <span>{msg.timestamp}</span>
                    {isBot && (
                      <button
                        onClick={() => handleReadAloud(msg.content, idx)}
                        className="hover:text-emerald-400 font-bold flex items-center gap-1 transition"
                        title="Sesli Dinle"
                      >
                        {speakingIdx === idx ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5" />}
                        <span>{speakingIdx === idx ? 'Durdur' : 'Dinle'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {!isBot && (
                  <div className="w-8 h-8 rounded-xl bg-indigo-500 text-slate-950 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(99,102,241,0.35)] mt-1 font-black">
                    <User className="w-4 h-4 text-slate-950" />
                  </div>
                )}
              </div>
            );
          })}

          {loading && (
            <div className="flex items-center gap-3 text-slate-400 text-xs p-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center animate-spin">
                <Loader2 className="w-4 h-4" />
              </div>
              <span className="animate-pulse font-medium text-emerald-400">Bilge Öğretmen düşünüyor ve cevap hazırlıyor...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 bg-slate-950/80 border-t border-white/10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleAskQuestion();
            }}
            className="flex items-center gap-2"
          >
            <input
              id="input-ask-guide"
              type="text"
              value={questionInput}
              onChange={(e) => setQuestionInput(e.target.value)}
              placeholder="Sorunu buraya yaz... (Örn: Minberde neden basamaklar vardır?)"
              className="flex-1 px-4 py-3 rounded-2xl bg-slate-900/90 border border-white/10 focus:outline-none focus:ring-2 focus:ring-emerald-400/60 focus:border-emerald-400 text-xs sm:text-sm text-slate-100 placeholder-slate-500 shadow-inner"
            />
            <button
              id="btn-send-question"
              type="submit"
              disabled={loading || !questionInput.trim()}
              className="px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-black text-xs sm:text-sm shadow-[0_0_20px_rgba(16,185,129,0.4)] transition flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Sor</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
