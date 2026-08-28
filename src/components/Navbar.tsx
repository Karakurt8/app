import React from 'react';
import { TabType } from '../types';
import {
  Presentation,
  Building2,
  BookOpen,
  Gamepad2,
  HelpCircle,
  Award,
  Maximize,
  Minimize,
  Volume2,
  VolumeX,
  Sparkles,
  School
} from 'lucide-react';
import { playSound } from '../utils/audio';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  isFullscreen: boolean;
  toggleFullscreen: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  earnedBadgesCount: number;
  totalBadgesCount: number;
  studentName: string;
  onOpenCertificate: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isFullscreen,
  toggleFullscreen,
  soundEnabled,
  setSoundEnabled,
  earnedBadgesCount,
  totalBadgesCount,
  studentName,
  onOpenCertificate
}) => {
  const tabs: { id: TabType; label: string; icon: React.ComponentType<{ className?: string }>; badgeCount?: number }[] = [
    { id: 'presentation', label: 'Ders Sunumu', icon: Presentation },
    { id: 'mosque-explorer', label: 'Cami Rehberi', icon: Building2 },
    { id: 'stories', label: 'Kıssa Bahçesi', icon: BookOpen },
    { id: 'games', label: 'Eğlenceli Oyunlar', icon: Gamepad2 },
    { id: 'ask-guide', label: 'Bilge Rehbere Sor', icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-white/10 shadow-2xl">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-3">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.45)] border border-amber-300/30">
                <School className="w-6 h-6 stroke-[2.2]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 bg-amber-500/20 border border-amber-500/30 px-2.5 py-0.5 rounded-full shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                    5. Sınıf Din Kültürü
                  </span>
                  <span className="text-[11px] text-emerald-300 bg-emerald-500/20 border border-emerald-500/30 font-medium px-2 py-0.5 rounded-full hidden sm:inline-flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-400" /> Akıllı Tahta Uyumlu
                  </span>
                </div>
                <h1 className="text-base sm:text-lg font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-100 via-amber-300 to-amber-500 leading-tight mt-0.5">
                  Peygamberlere İman & Camilerimiz
                </h1>
              </div>
            </div>

            {/* Quick Actions for Mobile */}
            <div className="flex items-center gap-1.5 md:hidden">
              <button
                id="btn-sound-toggle-mobile"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white"
                title={soundEnabled ? "Sesi Kapat" : "Sesi Aç"}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
              </button>
              <button
                id="btn-fullscreen-toggle-mobile"
                onClick={toggleFullscreen}
                className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-300 hover:text-white"
                title="Tam Ekran"
              >
                {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`nav-tab-${tab.id}`}
                  onClick={() => {
                    if (soundEnabled) playSound('click');
                    setActiveTab(tab.id);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.4)] border border-emerald-400 scale-102'
                      : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-emerald-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User & Utility Bar (Badges, Fullscreen, Sound, Certificate) */}
          <div className="hidden md:flex items-center gap-2.5">
            {/* Certificate & Badges */}
            <button
              id="btn-open-certificate"
              onClick={() => {
                if (soundEnabled) playSound('click');
                onOpenCertificate();
              }}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-amber-500/40 text-amber-200 text-xs font-semibold transition-all shadow-[0_0_15px_rgba(245,158,11,0.15)] group"
              title="Başarı Belgesi ve Rozetler"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              <Award className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
              <span>{studentName || 'Öğrenci'}:</span>
              <span className="bg-amber-500 text-slate-950 rounded-full px-2 py-0.2 text-[11px] font-black">
                {earnedBadgesCount}/{totalBadgesCount}
              </span>
            </button>

            {/* Sound Toggle */}
            <button
              id="btn-sound-toggle"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2.5 rounded-xl border transition-all ${
                soundEnabled
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                  : 'bg-slate-900 border-white/10 text-slate-500 hover:bg-slate-800'
              }`}
              title={soundEnabled ? 'Ses Efektleri Açık' : 'Ses Efektleri Kapalı'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Fullscreen Smartboard Toggle */}
            <button
              id="btn-fullscreen-toggle"
              onClick={toggleFullscreen}
              className="p-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 transition-all shadow-xs"
              title={isFullscreen ? 'Tam Ekrandan Çık' : 'Akıllı Tahta Tam Ekran Modu'}
            >
              {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
