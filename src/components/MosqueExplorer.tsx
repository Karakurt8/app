import React, { useState } from 'react';
import { MOSQUE_PARTS } from '../data/curriculumData';
import { MosquePart } from '../types';
import {
  Compass,
  TrendingUp,
  BookOpen,
  Circle,
  Layers,
  TowerControl,
  Maximize2,
  Droplets,
  Moon,
  Sun,
  Home,
  Volume2,
  VolumeX,
  Sparkles,
  Award,
  CheckCircle,
  HelpCircle,
  Grid,
  Info
} from 'lucide-react';
import { speakTurkishText, stopSpeaking } from '../utils/speech';
import { playSound } from '../utils/audio';

interface MosqueExplorerProps {
  soundEnabled: boolean;
  onEarnBadge: (badgeName: string) => void;
  discoveredParts: string[];
  setDiscoveredParts: React.Dispatch<React.SetStateAction<string[]>>;
}

export const MosqueExplorer: React.FC<MosqueExplorerProps> = ({
  soundEnabled,
  onEarnBadge,
  discoveredParts,
  setDiscoveredParts
}) => {
  const [activeTab, setActiveTab] = useState<'interior' | 'exterior' | 'kulliye'>('interior');
  const [selectedPartId, setSelectedPartId] = useState<string>('mihrap');
  const [speaking, setSpeaking] = useState<boolean>(false);
  const [miniQuizAnswered, setMiniQuizAnswered] = useState<boolean>(false);

  const partsForTab = MOSQUE_PARTS.filter((p) => p.location === activeTab);
  const currentPart: MosquePart =
    MOSQUE_PARTS.find((p) => p.id === selectedPartId) || partsForTab[0] || MOSQUE_PARTS[0];

  const handleSelectPart = (part: MosquePart) => {
    if (soundEnabled) playSound('click');
    setSelectedPartId(part.id);
    setMiniQuizAnswered(false);
    stopSpeaking();
    setSpeaking(false);

    if (!discoveredParts.includes(part.id)) {
      const newDiscovered = [...discoveredParts, part.id];
      setDiscoveredParts(newDiscovered);
      if (newDiscovered.length >= 8) {
        onEarnBadge('Cami Kaşifi');
      }
    }
  };

  const handleToggleSpeech = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
    } else {
      setSpeaking(true);
      const textToSpeak = `${currentPart.name}. ${currentPart.detailedDesc} Ne işe yarar? ${currentPart.purpose} İlginç bilgi: ${currentPart.funFact}`;
      speakTurkishText(
        textToSpeak,
        () => setSpeaking(true),
        () => setSpeaking(false),
        () => setSpeaking(false)
      );
    }
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass': return Compass;
      case 'TrendingUp': return TrendingUp;
      case 'BookOpen': return BookOpen;
      case 'Circle': return Circle;
      case 'Layers': return Layers;
      case 'TowerControl': return TowerControl;
      case 'Maximize2': return Maximize2;
      case 'Droplets': return Droplets;
      case 'Moon': return Moon;
      case 'Sun': return Sun;
      case 'Grid': return Grid;
      default: return Home;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-2 sm:px-4 py-4 sm:py-6">
      
      {/* Header & Tabs */}
      <div className="bg-slate-900/80 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white/10 shadow-2xl mb-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                İnteraktif Mimari Rehberi
              </span>
              <span className="text-xs text-amber-300 bg-amber-500/20 border border-amber-500/30 px-2.5 py-0.5 rounded-full font-semibold shadow-[0_0_10px_rgba(245,158,11,0.15)]">
                Keşfedilen: <strong className="text-white">{discoveredParts.length}</strong> / {MOSQUE_PARTS.length}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-amber-100 via-amber-200 to-amber-400 mt-1.5">
              Camimizin Bölümlerini Yakından Tanıyalım
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              Görsel şema üzerindeki bölümlere tıklayarak ne işe yaradıklarını, mimari inceliklerini ve eğlenceli bilgileri keşfedin.
            </p>
          </div>

          {/* Tab Switcher: İç Bölümler vs Dış Bölümler vs Külliye */}
          <div className="flex items-center gap-1 bg-slate-950/70 p-1.5 rounded-2xl border border-white/10 w-full md:w-auto shadow-inner">
            <button
              id="tab-interior"
              onClick={() => {
                setActiveTab('interior');
                setSelectedPartId('mihrap');
              }}
              className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === 'interior'
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.35)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Compass className="w-4 h-4" /> Caminin İçi
            </button>

            <button
              id="tab-exterior"
              onClick={() => {
                setActiveTab('exterior');
                setSelectedPartId('minare');
              }}
              className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === 'exterior'
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.35)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <TowerControl className="w-4 h-4" /> Caminin Dışı
            </button>

            <button
              id="tab-kulliye"
              onClick={() => {
                setActiveTab('kulliye');
                setSelectedPartId('kulliye-bilesen');
              }}
              className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 ${
                activeTab === 'kulliye'
                  ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.35)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Home className="w-4 h-4" /> Külliye
            </button>
          </div>
        </div>
      </div>

      {/* Main Interactive Grid: Left SVG Architectural Map, Right Detail Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: Interactive Architectural Vector Diagram (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          
          {/* Visual Interactive Mosque Cutaway Card */}
          <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl p-5 sm:p-6 text-white border border-white/10 shadow-2xl relative overflow-hidden">
            
            {/* Stage Title */}
            <div className="flex items-center justify-between mb-4 z-10 relative">
              <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-400" />
                {activeTab === 'interior' && 'Cami İç Mekan Kesiti'}
                {activeTab === 'exterior' && 'Cami Dış Cephe Görünümü'}
                {activeTab === 'kulliye' && 'Sosyal Yardımlaşma Külliyesi'}
              </span>
              <span className="text-[11px] text-slate-300 bg-slate-950/60 border border-white/10 px-2.5 py-1 rounded-full backdrop-blur">
                Etiketlere tıklayın
              </span>
            </div>

            {/* Visual SVG Graphic with Clickable Interactive Pins */}
            <div className="relative w-full aspect-[4/3] bg-slate-950/80 rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center p-2 shadow-inner">
              
              {/* Background Geometric Mosque Art & Structure */}
              <svg viewBox="0 0 500 380" className="w-full h-full select-none">
                <defs>
                  <linearGradient id="domeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#059669" />
                    <stop offset="100%" stopColor="#064e3b" />
                  </linearGradient>
                  <linearGradient id="wallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                </defs>

                {activeTab === 'interior' ? (
                  // Interior Mosque Blueprint Illustration
                  <g>
                    {/* Main Arch & Pillars */}
                    <rect x="50" y="70" width="400" height="280" rx="8" fill="url(#wallGrad)" stroke="#334155" strokeWidth="2" />
                    {/* Big Center Dome Arch */}
                    <path d="M 120 180 Q 250 40 380 180 L 380 340 L 120 340 Z" fill="#042f2e" opacity="0.7" stroke="#10b981" strokeWidth="1.5" />
                    <path d="M 150 180 Q 250 80 350 180" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
                    
                    {/* Dome Windows */}
                    <circle cx="250" cy="110" r="18" fill="#f59e0b" opacity="0.3" stroke="#fef3c7" strokeWidth="1.5" />
                    <circle cx="210" cy="125" r="10" fill="#f59e0b" opacity="0.25" />
                    <circle cx="290" cy="125" r="10" fill="#f59e0b" opacity="0.25" />
                    
                    {/* Carpet & Saflar Floor */}
                    <rect x="70" y="270" width="360" height="70" fill="#881337" opacity="0.8" rx="4" />
                    <line x1="70" y1="290" x2="430" y2="290" stroke="#fbbf24" strokeWidth="2" />
                    <line x1="70" y1="315" x2="430" y2="315" stroke="#fbbf24" strokeWidth="2" />
                    <line x1="70" y1="335" x2="430" y2="335" stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="3 3" />

                    {/* Mihrap (Center Wall Niche) */}
                    <g transform="translate(215, 190)">
                      <rect x="0" y="0" width="70" height="90" rx="35" fill="#065f46" stroke="#34d399" strokeWidth="2" />
                      <path d="M 10 35 Q 35 10 60 35 L 60 85 L 10 85 Z" fill="#047857" />
                      <circle cx="35" cy="45" r="5" fill="#fcd34d" />
                    </g>

                    {/* Minber (Right Side Stairs) */}
                    <g transform="translate(345, 180)">
                      <path d="M 10 90 L 10 20 L 50 20 L 50 90 Z" fill="#78350f" stroke="#d97706" strokeWidth="1.5" />
                      {/* Stairs */}
                      <line x1="10" y1="80" x2="30" y2="80" stroke="#fef3c7" strokeWidth="2" />
                      <line x1="15" y1="65" x2="35" y2="65" stroke="#fef3c7" strokeWidth="2" />
                      <line x1="20" y1="50" x2="40" y2="50" stroke="#fef3c7" strokeWidth="2" />
                      <line x1="25" y1="35" x2="45" y2="35" stroke="#fef3c7" strokeWidth="2" />
                      <polygon points="10,20 30,0 50,20" fill="#b45309" stroke="#fcd34d" strokeWidth="1" />
                    </g>

                    {/* Vaaz Kürsüsü (Left Side Raised Chair) */}
                    <g transform="translate(100, 195)">
                      <rect x="0" y="20" width="45" height="60" rx="6" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
                      <path d="M 0 20 Q 22 5 45 20" fill="#2563eb" />
                      <rect x="10" y="30" width="25" height="15" rx="3" fill="#93c5fd" opacity="0.8" />
                    </g>

                    {/* Müezzin Mahfili (Foreground platform) */}
                    <g transform="translate(180, 290)">
                      <rect x="0" y="0" width="140" height="40" rx="6" fill="#0284c7" opacity="0.8" stroke="#38bdf8" strokeWidth="2" />
                      <line x1="15" y1="10" x2="125" y2="10" stroke="#e0f2fe" strokeWidth="1.5" strokeDasharray="5 3" />
                    </g>
                  </g>
                ) : activeTab === 'exterior' ? (
                  // Exterior Mosque Architecture Illustration
                  <g>
                    {/* Sky / Moon */}
                    <circle cx="420" cy="50" r="22" fill="#fef08a" opacity="0.3" />
                    
                    {/* Main Building Base */}
                    <rect x="140" y="140" width="220" height="180" rx="6" fill="url(#wallGrad)" stroke="#334155" strokeWidth="2" />
                    
                    {/* Central Grand Dome */}
                    <path d="M 170 140 Q 250 40 330 140 Z" fill="url(#domeGrad)" stroke="#34d399" strokeWidth="2" />
                    
                    {/* Central Alem (Crescent Moon) */}
                    <g transform="translate(245, 18)">
                      <line x1="5" y1="24" x2="5" y2="5" stroke="#f59e0b" strokeWidth="2.5" />
                      <circle cx="5" cy="5" r="7" fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="30 10" />
                    </g>

                    {/* Left Minaret */}
                    <g transform="translate(90, 40)">
                      {/* Minaret Spire & Tower */}
                      <rect x="15" y="40" width="24" height="260" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
                      <polygon points="15,40 27,0 39,40" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
                      {/* Alem on Minaret */}
                      <line x1="27" y1="0" x2="27" y2="-10" stroke="#f59e0b" strokeWidth="1.5" />
                      <circle cx="27" cy="-10" r="4" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
                      {/* Şerefe 1 */}
                      <rect x="8" y="90" width="38" height="14" rx="3" fill="#d97706" stroke="#fde68a" strokeWidth="1.5" />
                      {/* Şerefe 2 */}
                      <rect x="10" y="160" width="34" height="14" rx="3" fill="#d97706" stroke="#fde68a" strokeWidth="1.5" />
                    </g>

                    {/* Right Minaret */}
                    <g transform="translate(355, 40)">
                      <rect x="15" y="40" width="24" height="260" fill="#334155" stroke="#64748b" strokeWidth="1.5" />
                      <polygon points="15,40 27,0 39,40" fill="#065f46" stroke="#34d399" strokeWidth="1.5" />
                      <line x1="27" y1="0" x2="27" y2="-10" stroke="#f59e0b" strokeWidth="1.5" />
                      <circle cx="27" cy="-10" r="4" fill="none" stroke="#fbbf24" strokeWidth="1.5" />
                      <rect x="8" y="90" width="38" height="14" rx="3" fill="#d97706" stroke="#fde68a" strokeWidth="1.5" />
                      <rect x="10" y="160" width="34" height="14" rx="3" fill="#d97706" stroke="#fde68a" strokeWidth="1.5" />
                    </g>

                    {/* Şadırvan (Center Courtyard Water fountain) */}
                    <g transform="translate(210, 270)">
                      {/* Dome roof */}
                      <path d="M 0 35 Q 40 10 80 35 Z" fill="#059669" stroke="#34d399" strokeWidth="1.5" />
                      {/* Pillars */}
                      <line x1="10" y1="35" x2="10" y2="60" stroke="#94a3b8" strokeWidth="2" />
                      <line x1="40" y1="35" x2="40" y2="60" stroke="#94a3b8" strokeWidth="2" />
                      <line x1="70" y1="35" x2="70" y2="60" stroke="#94a3b8" strokeWidth="2" />
                      {/* Water pool */}
                      <ellipse cx="40" cy="62" rx="42" ry="12" fill="#0284c7" stroke="#38bdf8" strokeWidth="2" />
                    </g>

                    {/* Avlu Courtyard Floor */}
                    <rect x="40" y="320" width="420" height="40" fill="#1e293b" stroke="#334155" strokeWidth="1.5" rx="4" />
                  </g>
                ) : (
                  // Külliye Complex Illustration
                  <g>
                    <rect x="30" y="40" width="440" height="310" rx="12" fill="#0f172a" stroke="#334155" strokeWidth="2" />
                    {/* Cami in center */}
                    <rect x="180" y="100" width="140" height="120" rx="8" fill="#065f46" stroke="#34d399" strokeWidth="2" />
                    <circle cx="250" cy="140" r="30" fill="#059669" />
                    <text x="250" y="195" fill="#fff" fontSize="13" fontWeight="bold" textAnchor="middle">CAMİ (Merkez)</text>

                    {/* Medrese (Okul) Top Left */}
                    <rect x="50" y="60" width="100" height="70" rx="6" fill="#1e3a8a" stroke="#60a5fa" strokeWidth="1.5" />
                    <text x="100" y="95" fill="#93c5fd" fontSize="11" fontWeight="bold" textAnchor="middle">Medrese (Okul)</text>
                    <text x="100" y="115" fill="#cbd5e1" fontSize="9" textAnchor="middle">İlim ve Eğitim</text>

                    {/* İmarethane (Aşevi) Top Right */}
                    <rect x="350" y="60" width="100" height="70" rx="6" fill="#b45309" stroke="#fcd34d" strokeWidth="1.5" />
                    <text x="400" y="95" fill="#fde68a" fontSize="11" fontWeight="bold" textAnchor="middle">İmarethane</text>
                    <text x="400" y="115" fill="#cbd5e1" fontSize="9" textAnchor="middle">Ücretsiz Sıcak Yemek</text>

                    {/* Darüşşifa (Hastane) Bottom Left */}
                    <rect x="50" y="240" width="100" height="70" rx="6" fill="#881337" stroke="#fb7185" strokeWidth="1.5" />
                    <text x="100" y="275" fill="#fecdd3" fontSize="11" fontWeight="bold" textAnchor="middle">Darüşşifa</text>
                    <text x="100" y="295" fill="#cbd5e1" fontSize="9" textAnchor="middle">Şifa ve Tedavi</text>

                    {/* Kütüphane & Hamam Bottom Right */}
                    <rect x="350" y="240" width="100" height="70" rx="6" fill="#0f766e" stroke="#2dd4bf" strokeWidth="1.5" />
                    <text x="400" y="275" fill="#99f6e4" fontSize="11" fontWeight="bold" textAnchor="middle">Kütüphane</text>
                    <text x="400" y="295" fill="#cbd5e1" fontSize="9" textAnchor="middle">Kitaplar & Arşiv</text>

                    {/* Connecting Green Paths */}
                    <line x1="150" y1="95" x2="180" y2="130" stroke="#10b981" strokeWidth="3" strokeDasharray="4 4" />
                    <line x1="350" y1="95" x2="320" y2="130" stroke="#10b981" strokeWidth="3" strokeDasharray="4 4" />
                    <line x1="150" y1="275" x2="180" y2="200" stroke="#10b981" strokeWidth="3" strokeDasharray="4 4" />
                    <line x1="350" y1="275" x2="320" y2="200" stroke="#10b981" strokeWidth="3" strokeDasharray="4 4" />
                  </g>
                )}
              </svg>

              {/* Hotspot Interactive Action Pins Overlaid */}
              {partsForTab.map((part) => {
                const isSelected = selectedPartId === part.id;
                const isDiscovered = discoveredParts.includes(part.id);
                return (
                  <button
                    key={part.id}
                    id={`hotspot-${part.id}`}
                    onClick={() => handleSelectPart(part)}
                    style={{ left: `${part.coordinates.x}%`, top: `${part.coordinates.y}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group transition-transform ${
                      isSelected ? 'scale-125 z-30' : 'hover:scale-110 z-20'
                    }`}
                  >
                    <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black shadow-lg transition-all border ${
                      isSelected
                        ? 'bg-amber-400 text-slate-950 border-white shadow-[0_0_20px_rgba(245,158,11,0.6)] ring-4 ring-amber-400/40'
                        : isDiscovered
                        ? 'bg-emerald-600 text-white border-emerald-400/80 shadow-[0_0_12px_rgba(16,185,129,0.3)]'
                        : 'bg-slate-900/90 text-slate-200 border-white/20 animate-pulse'
                    }`}>
                      <span className="w-2 h-2 rounded-full bg-current" />
                      <span>{part.name}</span>
                    </div>
                  </button>
                );
              })}

            </div>

            {/* Quick List of Parts for easy clicking */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-400 font-semibold">Hızlı Seç:</span>
              {partsForTab.map((part) => {
                const isSel = selectedPartId === part.id;
                const isDisc = discoveredParts.includes(part.id);
                const Icon = getIcon(part.icon);
                return (
                  <button
                    key={part.id}
                    onClick={() => handleSelectPart(part)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isSel
                        ? 'bg-emerald-500 text-slate-950 shadow-[0_0_15px_rgba(16,185,129,0.35)]'
                        : isDisc
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30'
                        : 'bg-slate-950/60 text-slate-300 border border-white/10 hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{part.name}</span>
                    {isDisc && <CheckCircle className="w-3 h-3 text-emerald-400" />}
                  </button>
                );
              })}
            </div>

          </div>

        </div>

        {/* Right Side: Active Part Detailed Learning Card (5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900/90 backdrop-blur-md rounded-3xl p-5 sm:p-6 border border-white/10 shadow-2xl">
            
            {/* Header with Title & Audio button */}
            <div className="flex items-start justify-between gap-3 mb-4 pb-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-[0_0_20px_rgba(245,158,11,0.4)] border border-amber-300/30">
                  {React.createElement(getIcon(currentPart.icon), { className: 'w-6 h-6' })}
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 rounded-md">
                    {currentPart.location === 'interior' ? 'Cami İçi Bölümü' : currentPart.location === 'exterior' ? 'Cami Dış Bölümü' : 'Sosyal Külliye'}
                  </span>
                  <h3 className="text-xl font-extrabold text-white tracking-tight mt-0.5">
                    {currentPart.name}
                  </h3>
                </div>
              </div>

              {/* Voice button */}
              <button
                id="btn-voice-part"
                onClick={handleToggleSpeech}
                className={`p-2.5 rounded-xl transition shadow-xs ${
                  speaking
                    ? 'bg-rose-500 text-white animate-pulse shadow-[0_0_15px_rgba(244,63,94,0.4)]'
                    : 'bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 border border-emerald-500/40'
                }`}
                title="Sesli Dinle"
              >
                {speaking ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Tanım ve Özellikleri:
                </span>
                <p className="text-sm text-slate-200 font-medium leading-relaxed bg-slate-950/70 p-3.5 rounded-2xl border border-white/10">
                  {currentPart.detailedDesc}
                </p>
              </div>

              {/* Purpose / Function */}
              <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-2xl p-3.5 shadow-xs">
                <span className="text-xs font-bold text-emerald-300 flex items-center gap-1.5 mb-1">
                  <Compass className="w-4 h-4 text-emerald-400" /> Ne İşe Yarar?
                </span>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                  {currentPart.purpose}
                </p>
              </div>

              {/* Fun Fact / Biliyor Muydunuz? */}
              <div className="bg-amber-950/40 border border-amber-500/30 rounded-2xl p-3.5 shadow-xs">
                <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5 mb-1">
                  <Sparkles className="w-4 h-4 text-amber-400" /> Biliyor Muydunuz?
                </span>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {currentPart.funFact}
                </p>
              </div>

              {/* Mini Checkpoint Quiz for this part */}
              <div className="bg-slate-950/80 text-white rounded-2xl p-4 border border-white/10 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-emerald-400" /> Bölüm Bilgini Test Et!
                  </span>
                </div>
                <p className="text-xs text-slate-300 mb-3">
                  "{currentPart.name}" bölümü caminin neresindedir ve temel görevi nedir?
                </p>
                <button
                  onClick={() => {
                    setMiniQuizAnswered(true);
                    if (soundEnabled) playSound('correct');
                  }}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
                    miniQuizAnswered
                      ? 'bg-emerald-500 text-slate-950 font-extrabold shadow-[0_0_15px_rgba(16,185,129,0.35)]'
                      : 'bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40'
                  }`}
                >
                  {miniQuizAnswered ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-slate-950" /> Öğrendim & Hafızama Aldım!
                    </>
                  ) : (
                    'Doğru Anladım, Rozeti Pekiştir!'
                  )}
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
