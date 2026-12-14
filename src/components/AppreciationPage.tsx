import React, { useState } from 'react';
import { BarChart3, CheckCircle2, Download, Home, RotateCcw } from 'lucide-react';
import { STORY_LEVELS, getGuideById } from '../data/scenarios';
import { SessionRecord } from '../types/game';
import { playSoundEffect } from '../utils/audio';
import { downloadDutaSigapCertificate } from '../utils/certificatePdf';
import { AudioSettings } from '../utils/storage';
import { SpeakerButton } from './AudioControls';
import { AvatarSvg } from './AvatarSvg';
import { SigapLogo } from './SigapLogo';

interface AppreciationPageProps {
  session: SessionRecord;
  audioSettings: AudioSettings;
  isMusicPlaying: boolean;
  onToggleSpeaker: () => void;
  onViewResults: () => void;
  onGoHome: () => void;
  onPlayAgain: () => void;
}

const DutaBadgeSvg: React.FC = () => (
  <svg width="112" height="112" viewBox="0 0 120 120" fill="none" aria-hidden="true">
    <circle cx="60" cy="60" r="54" fill="#FFD166" stroke="#173D69" strokeWidth="4" />
    <circle cx="60" cy="60" r="44" fill="#173D69" stroke="#55C6B0" strokeWidth="3" />
    <path
      d="M60 28L67.5 44.5L85.5 46.8L72.2 59.3L75.7 77.2L60 68.4L44.3 77.2L47.8 59.3L34.5 46.8L52.5 44.5L60 28Z"
      fill="#FFD166"
    />
    <path
      d="M42 86L34 110L48 103L54 114L60 90"
      fill="#55C6B0"
      stroke="#173D69"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M78 86L86 110L72 103L66 114L60 90"
      fill="#F3A6B8"
      stroke="#173D69"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
  </svg>
);

