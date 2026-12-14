import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  MapPin,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { GAME_ASSETS } from '../data/assets';
import { STORY_LEVELS, getGuideById } from '../data/scenarios';
import { SessionRecord } from '../types/game';
import { playSoundEffect, speakIndonesian, stopSpeaking } from '../utils/audio';
import { AudioSettings } from '../utils/storage';
import { AvatarSvg } from './AvatarSvg';
import { GameHud } from './GameHud';

interface TutorialAndMapPageProps {
  session: SessionRecord;
  audioSettings: AudioSettings;
  isMusicPlaying: boolean;
  onToggleSpeaker: () => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onMarkTutorialSeen: () => void;
  onSelectLevel: (levelId: number) => void;
  onGoToPostTest: () => void;
  onGoHome: () => void;
  onResetSession: () => void;
}

const TUTORIAL_STEPS = [
  {
    title: '1. Cara Membaca Cerita',
    desc: 'Perhatikan gambar latar sekolah dan ekspresi temanmu. Baca kotak dialog dengan santai, lalu tekan tombol Lanjut.',
    icon: Sparkles,
    color: '#E6EEF8',
  },
  {
    title: '2. Cara Memilih Tindakan',
    desc: 'Pilih kartu tindakan yang paling aman untuk menolong teman di setiap situasi sekolah maupun grup chat.',
    icon: Shield,
    color: '#E5F7F3',
  },
  {
    title: '3. Cara Mendengarkan Narasi',
    desc: 'Gunakan tombol Speaker di bagian atas untuk mengatur suara, atau tekan tombol Ulangi Narasi dan Dengar Sapaan untuk suara pemandu.',
    icon: Volume2,
    color: '#FFF6DB',
  },
  {
    title: '4. Meteran Keberanian',
    desc: 'Setiap tindakan peduli yang aman akan mengisi Meteran Keberanianmu sebagai penyemangat menjadi Duta SIGAP!',
    icon: CheckCircle2,
    color: '#FDE8ED',
  },
  {
    title: '5. Cara Mencoba Kembali Pilihan',
    desc: 'Tidak ada Game Over! Jika pilihanmu belum membantu, kamu bisa mencoba kembali pilihan lain tanpa batas.',
    icon: RotateCcw,
    color: '#E6EEF8',
  },
];

