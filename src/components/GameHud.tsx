import React, { useState } from 'react';
import {
  HelpCircle,
  Map as MapIcon,
  Pause,
  Play,
  Shield,
  Home,
  RotateCcw,
} from 'lucide-react';
import { getGuideById } from '../data/scenarios';
import { SessionRecord } from '../types/game';
import { AudioSettings } from '../utils/storage';
import { AudioSettingsPanel, SpeakerButton } from './AudioControls';
import { AvatarSvg } from './AvatarSvg';
import { SigapLogo } from './SigapLogo';

interface GameHudProps {
  session: SessionRecord;
  audioSettings: AudioSettings;
  isMusicPlaying: boolean;
  onToggleSpeaker: () => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onGoToMap?: () => void;
  onGoHome: () => void;
  onResetSession?: () => void;
  showMapButton?: boolean;
  couragePulse?: boolean;
}

export const GameHud: React.FC<GameHudProps> = ({
  session,
  audioSettings,
  isMusicPlaying,
  onToggleSpeaker,
  onToggleMusic,
  onToggleSfx,
  onGoToMap,
  onGoHome,
  onResetSession,
  showMapButton = true,
  couragePulse = false,
}) => {
  const [showHelp, setShowHelp] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const guide = getGuideById(session.guideId);

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-6 py-2.5">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Left: Brand & Player + Mentor identity */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onGoHome}
              className="hover:opacity-85 transition-opacity focus-visible:outline-2 focus-visible:outline-[#173D69] rounded-xl"
              title="Kembali ke Beranda"
            >
              <SigapLogo size="sm" />
            </button>
            <div className="hidden sm:flex items-center gap-2.5 pl-3 border-l border-slate-200">
              <div className="flex items-center -space-x-2 shrink-0">
                <div
                  className="w-9 h-9 rounded-full bg-[#E6EEF8] border-2 border-[#55C6B0] overflow-hidden flex items-center justify-center z-10"
                  title={`Penjelajah: ${session.nickname}`}
                >
                  <AvatarSvg avatar={session.avatar} expression="happy" size={38} />
                </div>
                <div
                  className="w-8 h-8 rounded-full bg-[#FFF6DB] border-2 border-[#FFD166] overflow-hidden flex items-center justify-center"
                  title={`Pendamping: ${guide.name}`}
                >
                  <AvatarSvg avatar={guide.avatar} expression="happy" size={34} />
                </div>
              </div>
              <div className="leading-tight">
                <p className="text-xs sm:text-sm font-bold text-[#173D69] truncate max-w-[175px]">
                  Penjelajah: {session.nickname}
                </p>
                <p className="text-[11px] text-slate-500 tabular-nums truncate max-w-[175px]">
                  {guide.name} · {session.completedLevels.length}/3 Misi
                </p>
              </div>
            </div>
          </div>

          {/* Center: METERAN KEBERANIAN */}
          <div
            className={`flex items-center gap-2.5 bg-[#F5F8FC] border border-slate-200 rounded-2xl px-3.5 py-1.5 min-w-[200px] sm:min-w-[270px] transition-transform duration-200 ${
              couragePulse ? 'scale-105 ring-2 ring-[#FFD166]' : ''
            }`}
            title="Meteran motivasi permainan saat kamu berlatih memilih tindakan aman"
          >
            <div className="w-8 h-8 rounded-xl bg-[#FFD166] flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4 text-[#173D69]" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#173D69]">
                <span className="truncate">METERAN KEBERANIAN</span>
                <span className="tabular-nums">{session.courageMeter}%</span>
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mt-1">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#55C6B0] to-[#FFD166] transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.max(5, session.courageMeter))}%` }}
                />
              </div>
            </div>
          </div>

          {/* Right: Controls (Speaker, Bantuan, Jeda — no microphone button) */}
          <div className="flex items-center gap-2">
            {showMapButton && onGoToMap && (
              <button
                type="button"
                onClick={onGoToMap}
                className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#E6EEF8] hover:bg-[#d5e4f5] text-[#173D69] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <MapIcon className="w-4 h-4" />
                <span className="hidden md:inline">Peta Sekolah</span>
              </button>
            )}

            <SpeakerButton
              audioSettings={audioSettings}
              isMusicPlaying={isMusicPlaying}
              onToggleSpeaker={onToggleSpeaker}
            />

            <button
              type="button"
              onClick={() => setShowHelp(true)}
              aria-label="Petunjuk Permainan"
              title="Petunjuk Permainan"
              className="min-h-[40px] min-w-[40px] rounded-xl bg-slate-100 hover:bg-slate-200 text-[#173D69] inline-flex items-center justify-center transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setConfirmReset(false);
                setIsPaused(true);
              }}
              aria-label="Jeda Permainan"
              title="Jeda Permainan"
              className="min-h-[40px] min-w-[40px] rounded-xl bg-slate-100 hover:bg-slate-200 text-[#173D69] inline-flex items-center justify-center transition-colors"
            >
              <Pause className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Help Modal */}
      {showHelp && (
        <div className="fixed inset-0 z-50 bg-[#173D69]/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-xl font-extrabold text-[#173D69] mb-2">
              Petunjuk Bermain SIGAP
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Di SIGAP, kamu berlatih menjadi teman yang berani peduli dan bertindak aman!
            </p>
            <ul className="space-y-3 text-sm text-slate-700 mb-6">
              <li>
                <strong className="text-[#173D69]">1. Baca atau Dengarkan Cerita:</strong>{' '}
                Perhatikan ekspresi teman-temanmu di setiap lokasi sekolah. Kamu bisa menekan tombol ulangi narasi kapan saja.
              </li>
              <li>
                <strong className="text-[#173D69]">2. Pilih Tindakan Aman:</strong>{' '}
                Tidak ada hukuman atau kalah permainan. Jika pilihanmu belum membantu, kamu bisa mencoba lagi dengan cara yang lebih aman!
              </li>
              <li>
                <strong className="text-[#173D69]">3. Meteran Keberanian:</strong>{' '}
                Meteran ini bertambah setiap kali kamu berhasil membantu teman dengan aman sebagai penyemangat belajarmu.
              </li>
              <li>
                <strong className="text-[#173D69]">4. Ingat Selalu:</strong>{' '}
                Jika kamu melihat atau mengalami perundungan di dunia nyata, segera ceritakan kepada guru, orang tua, atau orang dewasa yang kamu percaya.
              </li>
            </ul>
            <button
              type="button"
              onClick={() => setShowHelp(false)}
              className="w-full min-h-[44px] rounded-2xl bg-[#173D69] hover:bg-[#1f4f87] text-white font-bold text-sm transition-colors"
            >
              Mengerti, Ayo Lanjut!
            </button>
          </div>
        </div>
      )}

      {/* Pause Modal */}
      {isPaused && (
        <div className="fixed inset-0 z-50 bg-[#173D69]/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-xl border border-slate-200 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#FFF6DB] text-[#173D69] flex items-center justify-center mx-auto mb-4">
              <Pause className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-extrabold text-[#173D69] mb-2">
              Permainan Dijeda
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Istirahat sebentar ya, {session.nickname}. Progresmu sudah tersimpan otomatis.
            </p>

            {!confirmReset ? (
              <div className="space-y-3">
                <AudioSettingsPanel
                  audioSettings={audioSettings}
                  onToggleMaster={onToggleSpeaker}
                  onToggleMusic={onToggleMusic}
                  onToggleSfx={onToggleSfx}
                />

                <button
                  type="button"
                  onClick={() => setIsPaused(false)}
                  className="w-full min-h-[46px] rounded-2xl bg-[#55C6B0] hover:bg-[#46b39d] text-[#173D69] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Play className="w-4 h-4" />
                  Lanjutkan Bermain
                </button>
                {showMapButton && onGoToMap && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsPaused(false);
                      onGoToMap();
                    }}
                    className="w-full min-h-[44px] rounded-2xl bg-[#E6EEF8] hover:bg-[#d6e4f5] text-[#173D69] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MapIcon className="w-4 h-4" />
                    Kembali ke Peta Sekolah
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setIsPaused(false);
                    onGoHome();
                  }}
                  className="w-full min-h-[44px] rounded-2xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Home className="w-4 h-4" />
                  Kembali ke Beranda
                </button>
                {onResetSession && (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="w-full min-h-[42px] rounded-2xl border border-[#F3A6B8] hover:bg-[#FDE8ED] text-[#D9536F] font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Hapus Progres & Mulai Dari Awal
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3 text-left bg-[#FDE8ED] p-4 rounded-2xl border border-[#F3A6B8]">
                <p className="text-xs font-bold text-[#173D69]">
                  Yakin ingin menghapus progres dan mengulang permainan dari awal?
                </p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="flex-1 min-h-[40px] rounded-xl bg-white border border-slate-200 text-xs font-bold text-[#173D69]"
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsPaused(false);
                      setConfirmReset(false);
                      onResetSession?.();
                    }}
                    className="flex-1 min-h-[40px] rounded-xl bg-[#D9536F] text-white text-xs font-bold"
                  >
                    Ya, Ulangi
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
