/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { TabType } from './types';
import { Navbar } from './components/Navbar';
import { PresentationMode } from './components/PresentationMode';
import { MosqueExplorer } from './components/MosqueExplorer';
import { StoryBook } from './components/StoryBook';
import { GamesHub } from './components/GamesHub';
import { AskGuide } from './components/AskGuide';
import { CertificateModal } from './components/CertificateModal';
import {
  Presentation,
  Building2,
  BookOpen,
  Gamepad2,
  HelpCircle,
  Award,
  Sparkles,
  School,
  Heart
} from 'lucide-react';
import { playSound } from './utils/audio';

const TOTAL_BADGES = 8;

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('presentation');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [studentName, setStudentName] = useState<string>('Öğrenci');
  const [earnedBadges, setEarnedBadges] = useState<string[]>(['Peygamber Kaşifi']);
  const [discoveredMosqueParts, setDiscoveredMosqueParts] = useState<string[]>(['mihrap', 'minber']);
  const [readStories, setReadStories] = useState<string[]>([]);
  const [isCertificateOpen, setIsCertificateOpen] = useState<boolean>(false);

  // Load saved progress from localStorage if available
  useEffect(() => {
    try {
      const savedBadges = localStorage.getItem('din_kulturu_5_badges');
      if (savedBadges) setEarnedBadges(JSON.parse(savedBadges));

      const savedName = localStorage.getItem('din_kulturu_5_student_name');
      if (savedName) setStudentName(savedName);

      const savedParts = localStorage.getItem('din_kulturu_5_parts');
      if (savedParts) setDiscoveredMosqueParts(JSON.parse(savedParts));

      const savedStories = localStorage.getItem('din_kulturu_5_stories');
      if (savedStories) setReadStories(JSON.parse(savedStories));
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
  }, []);

  // Sync state changes to localStorage
  const handleEarnBadge = (badgeName: string) => {
    if (!earnedBadges.includes(badgeName)) {
      const updated = [...earnedBadges, badgeName];
      setEarnedBadges(updated);
      if (soundEnabled) playSound('badge');
      try {
        localStorage.setItem('din_kulturu_5_badges', JSON.stringify(updated));
      } catch (e) {
        console.warn(e);
      }
    }
  };

  const handleUpdateStudentName = (name: string) => {
    setStudentName(name);
    try {
      localStorage.setItem('din_kulturu_5_student_name', name);
    } catch (e) {
      console.warn(e);
    }
  };

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
      }
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 flex flex-col font-sans relative selection:bg-emerald-500 selection:text-slate-950 overflow-x-hidden">
      
      {/* Immersive Background Ambient Lighting Effects */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 15%, rgba(6, 95, 70, 0.35) 0%, transparent 55%), radial-gradient(circle at 85% 65%, rgba(217, 119, 6, 0.18) 0%, transparent 50%), radial-gradient(circle at 15% 85%, rgba(99, 102, 241, 0.15) 0%, transparent 50%)'
        }}
      />
      
      {/* Top Gold Horizon Accent Line */}
      <div className="relative z-50 w-full h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_12px_rgba(245,158,11,0.8)]" />

      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isFullscreen={isFullscreen}
        toggleFullscreen={toggleFullscreen}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        earnedBadgesCount={earnedBadges.length}
        totalBadgesCount={TOTAL_BADGES}
        studentName={studentName}
        onOpenCertificate={() => setIsCertificateOpen(true)}
      />

      {/* Hero Sub-Banner: Quick Context for Classrooms */}
      <div className="relative z-10 bg-slate-950/60 backdrop-blur-md text-slate-200 py-3 px-4 sm:px-6 border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5 font-medium">
            <span className="bg-amber-400 text-slate-950 font-extrabold px-2.5 py-0.5 rounded-lg shadow-[0_0_12px_rgba(245,158,11,0.4)]">
              MEB Uyumlu
            </span>
            <span className="text-slate-300">
              5. Sınıf Din Kültürü ve Ahlak Bilgisi &bull; <span className="text-emerald-400 font-semibold">1. ve 2. Ünite İnteraktif Keşif Platformu</span>
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (soundEnabled) playSound('click');
                setActiveTab('presentation');
              }}
              className="hover:text-amber-300 text-slate-300 transition underline underline-offset-4 decoration-white/20 hover:decoration-amber-400"
            >
              1. Ders Sunumu
            </button>
            <span className="text-slate-600">&bull;</span>
            <button
              onClick={() => {
                if (soundEnabled) playSound('click');
                setActiveTab('mosque-explorer');
              }}
              className="hover:text-amber-300 text-slate-300 transition underline underline-offset-4 decoration-white/20 hover:decoration-amber-400"
            >
              2. Cami Mimarisi
            </button>
            <span className="text-slate-600">&bull;</span>
            <button
              onClick={() => {
                if (soundEnabled) playSound('click');
                setActiveTab('stories');
              }}
              className="hover:text-amber-300 text-slate-300 transition underline underline-offset-4 decoration-white/20 hover:decoration-amber-400"
            >
              3. Kıssalar
            </button>
            <span className="text-slate-600">&bull;</span>
            <button
              onClick={() => {
                if (soundEnabled) playSound('click');
                setActiveTab('games');
              }}
              className="hover:text-amber-300 text-slate-300 transition underline underline-offset-4 decoration-white/20 hover:decoration-amber-400"
            >
              4. Oyunlar
            </button>
          </div>
        </div>
      </div>

      {/* Main Content View Switcher */}
      <main className="relative z-10 flex-1 pb-12">
        {activeTab === 'presentation' && (
          <PresentationMode
            soundEnabled={soundEnabled}
            onEarnBadge={handleEarnBadge}
            earnedBadges={earnedBadges}
          />
        )}

        {activeTab === 'mosque-explorer' && (
          <MosqueExplorer
            soundEnabled={soundEnabled}
            onEarnBadge={handleEarnBadge}
            discoveredParts={discoveredMosqueParts}
            setDiscoveredParts={setDiscoveredMosqueParts}
          />
        )}

        {activeTab === 'stories' && (
          <StoryBook
            soundEnabled={soundEnabled}
            onEarnBadge={handleEarnBadge}
            readStories={readStories}
            setReadStories={setReadStories}
          />
        )}

        {activeTab === 'games' && (
          <GamesHub
            soundEnabled={soundEnabled}
            onEarnBadge={handleEarnBadge}
            earnedBadges={earnedBadges}
          />
        )}

        {activeTab === 'ask-guide' && (
          <AskGuide soundEnabled={soundEnabled} />
        )}
      </main>

      {/* Printable Certificate Modal */}
      <CertificateModal
        isOpen={isCertificateOpen}
        onClose={() => setIsCertificateOpen(false)}
        studentName={studentName}
        setStudentName={handleUpdateStudentName}
        earnedBadges={earnedBadges}
        soundEnabled={soundEnabled}
      />

      {/* Footer */}
      <footer className="relative z-10 bg-slate-950/90 border-t border-white/10 py-6 text-center text-xs text-slate-400 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
            <span className="font-semibold text-slate-200">
              5. Sınıf Din Kültürü ve Ahlak Bilgisi Öğrenme Platformu
            </span>
          </div>
          <p className="text-slate-400">
            Peygamberlere İman &bull; İlahi Kitaplar &bull; Camilerimizi Tanıyalım &bull; Kıssalar &bull; Akıllı Tahta Uyumlu
          </p>
          <div className="flex items-center gap-1.5 text-amber-300 font-medium">
            <Sparkles className="w-4 h-4 text-amber-400" /> Etkileşimli ve Görsel Eğitim Materyali
          </div>
        </div>
      </footer>

    </div>
  );
}