export const AppreciationPage: React.FC<AppreciationPageProps> = ({
  session,
  audioSettings,
  isMusicPlaying,
  onToggleSpeaker,
  onViewResults,
  onGoHome,
  onPlayAgain,
}) => {
  const [downloaded, setDownloaded] = useState(false);
  const guide = getGuideById(session.guideId);

  const handleDownloadPdf = () => {
    playSoundEffect('levelUp');
    downloadDutaSigapCertificate(session);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 4000);
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col">
      <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              playSoundEffect('click');
              onGoHome();
            }}
            className="focus-visible:outline-2 focus-visible:outline-[#173D69] rounded-xl"
            aria-label="Kembali ke Beranda"
          >
            <SigapLogo size="sm" />
          </button>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-xs sm:text-sm font-bold text-[#2D9B86]">
              Apresiasi Penyelesaian Misi
            </span>
            <SpeakerButton
              audioSettings={audioSettings}
              isMusicPlaying={isMusicPlaying}
              onToggleSpeaker={onToggleSpeaker}
            />
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border-2 border-[#55C6B0] shadow-sm text-center space-y-6">
          <div>
            <p className="text-sm font-bold text-[#2D9B86] mb-1">
              Penghargaan Penjelajah Sekolah Aman
            </p>
            <h1 className="text-2xl sm:text-4xl font-black text-[#173D69] leading-tight">
              SELAMAT! KAMU TELAH MENJADI DUTA SIGAP!
            </h1>
          </div>

          {/* Player Avatar + Duta SIGAP Badge + Female Mentor */}
          <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-5 py-2">
            <div className="flex flex-col items-center">
              <div className="w-36 h-36 rounded-full bg-[#E6EEF8] border-4 border-[#55C6B0] flex items-center justify-center overflow-hidden shadow-sm">
                <AvatarSvg avatar={session.avatar} expression="happy" size={140} />
              </div>
              <p className="text-xs font-bold text-[#2D9B86] mt-3">
                Penjelajah SIGAP
              </p>
              <p className="font-display font-black text-xl text-[#173D69]">
                {session.nickname}
              </p>
            </div>

            <div className="flex flex-col items-center bg-[#FFFDF5] rounded-3xl p-5 border border-[#FFD166]">
              <DutaBadgeSvg />
              <p className="font-display font-extrabold text-base text-[#173D69] mt-2">
                Lencana Duta SIGAP
              </p>
              <p className="text-xs text-slate-600 tabular-nums">
                Meteran Keberanian: {session.courageMeter}%
              </p>
            </div>

            <div className="flex flex-col items-center bg-[#F5F8FC] rounded-3xl p-5 border border-slate-200">
              <div className="w-24 h-24 rounded-full bg-[#FFF6DB] border-3 border-[#FFD166] flex items-center justify-center overflow-hidden shadow-sm">
                <AvatarSvg avatar={guide.avatar} expression="happy" size={96} />
              </div>
              <p className="text-xs font-bold text-[#2D9B86] mt-2">
                Pendamping Petualangan
              </p>
              <p className="font-display font-extrabold text-base text-[#173D69]">
                {guide.name}
              </p>
              <p className="text-[11px] text-slate-600 mt-1">
                “Bangga sekali dengan keberanianmu, {session.nickname}!”
              </p>
            </div>
          </div>

          {/* Completed Missions Summary */}
          <div className="text-left bg-[#F5F8FC] rounded-2xl p-5 border border-slate-200">
            <h2 className="text-sm font-extrabold text-[#173D69] mb-3">
              Ringkasan Misi yang Diselesaikan:
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {STORY_LEVELS.map((lvl) => (
                <div
                  key={lvl.id}
                  className="bg-white rounded-2xl p-3.5 border border-slate-200 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#2D9B86] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold text-[#173D69]">
                      Level {lvl.id} · {lvl.title}
                    </p>
                    <p className="text-[11px] text-slate-600">{lvl.badgeName}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inspirational Message */}
          <div className="rounded-2xl bg-[#FFF6DB] border border-[#FFD166] p-5">
            <p className="font-display font-extrabold text-base sm:text-lg text-[#173D69]">
              “Anak hebat bukanlah anak yang selalu menang, tetapi anak yang berani peduli dan membantu dengan cara yang aman.”
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleDownloadPdf}
              className="min-h-[50px] px-7 py-3 rounded-2xl bg-[#FFD166] hover:bg-[#f6c44e] text-[#173D69] font-black text-sm sm:text-base inline-flex items-center gap-2 shadow-sm transition-colors"
            >
              <Download className="w-5 h-5" />
              Unduh Sertifikat PDF
            </button>

            <button
              type="button"
              onClick={onViewResults}
              className="min-h-[50px] px-6 py-3 rounded-2xl bg-[#173D69] hover:bg-[#1f4d82] text-white font-bold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
            >
              <BarChart3 className="w-5 h-5" />
              Lihat Hasil Permainan
            </button>

            <button
              type="button"
              onClick={onPlayAgain}
              className="min-h-[50px] px-6 py-3 rounded-2xl bg-[#55C6B0] hover:bg-[#47b49e] text-[#173D69] font-extrabold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              Mainkan Kembali
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="min-h-[50px] px-6 py-3 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-[#173D69] font-bold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
            >
              <Home className="w-5 h-5" />
              Kembali ke Beranda
            </button>
          </div>

          {downloaded && (
            <p className="text-xs font-bold text-[#2D9B86]">
              Sertifikat PDF berhasil dibuat dan diunduh ke perangkatmu!
            </p>
          )}

          <p className="text-xs text-slate-500 pt-2 border-t border-slate-100">
            Catatan: Sertifikat ini merupakan bentuk apresiasi atas penyelesaian permainan edukasi SIGAP, bukan sertifikasi kompetensi psikologis.
          </p>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 px-4 py-5">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm font-bold text-[#173D69]">PKM-RSH UNISA @2026</p>
        </div>
      </footer>
    </div>
  );
};
