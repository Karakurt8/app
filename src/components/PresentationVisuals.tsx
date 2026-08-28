import React, { useState } from 'react';
import {
  ShieldCheck,
  Lock,
  Brain,
  Sparkles,
  Send,
  Book,
  FileText,
  Building,
  Heart,
  Users,
  Compass,
  TrendingUp,
  TowerControl,
  Droplets,
  Moon,
  Info
} from 'lucide-react';
import { PROPHET_TRAITS, HOLY_BOOKS } from '../data/curriculumData';

interface VisualProps {
  type: string;
  onSelectKeyword?: (keyword: string) => void;
}

export const PresentationVisuals: React.FC<VisualProps> = ({ type }) => {
  const [selectedTrait, setSelectedTrait] = useState<number>(0);
  const [selectedBookType, setSelectedBookType] = useState<'all' | 'kitap' | 'suhuf'>('all');
  const [activeInteriorHotspot, setActiveInteriorHotspot] = useState<string>('mihrap');
  const [activeExteriorHotspot, setActiveExteriorHotspot] = useState<string>('minare');

  if (type === 'prophet_attributes') {
    return (
      <div className="bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-900 rounded-2xl p-4 sm:p-6 text-white shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="bg-amber-400 text-slate-950 text-xs font-black px-2.5 py-1 rounded-md">
              ŞİFRE: S - E - F - İ - T
            </span>
            <span className="text-xs text-emerald-200">5 Temel Peygamber Sıfatı</span>
          </div>
          <span className="text-xs text-slate-300">Tıklayıp Detayını İnceleyin</span>
        </div>

        {/* 5 Trait Selector Buttons */}
        <div className="grid grid-cols-5 gap-2 mb-5">
          {PROPHET_TRAITS.map((trait, idx) => {
            const isSelected = selectedTrait === idx;
            return (
              <button
                key={trait.name}
                id={`btn-trait-${idx}`}
                onClick={() => setSelectedTrait(idx)}
                className={`flex flex-col items-center justify-center p-2 sm:p-3 rounded-xl transition-all border text-center ${
                  isSelected
                    ? 'bg-emerald-500/30 border-emerald-400 text-white shadow-lg scale-105 ring-2 ring-emerald-400'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <span className="text-base sm:text-xl font-bold font-serif text-amber-300">
                  {trait.name.charAt(0)}
                </span>
                <span className="text-[11px] sm:text-xs font-semibold mt-1 line-clamp-1">
                  {trait.name.split(' ')[0]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Trait Detail Card */}
        {PROPHET_TRAITS[selectedTrait] && (
          <div className="bg-white/10 backdrop-blur border border-white/15 rounded-xl p-4 sm:p-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <span className="text-xs font-semibold text-emerald-300 tracking-wider">
                  {PROPHET_TRAITS[selectedTrait].arabicName}
                </span>
                <h4 className="text-lg font-bold text-white">
                  {PROPHET_TRAITS[selectedTrait].name}
                </h4>
              </div>
              <div className="p-2.5 bg-emerald-500/20 rounded-xl text-emerald-300">
                {selectedTrait === 0 && <ShieldCheck className="w-6 h-6" />}
                {selectedTrait === 1 && <Lock className="w-6 h-6" />}
                {selectedTrait === 2 && <Brain className="w-6 h-6" />}
                {selectedTrait === 3 && <Sparkles className="w-6 h-6" />}
                {selectedTrait === 4 && <Send className="w-6 h-6" />}
              </div>
            </div>
            
            <p className="text-sm text-emerald-50 leading-relaxed mb-3">
              {PROPHET_TRAITS[selectedTrait].meaning}
            </p>

            <div className="bg-emerald-950/60 rounded-lg p-3 border border-emerald-800/60">
              <span className="text-xs font-bold text-amber-300 block mb-1">
                🌟 Örnek Olay:
              </span>
              <p className="text-xs text-slate-200 leading-relaxed">
                {PROPHET_TRAITS[selectedTrait].exampleStory}
              </p>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (type === 'holy_books') {
    const filtered = HOLY_BOOKS.filter((b) =>
      selectedBookType === 'all' ? true : b.type === selectedBookType
    );

    return (
      <div className="bg-gradient-to-br from-blue-950 via-indigo-950 to-slate-950 rounded-2xl p-4 sm:p-6 text-white shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <Book className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-sm text-indigo-100">4 Kutsal Kitap ve Suhuflar</span>
          </div>
          <div className="flex items-center gap-1 bg-white/10 p-0.5 rounded-lg text-xs">
            <button
              onClick={() => setSelectedBookType('all')}
              className={`px-2.5 py-1 rounded-md transition ${selectedBookType === 'all' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-300'}`}
            >
              Tümü
            </button>
            <button
              onClick={() => setSelectedBookType('kitap')}
              className={`px-2.5 py-1 rounded-md transition ${selectedBookType === 'kitap' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-300'}`}
            >
              4 Büyük Kitap
            </button>
            <button
              onClick={() => setSelectedBookType('suhuf')}
              className={`px-2.5 py-1 rounded-md transition ${selectedBookType === 'suhuf' ? 'bg-indigo-600 text-white font-bold' : 'text-slate-300'}`}
            >
              Suhuflar (Sayfalar)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[300px] overflow-y-auto pr-1">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-xl border transition-all ${
                item.type === 'kitap'
                  ? 'bg-indigo-900/40 border-indigo-500/40 hover:bg-indigo-900/60'
                  : 'bg-emerald-900/30 border-emerald-500/30 hover:bg-emerald-900/50'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <h5 className="font-bold text-sm text-white flex items-center gap-1.5">
                  {item.type === 'kitap' ? (
                    <Book className="w-4 h-4 text-amber-400" />
                  ) : (
                    <FileText className="w-4 h-4 text-emerald-400" />
                  )}
                  {item.bookName}
                </h5>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  item.type === 'kitap' ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40' : 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/40'
                }`}>
                  {item.pagesOrInfo}
                </span>
              </div>
              <p className="text-xs font-semibold text-indigo-200 mt-1">
                Peygamberi: <span className="text-white">{item.prophet}</span>
              </p>
              <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                {item.meaning}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'prophet_concept') {
    return (
      <div className="bg-gradient-to-br from-teal-950 via-slate-900 to-emerald-950 rounded-2xl p-4 sm:p-6 text-white shadow-xl">
        <div className="text-center mb-4">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
            Temel Kavram Karşılaştırması
          </span>
          <h4 className="text-base sm:text-lg font-bold text-white">Nebi ile Resul Arasındaki Fark Nedir?</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {/* Resul Box */}
          <div className="bg-indigo-900/40 border border-indigo-400/40 rounded-xl p-4 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-500/30 flex items-center justify-center text-indigo-300">
                <Book className="w-4 h-4" />
              </div>
              <div>
                <h5 className="font-bold text-sm text-indigo-200">RESUL (رَسُول)</h5>
                <span className="text-[11px] text-indigo-300">Yeni Kitap Verilen Elçi</span>
              </div>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed mb-2">
              Kendisine Yüce Allah tarafından <strong>yeni bir kutsal kitap ve yeni hükümler</strong> verilen ulu peygamberlere denir.
            </p>
            <div className="text-[11px] text-amber-300 bg-indigo-950/60 p-2 rounded-lg">
              ✨ Örnek: Hz. Musa, Hz. Davud, Hz. İsa, Hz. Muhammed (s.a.v.)
            </div>
          </div>

          {/* Nebi Box */}
          <div className="bg-teal-900/40 border border-teal-400/40 rounded-xl p-4 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-8 h-8 rounded-lg bg-teal-500/30 flex items-center justify-center text-teal-300">
                <Compass className="w-4 h-4" />
              </div>
              <div>
                <h5 className="font-bold text-sm text-teal-200">NEBİ (نَبِيّ)</h5>
                <span className="text-[11px] text-teal-300">Önceki Kitabı Bildiren Peygamber</span>
              </div>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed mb-2">
              Kendisine <strong>yeni bir kitap verilmeyip</strong>, kendisinden önceki Resulün getirdiği kitabı ve dini insanlara anlatan peygamberlerdir.
            </p>
            <div className="text-[11px] text-emerald-300 bg-teal-950/60 p-2 rounded-lg">
              ✨ Örnek: Hz. Harun, Hz. Yuşa, Hz. Zekeriya (a.s.)
            </div>
          </div>
        </div>

        <div className="bg-white/10 rounded-xl p-3 text-center border border-white/15">
          <p className="text-xs font-semibold text-amber-200">
            💡 Altın Kural: <span className="text-white">"Her Resul aynı zamanda bir Nebidir, fakat her Nebi bir Resul değildir!"</span>
          </p>
        </div>
      </div>
    );
  }

  if (type === 'mosque_interior') {
    const interiorPoints = [
      { id: 'mihrap', label: 'Mihrap', icon: Compass, color: 'border-amber-400 bg-amber-500/20 text-amber-300', desc: 'Kıble yönündeki oyuk; İmam burada durur.' },
      { id: 'minber', label: 'Minber', icon: TrendingUp, color: 'border-emerald-400 bg-emerald-500/20 text-emerald-300', desc: 'Basamaklı hutbe okuma yeri (Cuma ve Bayram).' },
      { id: 'kursu', label: 'Vaaz Kürsüsü', icon: Book, color: 'border-blue-400 bg-blue-500/20 text-blue-300', desc: 'Cemaate vaaz ve öğüt verilen yüksekçe yer.' },
      { id: 'kubbe', label: 'Kubbe', icon: Moon, color: 'border-purple-400 bg-purple-500/20 text-purple-300', desc: 'Tavanı örten ferah yarım küre.' }
    ];

    const current = interiorPoints.find((p) => p.id === activeInteriorHotspot) || interiorPoints[0];

    return (
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-teal-950 rounded-2xl p-4 sm:p-6 text-white shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm sm:text-base font-bold flex items-center gap-2">
            <Building className="w-5 h-5 text-emerald-400" />
            Caminin İç Bölümleri İnteraktif Şeması
          </h4>
          <span className="text-[11px] text-emerald-200 bg-emerald-900/60 px-2 py-0.5 rounded-md">
            Bölümleri Seçiniz
          </span>
        </div>

        {/* Interior Interactive Diagram */}
        <div className="relative bg-slate-950/80 rounded-xl border border-emerald-500/30 p-4 mb-4 min-h-[190px] flex items-center justify-center">
          {/* Visual Mosque Interior representation */}
          <div className="w-full max-w-md mx-auto grid grid-cols-3 gap-3 items-end">
            {/* Kürsü */}
            <button
              onClick={() => setActiveInteriorHotspot('kursu')}
              className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                activeInteriorHotspot === 'kursu'
                  ? 'bg-blue-600/40 border-blue-400 shadow-lg scale-105'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <Book className="w-5 h-5 text-blue-300" />
              <span className="text-xs font-bold text-blue-200">Vaaz Kürsüsü</span>
              <span className="text-[10px] text-slate-300">Sol Taraf</span>
            </button>

            {/* Mihrap & Kubbe center */}
            <div className="flex flex-col gap-2">
              <button
                onClick={() => setActiveInteriorHotspot('kubbe')}
                className={`p-2 rounded-xl border text-center transition-all flex flex-col items-center gap-0.5 ${
                  activeInteriorHotspot === 'kubbe'
                    ? 'bg-purple-600/40 border-purple-400 shadow-lg scale-105'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="w-10 h-5 border-t-4 border-l-2 border-r-2 border-purple-300 rounded-t-full" />
                <span className="text-xs font-bold text-purple-200">Kubbe</span>
              </button>

              <button
                onClick={() => setActiveInteriorHotspot('mihrap')}
                className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                  activeInteriorHotspot === 'mihrap'
                    ? 'bg-amber-600/40 border-amber-400 shadow-lg scale-105'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <Compass className="w-5 h-5 text-amber-300" />
                <span className="text-xs font-bold text-amber-200">Mihrap</span>
                <span className="text-[10px] text-slate-300">Kıble / Orta</span>
              </button>
            </div>

            {/* Minber */}
            <button
              onClick={() => setActiveInteriorHotspot('minber')}
              className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                activeInteriorHotspot === 'minber'
                  ? 'bg-emerald-600/40 border-emerald-400 shadow-lg scale-105'
                  : 'bg-white/5 border-white/10 hover:bg-white/10'
              }`}
            >
              <TrendingUp className="w-5 h-5 text-emerald-300" />
              <span className="text-xs font-bold text-emerald-200">Minber</span>
              <span className="text-[10px] text-slate-300">Sağ Taraf</span>
            </button>
          </div>
        </div>

        {/* Selected Part Detail */}
        <div className="bg-white/10 rounded-xl p-3 border border-white/15 flex items-start gap-3">
          <div className="p-2 bg-emerald-500/20 rounded-lg text-emerald-300 shrink-0">
            <Info className="w-5 h-5" />
          </div>
          <div>
            <h5 className="font-bold text-sm text-amber-300">{current.label}</h5>
            <p className="text-xs text-slate-200 mt-0.5">{current.desc}</p>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'mosque_exterior') {
    const exteriorParts = [
      { id: 'minare', label: 'Minare', icon: TowerControl, desc: 'Ezan okunan göğe uzanan zarif kule.' },
      { id: 'serefe', label: 'Şerefe', icon: Building, desc: 'Minarenin etrafını saran ezan balkonu.' },
      { id: 'alem', label: 'Alem', icon: Moon, desc: 'En tepedeki hilal şeklindeki madeni alem.' },
      { id: 'sadirvan', label: 'Şadırvan', icon: Droplets, desc: 'Avluda abdest alınan çeşmeli havuz.' }
    ];

    const cur = exteriorParts.find((p) => p.id === activeExteriorHotspot) || exteriorParts[0];

    return (
      <div className="bg-gradient-to-br from-slate-900 via-teal-950 to-indigo-950 rounded-2xl p-4 sm:p-6 text-white shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm sm:text-base font-bold flex items-center gap-2">
            <TowerControl className="w-5 h-5 text-teal-400" />
            Caminin Dış Mimarisi & Bölümleri
          </h4>
          <span className="text-[11px] text-teal-200 bg-teal-900/60 px-2 py-0.5 rounded-md">
            Keşfetmek için tıklayın
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
          {exteriorParts.map((part) => {
            const isSel = activeExteriorHotspot === part.id;
            const Icon = part.icon;
            return (
              <button
                key={part.id}
                onClick={() => setActiveExteriorHotspot(part.id)}
                className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                  isSel
                    ? 'bg-teal-500/30 border-teal-400 text-white shadow-md scale-105'
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                <Icon className="w-5 h-5 text-teal-300" />
                <span className="text-xs font-bold">{part.label}</span>
              </button>
            );
          })}
        </div>

        <div className="bg-teal-950/70 rounded-xl p-3.5 border border-teal-800/60 flex items-start gap-3">
          <div className="p-2 bg-teal-500/20 rounded-lg text-teal-300 shrink-0">
            <cur.icon className="w-5 h-5" />
          </div>
          <div>
            <h5 className="font-bold text-sm text-teal-200">{cur.label}</h5>
            <p className="text-xs text-slate-200 mt-1">{cur.desc}</p>
          </div>
        </div>
      </div>
    );
  }

  // Default / Community Spirit & Külliye
  return (
    <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 rounded-2xl p-4 sm:p-6 text-white shadow-xl">
      <div className="flex items-center gap-2 mb-3">
        <Users className="w-5 h-5 text-emerald-400" />
        <h4 className="text-sm sm:text-base font-bold text-white">
          Caminin Toplumsal Rolü ve Kardeşlik
        </h4>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white/10 rounded-xl p-3 border border-white/15">
          <div className="text-emerald-300 font-bold text-xs mb-1 flex items-center gap-1">
            <Heart className="w-3.5 h-3.5" /> Birlik ve Beraberlik
          </div>
          <p className="text-[11px] text-slate-200">
            Farklı yaş, meslek ve durumdaki tüm insanlar saflarda eşitçe omuz omuza durur.
          </p>
        </div>
        <div className="bg-white/10 rounded-xl p-3 border border-white/15">
          <div className="text-amber-300 font-bold text-xs mb-1 flex items-center gap-1">
            <Building className="w-3.5 h-3.5" /> Külliye Kültürü
          </div>
          <p className="text-[11px] text-slate-200">
            Cami çevresinde aşevi, hastane, okul ve kütüphaneyle tüm halkın derdine derman olunur.
          </p>
        </div>
        <div className="bg-white/10 rounded-xl p-3 border border-white/15">
          <div className="text-cyan-300 font-bold text-xs mb-1 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> İlim ve Sohbet
          </div>
          <p className="text-[11px] text-slate-200">
            Suffe geleneğinden günümüze camiler Kur'an ve ahlak öğrenme mekanlarıdır.
          </p>
        </div>
      </div>
    </div>
  );
};
