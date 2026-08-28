import React, { useState } from 'react';
import {
  Award,
  X,
  Printer,
  Sparkles,
  CheckCircle,
  Star,
  School,
  Calendar,
  UserCheck
} from 'lucide-react';
import { playSound } from '../utils/audio';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentName: string;
  setStudentName: (name: string) => void;
  earnedBadges: string[];
  soundEnabled: boolean;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  isOpen,
  onClose,
  studentName,
  setStudentName,
  earnedBadges,
  soundEnabled
}) => {
  const [inputName, setInputName] = useState<string>(studentName || 'Ahmet Yılmaz');

  if (!isOpen) return null;

  const handlePrint = () => {
    if (soundEnabled) playSound('click');
    setStudentName(inputName);
    window.print();
  };

  const currentDate = new Date().toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 rounded-3xl max-w-3xl w-full border border-white/10 shadow-2xl overflow-hidden animate-in zoom-in-95 my-auto">
        
        {/* Modal Top Bar (Hidden in Print) */}
        <div className="print:hidden p-4 bg-slate-950 text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h3 className="font-extrabold text-sm text-slate-100">Öğrenci Başarı Belgesi & Karnesi</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Student Name Input Controls (Hidden in Print) */}
        <div className="print:hidden p-4 bg-slate-950/60 border-b border-white/10 flex flex-col sm:flex-row items-center gap-3">
          <div className="flex-1 w-full">
            <label className="text-xs font-bold text-slate-300 block mb-1">
              Öğrenci Adı Soyadı:
            </label>
            <input
              id="input-certificate-name"
              type="text"
              value={inputName}
              onChange={(e) => {
                setInputName(e.target.value);
                setStudentName(e.target.value);
              }}
              placeholder="Öğrencinin adını yazınız..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-sm font-semibold text-slate-100 shadow-inner focus:ring-2 focus:ring-amber-400 focus:border-amber-400 placeholder-slate-500"
            />
          </div>
          <button
            id="btn-print-certificate"
            onClick={handlePrint}
            className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm shadow-[0_0_20px_rgba(16,185,129,0.4)] transition flex items-center justify-center gap-2 shrink-0 sm:mt-5"
          >
            <Printer className="w-4 h-4 text-slate-950" /> Belgeyi Yazdır / PDF İndir
          </button>
        </div>

        {/* Certificate Body (Optimized for Screen & Print) */}
        <div className="p-6 sm:p-10 bg-slate-950 print:bg-white relative">
          
          {/* Ornate Gold Certificate Border */}
          <div className="border-4 border-double border-amber-400/50 print:border-amber-600 rounded-3xl p-6 sm:p-8 text-center relative overflow-hidden bg-slate-900/90 print:bg-white print:text-slate-900 shadow-2xl">
            
            {/* Top Emblem */}
            <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-[0_0_25px_rgba(245,158,11,0.4)] mb-3 border-2 border-amber-300">
              <School className="w-8 h-8" />
            </div>

            <span className="text-[11px] font-extrabold uppercase tracking-widest text-emerald-400 print:text-emerald-800 block">
              MİLLİ EĞİTİM BAKANLIĞI 5. SINIF MÜFREDATI
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white print:text-slate-900 tracking-tight font-serif mt-1">
              DİN KÜLTÜRÜ VE AHLAK BİLGİSİ
            </h2>
            <h4 className="text-sm font-bold text-amber-300 print:text-amber-700 uppercase tracking-wider mt-0.5">
              ÜSTÜN BAŞARI BELGESİ
            </h4>

            {/* Recipient */}
            <div className="my-6">
              <p className="text-xs text-slate-400 print:text-slate-500 italic">Bu belge,</p>
              <div className="text-2xl sm:text-3xl font-black text-amber-200 print:text-emerald-900 border-b-2 border-amber-400/80 max-w-sm mx-auto py-1 font-serif">
                {inputName || 'Sevgili Öğrencimiz'}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 print:text-slate-700 max-w-lg mx-auto mt-3 leading-relaxed">
                <strong>"Peygamberlere İman"</strong> ve <strong>"Camilerimizi Tanıyalım"</strong> konularındaki tüm interaktif ders sunumlarını, cami mimarisi incelemelerini, peygamber kıssalarını ve pekiştirme oyunlarını başarıyla tamamladığı için verilmiştir.
              </p>
            </div>

            {/* Earned Badges Showcase */}
            <div className="my-4 pt-4 border-t border-white/10 print:border-slate-100">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Kazanılan Başarı Rozetleri:
              </span>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {(earnedBadges.length > 0 ? earnedBadges : ['Peygamber Kaşifi', 'Cami Mimarı', 'Bilgi Şampiyonu']).map((b, bIdx) => (
                  <span
                    key={bIdx}
                    className="inline-flex items-center gap-1 bg-amber-500/20 text-amber-300 border border-amber-500/30 print:bg-amber-100 print:text-amber-950 px-3 py-1 rounded-full text-xs font-bold shadow-xs"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Signature & Date Footer */}
            <div className="mt-8 pt-4 border-t border-white/10 print:border-slate-200 grid grid-cols-2 gap-4 items-end">
              <div className="text-left">
                <span className="text-[10px] text-slate-400 block">Tarih:</span>
                <span className="text-xs font-bold text-slate-200 print:text-slate-700">{currentDate}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block">Ders Öğretmeni:</span>
                <span className="text-xs font-bold text-amber-200 print:text-slate-800 font-serif">Din Kültürü & Ahlak Bilgisi Zümresi</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
