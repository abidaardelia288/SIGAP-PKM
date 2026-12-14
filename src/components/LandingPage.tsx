import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  Eye,
  Heart,
  HeartHandshake,
  Menu,
  Play,
  RotateCcw,
  ShieldCheck,
  Smile,
  Users,
  X,
} from 'lucide-react';
import { GAME_ASSETS } from '../data/assets';
import { getGuideById } from '../data/scenarios';
import { SessionRecord } from '../types/game';
import { playSoundEffect } from '../utils/audio';
import { AudioSettings } from '../utils/storage';
import { SpeakerButton } from './AudioControls';
import { AvatarSvg } from './AvatarSvg';
import {
  HeroFloatingDecor,
  RotatingPhrase,
  ScrollReveal,
  StaggeredHeadline,
} from './MotionPrimitives';
import { SigapLogo } from './SigapLogo';

interface LandingPageProps {
  existingSession: SessionRecord | null;
  audioSettings: AudioSettings;
  isMusicPlaying: boolean;
  onToggleSpeaker: () => void;
  onStartMission: () => void;
  onResumeMission: () => void;
  onResetSession: () => void;
  onOpenAbout: () => void;
  onOpenHowTo: () => void;
}

const BENEFITS = [
  {
    title: 'Belajar Memahami Perasaan Teman',
    desc: 'Mengenali ekspresi sedih, takut, atau cemas saat teman menghadapi situasi yang tidak nyaman.',
    icon: Heart,
    bg: '#FDE8ED',
    iconColor: '#D9536F',
  },
  {
    title: 'Mengenali Berbagai Bentuk Perundungan',
    desc: 'Membedakan perundungan verbal, pengucilan sosial, fisik ringan, serta ejekan di grup chat.',
    icon: Eye,
    bg: '#E6EEF8',
    iconColor: '#173D69',
  },
  {
    title: 'Mengetahui Cara Membantu Korban',
    desc: 'Mempraktikkan langkah ramah seperti menenangkan teman, mengajak bergabung, dan mengalihkan situasi.',
    icon: HeartHandshake,
    bg: '#E5F7F3',
    iconColor: '#2D9B86',
  },
  {
    title: 'Berani Mengambil Tindakan yang Aman',
    desc: 'Memilih tindakan penolong tanpa kekerasan fisik atau balas dendam yang berbahaya.',
    icon: ShieldCheck,
    bg: '#FFF6DB',
    iconColor: '#C99018',
  },
  {
    title: 'Belajar Meminta Bantuan Orang Dewasa',
    desc: 'Mengetahui kapan dan bagaimana melapor kepada guru, petugas sekolah, atau orang tua tepercaya.',
    icon: Users,
    bg: '#E6EEF8',
    iconColor: '#173D69',
  },
  {
    title: 'Menjadi Teman yang Peduli',
    desc: 'Menumbuhkan kebiasaan saling menghargai agar sekolah menjadi tempat bermain yang nyaman bagi semua.',
    icon: Smile,
    bg: '#E5F7F3',
    iconColor: '#2D9B86',
  },
];

const HOW_TO_STEPS = [
  { step: '1', title: 'Buat karakter', desc: 'Tulis nama panggilan dan hias karakter avatarmu.' },
  { step: '2', title: 'Jawab pertanyaan awal', desc: 'Pilih ekspresi wajah sesuai perasaanmu saat ini.' },
  { step: '3', title: 'Jelajahi peta sekolah', desc: 'Buka lokasi Kantin, Ruang Kelas, dan Lorong.' },
  { step: '4', title: 'Selesaikan misi', desc: 'Pilih kartu tindakan aman dan baca ceritanya.' },
  { step: '5', title: 'Jawab pertanyaan akhir', desc: 'Lihat perbandingan cerita jawabanmu di akhir.' },
  { step: '6', title: 'Dapatkan apresiasi Duta SIGAP', desc: 'Klaim lencana dan unduh sertifikat PDF.' },
];

const HERO_HEADLINE_WORDS: Array<{ text: string; emphasize?: 'wave' | 'settle' }> = [
  { text: 'Berani', emphasize: 'wave' },
  { text: 'Peduli,', emphasize: 'settle' },
  { text: 'Berani', emphasize: 'wave' },
  { text: 'Bertindak!', emphasize: 'settle' },
];

const HERO_ROTATING_PHRASES = [
  'Setiap Anak Bisa Menjadi Pahlawan!',
  'Berani Membantu, Berani Peduli!',
  'Jadilah Teman yang Baik untuk Semua!',
  'Bersama SIGAP, Ciptakan Sekolah Ramah!',
];