export const TutorialAndMapPage: React.FC<TutorialAndMapPageProps> = ({
  session,
  audioSettings,
  isMusicPlaying,
  onToggleSpeaker,
  onToggleMusic,
  onToggleSfx,
  onMarkTutorialSeen,
  onSelectLevel,
  onGoToPostTest,
  onGoHome,
  onResetSession,
}) => {
  const [showTutorial, setShowTutorial] = useState(!session.tutorialSeen);
  const [tutorialStep, setTutorialStep] = useState(0);
  const [mapImgError, setMapImgError] = useState(false);

  const guide = getGuideById(session.guideId);
  const greetingText = `Hallo, ${session.nickname}! Selamat datang di petualangan SIGAP. Yuk, kita belajar menjadi teman yang berani peduli!`;

  useEffect(() => {
    if (showTutorial && audioSettings.masterEnabled) {
      speakIndonesian(greetingText, audioSettings.masterEnabled, session.guideId);
    }
    return () => stopSpeaking();
  }, [showTutorial]);

  const allLevelsDone = STORY_LEVELS.every((lvl) =>
    session.completedLevels.includes(lvl.id)
  );

  const isLevelUnlocked = (levelId: number) => {
    if (levelId === 1) return true;
    return session.completedLevels.includes(levelId - 1);
  };

  const handleFinishTutorial = () => {
    playSoundEffect('success');
    stopSpeaking();
    onMarkTutorialSeen();
    setShowTutorial(false);
  };

  const hotspotPositions: Record<number, { left: string; top: string }> = {
    1: { left: '24%', top: '44%' },
    2: { left: '53%', top: '30%' },
    3: { left: '77%', top: '52%' },
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col">
      <GameHud
        session={session}
        audioSettings={audioSettings}
        isMusicPlaying={isMusicPlaying}
        onToggleSpeaker={onToggleSpeaker}
        onToggleMusic={onToggleMusic}
        onToggleSfx={onToggleSfx}
        onGoHome={onGoHome}
        onResetSession={onResetSession}
        showMapButton={false}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8 space-y-6">
        {/* Guide Greeting Banner */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#FFF6DB] border-2 border-[#FFD166] shrink-0 flex items-center justify-center">
              <AvatarSvg avatar={guide.avatar} expression="happy" size={78} />
            </div>
            <div>
              <p className="text-xs font-bold text-[#2D9B86] mb-0.5">
                {guide.name} · Pemandu untuk {session.nickname}
              </p>
              <h1 className="text-lg sm:text-xl font-extrabold text-[#173D69] leading-snug">
                “{greetingText}”
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => speakIndonesian(greetingText, audioSettings.masterEnabled, session.guideId)}
              className="min-h-[42px] px-3.5 py-2 rounded-xl bg-[#FFF6DB] hover:bg-[#fdeca9] text-[#173D69] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <Volume2 className="w-4 h-4" />
              Dengar Sapaan
            </button>
            <button
              type="button"
              onClick={() => {
                playSoundEffect('click');
                setTutorialStep(0);
                setShowTutorial((prev) => !prev);
              }}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-[#173D69] text-xs font-bold transition-colors"
            >
              {showTutorial ? 'Tutup Tutorial' : 'Lihat Tutorial'}
            </button>
          </div>
        </div>

        {/* Interactive Tutorial Panel */}
        {showTutorial && (
          <section className="bg-white rounded-3xl p-6 border-2 border-[#55C6B0] shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <p className="text-xs font-bold text-[#2D9B86]">Panduan Cepat Bermain</p>
                <h2 className="text-xl font-extrabold text-[#173D69]">
                  Yuk Kenali Cara Bermain SIGAP
                </h2>
              </div>
              <span className="text-xs font-bold text-slate-500 tabular-nums">
                Langkah {tutorialStep + 1} dari {TUTORIAL_STEPS.length}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-5">
              {TUTORIAL_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const active = idx === tutorialStep;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => {
                      playSoundEffect('select');
                      setTutorialStep(idx);
                    }}
                    className={`text-left p-4 rounded-2xl border-2 transition-all ${
                      active
                        ? 'border-[#173D69] bg-[#F5F8FC] shadow-sm'
                        : 'border-slate-200 bg-white hover:border-[#55C6B0]'
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 text-[#173D69]"
                      style={{ backgroundColor: step.color }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-extrabold text-sm text-[#173D69] mb-1">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  speakIndonesian(
                    `${TUTORIAL_STEPS[tutorialStep].title}. ${TUTORIAL_STEPS[tutorialStep].desc}`,
                    audioSettings.masterEnabled,
                    session.guideId
                  )
                }
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#E6EEF8] hover:bg-[#d5e3f5] text-[#173D69] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <Volume2 className="w-4 h-4" />
                Bacakan Langkah Ini
              </button>

              {tutorialStep < TUTORIAL_STEPS.length - 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    playSoundEffect('click');
                    setTutorialStep((s) => s + 1);
                  }}
                  className="min-h-[44px] px-5 py-2 rounded-2xl bg-[#173D69] hover:bg-[#1f4d82] text-white text-sm font-bold inline-flex items-center gap-2 transition-colors"
                >
                  Langkah Berikutnya
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishTutorial}
                  className="min-h-[46px] px-6 py-2.5 rounded-2xl bg-[#FFD166] hover:bg-[#f6c44e] text-[#173D69] text-sm font-extrabold inline-flex items-center gap-2 transition-colors"
                >
                  Siap Jelajahi Peta Sekolah!
                  <Play className="w-4 h-4" />
                </button>
              )}
            </div>
          </section>
        )}

        {/* Interactive 2D Cartoon School Map */}
        <section className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-[#173D69]">
                Peta Sekolah Interaktif
              </h2>
              <p className="text-sm text-slate-600">
                Pilih lokasi misi di peta atau klik kartu level di bawah untuk mulai bermain.
              </p>
            </div>
            <div className="flex items-center gap-3 bg-[#F5F8FC] px-4 py-2 rounded-2xl border border-slate-200">
              <div className="flex items-center -space-x-2 shrink-0">
                <div className="w-10 h-10 rounded-full bg-[#E6EEF8] border-2 border-[#55C6B0] overflow-hidden flex items-center justify-center z-10">
                  <AvatarSvg avatar={session.avatar} expression="brave" size={40} />
                </div>
                <div className="w-9 h-9 rounded-full bg-[#FFF6DB] border-2 border-[#FFD166] overflow-hidden flex items-center justify-center">
                  <AvatarSvg avatar={guide.avatar} expression="happy" size={36} />
                </div>
              </div>
              <div className="text-xs">
                <p className="font-bold text-[#173D69]">
                  Penjelajah: {session.nickname}
                </p>
                <p className="text-slate-600 tabular-nums font-semibold">
                  Pendamping: {guide.name} · {session.completedLevels.length}/3 Level
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Map Canvas */}
          <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-[#E5F7F3] aspect-[16/9] max-h-[460px] w-full mb-6">
            {!mapImgError ? (
              <img
                src={GAME_ASSETS.schoolMap}
                alt="Peta kartun Sekolah Dasar dengan Kantin, Ruang Kelas, dan Lorong"
                referrerPolicy="no-referrer"
                onError={() => setMapImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#E5F7F3] via-[#F5F8FC] to-[#FFF6DB]" />
            )}

            {/* Subtle overlay gradient for pin legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#173D69]/30 via-transparent to-transparent pointer-events-none" />

            {/* Interactive Hotspots */}
            {STORY_LEVELS.map((level, idx) => {
              const completed = session.completedLevels.includes(level.id);
              const unlocked = isLevelUnlocked(level.id);
              const pos = hotspotPositions[level.id];

              return (
                <motion.button
                  key={level.id}
                  type="button"
                  disabled={!unlocked}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={
                    unlocked && !completed
                      ? { scale: [1, 1.04, 1], opacity: 1 }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={
                    unlocked && !completed
                      ? { duration: 2.2, repeat: Infinity, delay: idx * 0.15 }
                      : { duration: 0.25, delay: idx * 0.08 }
                  }
                  onClick={() => {
                    onSelectLevel(level.id);
                  }}
                  style={{ left: pos.left, top: pos.top }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group ${
                    unlocked ? 'cursor-pointer' : 'opacity-80 cursor-not-allowed'
                  }`}
                >
                  <div
                    className={`px-3 sm:px-4 py-2 rounded-2xl shadow-lg border-2 flex items-center gap-2 text-left min-h-[44px] ${
                      completed
                        ? 'bg-[#55C6B0] border-white text-[#173D69]'
                        : unlocked
                        ? 'bg-[#FFD166] border-[#173D69] text-[#173D69]'
                        : 'bg-slate-200/95 border-slate-400 text-slate-600'
                    }`}
                  >
                    <div className="w-7 h-7 rounded-xl bg-white/90 flex items-center justify-center shrink-0">
                      {completed ? (
                        <CheckCircle2 className="w-4 h-4 text-[#2D9B86]" />
                      ) : unlocked ? (
                        <MapPin className="w-4 h-4 text-[#173D69]" />
                      ) : (
                        <Lock className="w-4 h-4 text-slate-500" />
                      )}
                    </div>
                    <div className="leading-tight">
                      <p className="text-[11px] font-bold uppercase tracking-wide">
                        Level {level.id}
                      </p>
                      <p className="text-xs sm:text-sm font-extrabold whitespace-nowrap">
                        {level.title}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Accessible Level Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STORY_LEVELS.map((level) => {
              const completed = session.completedLevels.includes(level.id);
              const unlocked = isLevelUnlocked(level.id);

              return (
                <div
                  key={level.id}
                  className={`rounded-2xl p-5 border-2 flex flex-col justify-between transition-colors ${
                    completed
                      ? 'bg-[#E5F7F3]/60 border-[#55C6B0]'
                      : unlocked
                      ? 'bg-[#FFFDF5] border-[#FFD166]'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2 text-xs font-bold">
                      <span className="text-[#173D69]">
                        Level {level.id} · {level.bullyingType}
                      </span>
                      <span
                        className={
                          completed
                            ? 'text-[#2D9B86]'
                            : unlocked
                            ? 'text-[#C99018]'
                            : 'text-slate-400'
                        }
                      >
                        {completed ? 'Selesai' : unlocked ? 'Terbuka' : 'Terkunci'}
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-lg text-[#173D69] mb-1">
                      {level.locationName}
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">{level.shortDesc}</p>
                  </div>

                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => {
                      onSelectLevel(level.id);
                    }}
                    className={`w-full min-h-[46px] rounded-xl font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors ${
                      completed
                        ? 'bg-white border border-[#55C6B0] text-[#173D69] hover:bg-[#E5F7F3]'
                        : unlocked
                        ? 'bg-[#173D69] hover:bg-[#1f4f82] text-white'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    {completed ? (
                      <>
                        <Play className="w-4 h-4" />
                        Mainkan Ulang
                      </>
                    ) : unlocked ? (
                      <>
                        <Play className="w-4 h-4" />
                        Mulai Level {level.id}
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        Selesaikan Level {level.id - 1} Dulu
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Post-Test Unlock Card */}
        <section
          className={`rounded-3xl p-6 border-2 flex flex-col sm:flex-row items-center justify-between gap-4 ${
            allLevelsDone
              ? 'bg-[#173D69] border-[#55C6B0] text-white'
              : 'bg-white border-slate-200 text-[#173D69]'
          }`}
        >
          <div>
            <p
              className={`text-xs font-bold mb-1 ${
                allLevelsDone ? 'text-[#FFD166]' : 'text-slate-500'
              }`}
            >
              Tahap Akhir Petualangan
            </p>
            <h2 className="text-lg sm:text-xl font-extrabold">
              {allLevelsDone
                ? 'Semua Misi Sekolah Selesai! Yuk Isi Pertanyaan Akhir & Klaim Lencana Duta SIGAP!'
                : 'Selesaikan Level 1, 2, dan 3 untuk Membuka Pertanyaan Akhir & Sertifikat Duta SIGAP'}
            </h2>
          </div>

          <button
            type="button"
            disabled={!allLevelsDone}
            onClick={() => {
              playSoundEffect('success');
              onGoToPostTest();
            }}
            className={`min-h-[48px] px-6 py-3 rounded-2xl font-extrabold text-sm inline-flex items-center gap-2 shrink-0 transition-colors ${
              allLevelsDone
                ? 'bg-[#FFD166] hover:bg-[#f6c44e] text-[#173D69]'
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
            }`}
          >
            {allLevelsDone ? 'Lanjut ke Pertanyaan Akhir' : 'Terkunci'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-200 px-4 py-5 mt-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm font-bold text-[#173D69]">PKM-RSH UNISA @2026</p>
        </div>
      </footer>
    </div>
  );
};