const HERO_DESCRIPTION_PARTS = [
  'Yuk, ikuti petualangan seru,',
  'belajar memahami teman,',
  'dan temukan cara aman untuk membantu teman yang mengalami perundungan.',
];

export const LandingPage: React.FC<LandingPageProps> = ({
  existingSession,
  audioSettings,
  isMusicPlaying,
  onToggleSpeaker,
  onStartMission,
  onResumeMission,
  onResetSession,
  onOpenAbout,
  onOpenHowTo,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (id: string) => {
    playSoundEffect('click');
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => scrollToSection('beranda')}
            className="focus-visible:outline-2 focus-visible:outline-[#173D69] rounded-xl"
            aria-label="SIGAP Beranda"
          >
            <SigapLogo size="md" />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#173D69]">
            <button
              type="button"
              onClick={() => scrollToSection('beranda')}
              className="hover:text-[#2D9B86] transition-colors whitespace-nowrap shrink-0"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cara-bermain')}
              className="hover:text-[#2D9B86] transition-colors whitespace-nowrap shrink-0"
            >
              Cara Bermain
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('manfaat')}
              className="hover:text-[#2D9B86] transition-colors whitespace-nowrap shrink-0"
            >
              Manfaat SIGAP
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('tentang')}
              className="hover:text-[#2D9B86] transition-colors whitespace-nowrap shrink-0"
            >
              Tentang SIGAP
            </button>
          </nav>

          {/* Primary Header CTA, Speaker Control & Mobile Menu Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <SpeakerButton
              audioSettings={audioSettings}
              isMusicPlaying={isMusicPlaying}
              onToggleSpeaker={onToggleSpeaker}
            />

            <button
              type="button"
              onClick={existingSession ? onResumeMission : onStartMission}
              onMouseEnter={() => playSoundEffect('hover')}
              className="hidden sm:inline-flex min-h-[42px] px-5 py-2 rounded-2xl bg-[#173D69] hover:bg-[#1f4f82] text-white text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap shrink-0 items-center"
            >
              {existingSession ? 'LANJUTKAN MISI' : 'MULAI MISI'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="md:hidden min-h-[44px] min-w-[44px] rounded-xl bg-[#F5F8FC] border border-slate-200 text-[#173D69] inline-flex items-center justify-center"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden pt-4 pb-2 border-t border-slate-100 mt-3 space-y-2">
            <button
              type="button"
              onClick={() => scrollToSection('beranda')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold text-[#173D69] hover:bg-[#F5F8FC]"
            >
              Beranda
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('cara-bermain')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold text-[#173D69] hover:bg-[#F5F8FC]"
            >
              Cara Bermain
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('manfaat')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold text-[#173D69] hover:bg-[#F5F8FC]"
            >
              Manfaat SIGAP
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('tentang')}
              className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-bold text-[#173D69] hover:bg-[#F5F8FC]"
            >
              Tentang SIGAP
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (existingSession) {
                  onResumeMission();
                } else {
                  onStartMission();
                }
              }}
              className="w-full min-h-[46px] px-4 py-2.5 rounded-2xl bg-[#173D69] text-white text-sm font-extrabold"
            >
              {existingSession ? 'LANJUTKAN MISI' : 'MULAI MISI'}
            </button>
          </div>
        )}
      </header>

      <main className="flex-1 overflow-x-clip">
        {/* Hero Section */}
        <section
          id="beranda"
          className="relative max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16"
        >
          <HeroFloatingDecor />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-extrabold text-[#2D9B86] mb-2"
              >
                Jadilah Pahlawan Kebaikan Bersama SIGAP!
              </motion.p>

              <StaggeredHeadline
                words={HERO_HEADLINE_WORDS}
                className="text-3xl sm:text-5xl font-black text-[#173D69] leading-[1.15] text-balance mb-3"
              />

              <RotatingPhrase
                phrases={HERO_ROTATING_PHRASES}
                intervalMs={2800}
                className="mb-4"
              />

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-6">
                {HERO_DESCRIPTION_PARTS.map((part, idx) =>
                  prefersReducedMotion ? (
                    <React.Fragment key={part}>
                      <span>{part}</span>
                      {idx < HERO_DESCRIPTION_PARTS.length - 1 ? ' ' : ''}
                    </React.Fragment>
                  ) : (
                    <React.Fragment key={part}>
                      <motion.span
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.52 + idx * 0.14,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="inline"
                      >
                        {part}
                      </motion.span>
                      {idx < HERO_DESCRIPTION_PARTS.length - 1 ? ' ' : ''}
                    </React.Fragment>
                  )
                )}
              </p>

              {/* Existing session resume card if present */}
              {existingSession && (() => {
                const guide = getGuideById(existingSession.guideId);
                return (
                  <div className="mb-5 bg-white rounded-2xl p-4 border-2 border-[#55C6B0] shadow-sm flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center -space-x-2 shrink-0">
                        <div className="w-12 h-12 rounded-full bg-[#E6EEF8] border-2 border-[#55C6B0] overflow-hidden flex items-center justify-center z-10">
                          <AvatarSvg avatar={existingSession.avatar} expression="happy" size={50} />
                        </div>
                        <div className="w-10 h-10 rounded-full bg-[#FFF6DB] border-2 border-[#FFD166] overflow-hidden flex items-center justify-center">
                          <AvatarSvg avatar={guide.avatar} expression="happy" size={42} />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-extrabold text-[#173D69]">
                          Penjelajah: {existingSession.nickname}
                        </p>
                        <p className="text-xs font-semibold text-[#2D9B86]">
                          Pendamping: {guide.name}
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          Progres tersimpan: {existingSession.completedLevels.length}/3 Misi · Meteran {existingSession.courageMeter}%
                        </p>
                      </div>
                    </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onResumeMission}
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-[#55C6B0] hover:bg-[#47b49e] text-[#173D69] font-extrabold text-sm inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Play className="w-4 h-4" />
                      Lanjutkan Misi
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowResetModal(true)}
                      title="Hapus progres dan mulai dari awal"
                      className="min-h-[42px] px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs font-bold inline-flex items-center gap-1 transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      Reset
                    </button>
                  </div>
                  </div>
                );
              })()}

              {/* Primary & Secondary CTAs */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap items-center gap-3 mb-5"
              >
                <div className="relative inline-flex">
                  {!prefersReducedMotion && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1 rounded-2xl bg-[#FFD166]/45 blur-[5px] animate-sigap-cta-ring"
                    />
                  )}
                  <motion.button
                    type="button"
                    onClick={existingSession ? onResumeMission : onStartMission}
                    onMouseEnter={() => playSoundEffect('hover')}
                    whileHover={prefersReducedMotion ? undefined : { scale: 1.03, y: -1 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                    className="group relative min-h-[54px] px-7 py-3.5 rounded-2xl bg-[#FFD166] hover:bg-[#f5c249] text-[#173D69] font-black text-base sm:text-lg shadow-sm hover:shadow-md inline-flex items-center gap-2.5 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>MULAI PETUALANGAN</span>
                    <motion.span
                      aria-hidden="true"
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { x: [0, 3.5, 0] }
                      }
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : {
                              duration: 1.4,
                              repeat: Infinity,
                              repeatDelay: 2.4,
                              ease: 'easeInOut',
                            }
                      }
                      className="inline-flex items-center group-hover:translate-x-1 transition-transform duration-200"
                    >
                      <ArrowRight className="w-5 h-5" />
                    </motion.span>
                  </motion.button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playSoundEffect('click');
                    onOpenHowTo();
                  }}
                  onMouseEnter={() => playSoundEffect('hover')}
                  className="group min-h-[50px] px-5 py-3 rounded-2xl bg-white hover:bg-[#E5F7F3]/75 border border-slate-200 hover:border-[#55C6B0] text-[#173D69] font-bold text-sm sm:text-base inline-flex items-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] hover:shadow-sm whitespace-nowrap shrink-0"
                >
                  <Compass className="w-4 h-4 text-[#55C6B0] transition-transform duration-200 group-hover:rotate-12 group-hover:scale-110" />
                  Cara Bermain
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSoundEffect('click');
                    onOpenAbout();
                  }}
                  onMouseEnter={() => playSoundEffect('hover')}
                  className="group min-h-[50px] px-5 py-3 rounded-2xl bg-white hover:bg-[#FDE8ED]/70 border border-slate-200 hover:border-[#F3A6B8] text-[#173D69] font-bold text-sm sm:text-base inline-flex items-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] hover:shadow-sm whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-4 h-4 text-[#F3A6B8] transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-110" />
                  Tentang SIGAP
                </button>
              </motion.div>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.88 }}
                className="text-xs sm:text-sm text-slate-500"
              >
                Untuk siswa SD kelas 4–6 · Tanpa login · Dapat dimainkan di HP, tablet, atau laptop
              </motion.p>
            </div>

            {/* Hero Illustration */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="h-full min-h-[280px] rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-sm relative">
                {!heroImgError ? (
                  <img
                    src={GAME_ASSETS.landingHero}
                    alt="Anak-anak Sekolah Dasar saling mendukung dengan ceria dan bersahabat di sekolah"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full min-h-[300px] bg-gradient-to-br from-[#E6EEF8] via-[#E5F7F3] to-[#FFF6DB] flex flex-col items-center justify-center p-8 text-center">
                    <SigapLogo size="lg" />
                    <p className="font-display font-bold text-lg text-[#173D69] mt-4">
                      Sekolah Ramah & Bebas Perundungan
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section Manfaat SIGAP */}
        <section id="manfaat" className="bg-white border-y border-slate-200 py-12 sm:py-16 px-4 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <ScrollReveal className="max-w-2xl mb-8">
              <p className="text-sm font-bold text-[#2D9B86] mb-1">
                Manfaat SIGAP
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#173D69]">
                Apa Saja yang Bisa Kamu Pelajari?
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {BENEFITS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <ScrollReveal
                    key={item.title}
                    delay={idx * 0.06}
                    onReveal={idx === 0 ? () => playSoundEffect('sparkle') : undefined}
                  >
                    <div className="h-full rounded-3xl bg-[#F5F8FC] p-6 border border-slate-200/80 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-sm">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                        style={{ backgroundColor: item.bg }}
                      >
                        <Icon className="w-6 h-6" style={{ color: item.iconColor }} />
                      </div>
                      <h3 className="font-display font-extrabold text-lg text-[#173D69] mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section Cara Bermain */}
        <section id="cara-bermain" className="max-w-6xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-bold text-[#2D9B86] mb-1">
                Cara Bermain
              </p>
              <h2 className="text-2xl sm:text-3xl font-black text-[#173D69]">
                Enam Langkah Mudah Petualangan SIGAP
              </h2>
            </div>
            <button
              type="button"
              onClick={() => {
                playSoundEffect('click');
                onOpenHowTo();
              }}
              className="group text-sm font-bold text-[#173D69] hover:text-[#2D9B86] inline-flex items-center gap-1.5 transition-colors self-start sm:self-auto"
            >
              Lihat Panduan Lengkap
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {HOW_TO_STEPS.map((item, idx) => (
              <ScrollReveal
                key={item.step}
                delay={idx * 0.06}
                onReveal={idx === 0 ? () => playSoundEffect('sparkle') : undefined}
              >
                <div className="h-full bg-white rounded-3xl p-5 border border-slate-200 shadow-sm flex items-start gap-4 transition-transform duration-200 hover:-translate-y-0.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#FFD166] text-[#173D69] font-display font-black text-lg flex items-center justify-center shrink-0 tabular-nums">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="font-display font-extrabold text-base sm:text-lg text-[#173D69] capitalize">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Section Tentang SIGAP */}
        <section id="tentang" className="max-w-6xl mx-auto px-4 sm:px-8 pb-14">
          <ScrollReveal>
            <div className="bg-[#173D69] text-white rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs sm:text-sm font-bold text-[#FFD166]">
                  Tentang SIGAP
                </p>
                <h2 className="text-2xl sm:text-3xl font-black">
                  Sistem Interaktif Game Anti-Perundungan
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  SIGAP adalah media game edukasi interaktif untuk membantu siswa sekolah dasar belajar menghadapi situasi perundungan melalui cerita sehari-hari dan simulasi pengambilan keputusan yang aman. Di sini kamu bisa berlatih menolong teman tanpa takut salah, dan selalu diingatkan untuk meminta bantuan guru atau orang dewasa tepercaya jika ada masalah di sekolah.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <button
                  type="button"
                  onClick={existingSession ? onResumeMission : onStartMission}
                  className="min-h-[50px] px-6 py-3 rounded-2xl bg-[#55C6B0] hover:bg-[#47b49e] text-[#173D69] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Award className="w-5 h-5" />
                  {existingSession ? 'Lanjutkan Misi' : 'Mulai Petualangan'}
                </button>
                <button
                  type="button"
                  onClick={onOpenAbout}
                  className="min-h-[46px] px-5 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Baca Selengkapnya
                </button>
              </div>
            </div>
          </ScrollReveal>
        </section>
      </main>

      {/* Mandatory Minimalist Footer */}
      <footer className="bg-white border-t border-slate-200 px-4 py-6 mt-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm font-bold text-[#173D69]">
            PKM-RSH UNISA @2026
          </p>
        </div>
      </footer>

      {/* Reset Progress Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-[#173D69]/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-xl border border-slate-200">
            <h3 className="text-lg font-extrabold text-[#173D69] mb-2">
              Mulai Ulang Permainan?
            </h3>
            <p className="text-sm text-slate-600 mb-5">
              Progres petualangan dan karakter saat ini akan dihapus agar kamu bisa membuat karakter baru dari awal.
            </p>
            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 text-sm font-bold text-[#173D69]"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowResetModal(false);
                  onResetSession();
                }}
                className="min-h-[42px] px-4 py-2 rounded-xl bg-[#D9536F] text-white text-sm font-bold"
              >
                Ya, Mulai Baru
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
