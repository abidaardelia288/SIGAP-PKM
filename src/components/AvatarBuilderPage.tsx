import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Palette,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import {
  FEMALE_ACCESSORIES,
  FEMALE_HAIR_STYLES,
  GUIDE_CHARACTERS,
  HAIR_COLORS,
  MALE_ACCESSORIES,
  MALE_HAIR_STYLES,
  OUTFIT_STYLES,
  SHIRT_COLORS,
  SKIN_TONES,
  getDefaultAvatarForGender,
  getGuideById,
} from '../data/scenarios';
import {
  AvatarConfig,
  CharacterExpression,
  GuideId,
  PlayerGender,
} from '../types/game';
import { playSoundEffect, speakIndonesian } from '../utils/audio';
import { AudioSettings, DRAFT_STORAGE_KEYS } from '../utils/storage';
import { SpeakerButton } from './AudioControls';
import { AvatarSvg } from './AvatarSvg';
import { SigapLogo } from './SigapLogo';

interface AvatarBuilderPageProps {
  initialNickname?: string;
  initialGender?: PlayerGender;
  initialAvatar?: AvatarConfig;
  initialGuideId?: GuideId;
  audioSettings: AudioSettings;
  isMusicPlaying: boolean;
  onToggleSpeaker: () => void;
  onBack: () => void;
  onComplete: (
    nickname: string,
    gender: PlayerGender,
    avatar: AvatarConfig,
    guideId: GuideId
  ) => void;
}

type BuilderStep = 1 | 2 | 3 | 4;

const STEP_LABELS: Array<{ step: BuilderStep; title: string }> = [
  { step: 1, title: 'Identitas' },
  { step: 2, title: 'Custom Avatar' },
  { step: 3, title: 'Pilih Pemandu' },
  { step: 4, title: 'Mulai Misi' },
];

const PREVIEW_EXPRESSIONS: Array<{ id: CharacterExpression; label: string }> = [
  { id: 'happy', label: 'Senang' },
  { id: 'brave', label: 'Berani' },
  { id: 'neutral', label: 'Tenang' },
];

export const AvatarBuilderPage: React.FC<AvatarBuilderPageProps> = ({
  initialNickname = '',
  initialGender,
  initialAvatar,
  initialGuideId,
  audioSettings,
  isMusicPlaying,
  onToggleSpeaker,
  onBack,
  onComplete,
}) => {
  const [step, setStep] = useState<BuilderStep>(1);

  const [nickname, setNickname] = useState<string>(() => {
    if (initialNickname) return initialNickname;
    try {
      return localStorage.getItem(DRAFT_STORAGE_KEYS.nickname) || '';
    } catch {
      return '';
    }
  });

  const [gender, setGender] = useState<PlayerGender | null>(() => {
    if (initialGender) return initialGender;
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEYS.gender);
      if (saved === 'male' || saved === 'female') return saved;
    } catch {
      // fallback
    }
    return null;
  });

  const [avatar, setAvatar] = useState<AvatarConfig>(() => {
    if (initialAvatar) return initialAvatar;
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEYS.avatar);
      if (saved) return JSON.parse(saved) as AvatarConfig;
    } catch {
      // fallback
    }
    return getDefaultAvatarForGender('male');
  });

  const [guideId, setGuideId] = useState<GuideId>(() => {
    if (initialGuideId) return initialGuideId;
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEYS.guideId) as GuideId | null;
      if (saved && GUIDE_CHARACTERS.some((g) => g.id === saved)) return saved;
    } catch {
      // fallback
    }
    return 'kak_abidah';
  });

  const [previewExpr, setPreviewExpr] = useState<CharacterExpression>('happy');
  const [errorMsg, setErrorMsg] = useState('');

  const selectedGuide = getGuideById(guideId);
  const activeGender: PlayerGender = gender ?? 'male';
  const hairOptions = activeGender === 'male' ? MALE_HAIR_STYLES : FEMALE_HAIR_STYLES;
  const accessoryOptions =
    activeGender === 'male' ? MALE_ACCESSORIES : FEMALE_ACCESSORIES;

  // Persist each piece separately in LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEYS.nickname, nickname);
    } catch {
      // ignore
    }
  }, [nickname]);

  useEffect(() => {
    if (!gender) return;
    try {
      localStorage.setItem(DRAFT_STORAGE_KEYS.gender, gender);
    } catch {
      // ignore
    }
  }, [gender]);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEYS.avatar, JSON.stringify(avatar));
    } catch {
      // ignore
    }
  }, [avatar]);

  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_STORAGE_KEYS.guideId, guideId);
    } catch {
      // ignore
    }
  }, [guideId]);

  const handleSelectGender = (chosen: PlayerGender) => {
    playSoundEffect('select');
    setErrorMsg('');
    setGender(chosen);
    // Reset avatar defaults cleanly for the chosen gender when switching
    setAvatar((prev) => {
      if (prev.gender === chosen) return prev;
      return getDefaultAvatarForGender(chosen);
    });
  };

  const handleStep1Next = () => {
    const cleaned = nickname.trim();
    if (!cleaned) {
      playSoundEffect('gentle');
      setErrorMsg('Tuliskan nama panggilanmu dulu ya!');
      return;
    }
    if (cleaned.length > 20) {
      playSoundEffect('gentle');
      setErrorMsg('Gunakan nama panggilan singkat saja (maksimal 20 huruf).');
      return;
    }
    if (!gender) {
      playSoundEffect('gentle');
      setErrorMsg('Pilih dulu karakter Laki-laki atau Perempuan sesuai pilihanmu!');
      return;
    }
    playSoundEffect('click');
    setErrorMsg('');
    setStep(2);
  };

  const handleFinalStart = () => {
    const cleaned = nickname.trim();
    if (!cleaned || !gender) {
      setStep(1);
      return;
    }
    onComplete(
      cleaned,
      gender,
      { ...avatar, gender, isFemale: gender === 'female' },
      guideId
    );
  };

  const visibleHairColors =
    activeGender === 'female'
      ? HAIR_COLORS
      : HAIR_COLORS.filter((c) => !c.label.includes('Jilbab'));

  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              playSoundEffect('click');
              onBack();
            }}
            className="focus-visible:outline-2 focus-visible:outline-[#173D69] rounded-xl"
            aria-label="Kembali ke Beranda"
          >
            <SigapLogo size="sm" />
          </button>
          <div className="flex items-center gap-2">
            <SpeakerButton
              audioSettings={audioSettings}
              isMusicPlaying={isMusicPlaying}
              onToggleSpeaker={onToggleSpeaker}
            />
            <button
              type="button"
              onClick={() => {
                playSoundEffect('click');
                if (step === 1) {
                  onBack();
                } else {
                  setStep((s) => (s - 1) as BuilderStep);
                }
              }}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-[#173D69] inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              {step === 1 ? 'Beranda' : 'Sebelumnya'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Step Indicator */}
        <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {STEP_LABELS.map((item) => {
              const isCurrent = step === item.step;
              const isDone = step > item.step;
              const canJump =
                item.step === 1 ||
                (Boolean(nickname.trim()) && Boolean(gender) && item.step <= step);
              return (
                <button
                  key={item.step}
                  type="button"
                  disabled={!canJump}
                  onClick={() => {
                    if (canJump) {
                      setErrorMsg('');
                      setStep(item.step);
                    }
                  }}
                  className={`min-h-[44px] px-3 py-2 rounded-xl text-left flex items-center gap-2.5 transition-colors ${
                    isCurrent
                      ? 'bg-[#173D69] text-white'
                      : isDone
                      ? 'bg-[#E5F7F3] text-[#173D69]'
                      : 'bg-[#F5F8FC] text-slate-400'
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center shrink-0 tabular-nums ${
                      isCurrent
                        ? 'bg-[#FFD166] text-[#173D69]'
                        : isDone
                        ? 'bg-[#55C6B0] text-[#173D69]'
                        : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {item.step}
                  </span>
                  <span className="text-xs sm:text-sm font-bold truncate">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* LANGKAH 1 – IDENTITAS PEMAIN */}
        {step === 1 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm max-w-2xl mx-auto w-full space-y-6">
            <div>
              <p className="text-xs font-bold text-[#2D9B86] mb-1">
                LANGKAH 1 · IDENTITAS PEMAIN
              </p>
              <h1 className="text-2xl sm:text-3xl font-black text-[#173D69]">
                Siapa Nama Panggilanmu?
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Masukkan nama panggilan dan pilih jenis karakter avatarmu sendiri.
              </p>
            </div>

            <div>
              <label
                htmlFor="nickname-input"
                className="block text-sm font-bold text-[#173D69] mb-2"
              >
                Nama Panggilan
              </label>
              <input
                id="nickname-input"
                type="text"
                maxLength={20}
                value={nickname}
                onChange={(e) => {
                  setNickname(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Masukkan nama panggilanmu..."
                className="w-full min-h-[50px] px-4 rounded-2xl border border-slate-300 bg-white text-[#173D69] font-semibold focus:outline-none focus:ring-2 focus:ring-[#55C6B0] focus:border-[#55C6B0]"
              />
            </div>

            <div>
              <p className="text-sm font-bold text-[#173D69] mb-2">
                Pilih Karakter Avatarmu
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleSelectGender('male')}
                  aria-pressed={gender === 'male'}
                  className={`p-5 rounded-3xl border-2 flex items-center gap-4 text-left transition-all ${
                    gender === 'male'
                      ? 'border-[#173D69] bg-[#E6EEF8] shadow-sm'
                      : 'border-slate-200 bg-white hover:border-[#55C6B0]'
                  }`}
                >
                  <div className="w-20 h-20 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <AvatarSvg
                      avatar={getDefaultAvatarForGender('male')}
                      expression="happy"
                      size={76}
                    />
                  </div>
                  <div>
                    <p className="font-display font-black text-lg text-[#173D69]">
                      Laki-laki
                    </p>
                    <p className="text-xs text-slate-600">
                      Buat avatar anak laki-laki sesuai gayamu
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectGender('female')}
                  aria-pressed={gender === 'female'}
                  className={`p-5 rounded-3xl border-2 flex items-center gap-4 text-left transition-all ${
                    gender === 'female'
                      ? 'border-[#173D69] bg-[#FDE8ED]/60 shadow-sm'
                      : 'border-slate-200 bg-white hover:border-[#55C6B0]'
                  }`}
                >
                  <div className="w-20 h-20 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <AvatarSvg
                      avatar={getDefaultAvatarForGender('female')}
                      expression="happy"
                      size={76}
                    />
                  </div>
                  <div>
                    <p className="font-display font-black text-lg text-[#173D69]">
                      Perempuan
                    </p>
                    <p className="text-xs text-slate-600">
                      Buat avatar anak perempuan (berjilbab / tanpa hijab)
                    </p>
                  </div>
                </button>
              </div>
            </div>

            {errorMsg && (
              <p className="text-xs sm:text-sm font-bold text-[#D9536F] bg-[#FDE8ED] rounded-xl px-4 py-2.5">
                {errorMsg}
              </p>
            )}

            <div className="flex items-start gap-2 text-xs text-slate-600 bg-[#E5F7F3] rounded-xl p-3">
              <ShieldCheck className="w-4 h-4 text-[#2D9B86] shrink-0 mt-0.5" />
              <span>
                Cukup tulis <strong>nama panggilanmu saja</strong>. Jangan menulis nama lengkap, alamat rumah, nomor telepon, atau nama sekolah.
              </span>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={handleStep1Next}
                className="w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-2xl bg-[#FFD166] hover:bg-[#f6c44e] text-[#173D69] font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors"
              >
                Lanjut ke Custom Avatar
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* LANGKAH 2 – CUSTOM AVATAR PEMAIN */}
        {step === 2 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Live Preview */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-4">
              <div className="bg-gradient-to-b from-[#E6EEF8] to-[#F5F8FC] rounded-2xl p-6 flex flex-col items-center">
                <span className="text-xs font-bold text-[#2D9B86] mb-1">
                  Avatar Pemain ({activeGender === 'male' ? 'Laki-laki' : 'Perempuan'})
                </span>
                <div className="w-48 h-48 flex items-center justify-center">
                  <AvatarSvg avatar={avatar} expression={previewExpr} size={184} />
                </div>
                <p className="font-display font-black text-xl text-[#173D69] mt-2">
                  Penjelajah: {nickname.trim()}
                </p>

                <div className="flex items-center gap-1.5 mt-4 bg-white p-1 rounded-xl border border-slate-200">
                  {PREVIEW_EXPRESSIONS.map((exp) => (
                    <button
                      key={exp.id}
                      type="button"
                      onClick={() => {
                        playSoundEffect('select');
                        setPreviewExpr(exp.id);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                        previewExpr === exp.id
                          ? 'bg-[#173D69] text-white'
                          : 'text-slate-600 hover:text-[#173D69]'
                      }`}
                    >
                      {exp.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Customization Controls */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 shadow-sm border border-slate-200 space-y-5">
              <div>
                <p className="text-xs font-bold text-[#2D9B86]">
                  LANGKAH 2 · CUSTOM AVATAR
                </p>
                <h1 className="text-xl sm:text-2xl font-black text-[#173D69] flex items-center gap-2">
                  <Palette className="w-5 h-5 text-[#55C6B0]" />
                  Sesuaikan Penampilan Avatarmu
                </h1>
              </div>

              {/* Skin Tone */}
              <div>
                <p className="text-sm font-bold text-[#173D69] mb-2">Warna Kulit</p>
                <div className="flex flex-wrap gap-2.5">
                  {SKIN_TONES.map((tone) => (
                    <button
                      key={tone.value}
                      type="button"
                      onClick={() => {
                        playSoundEffect('select');
                        setAvatar({ ...avatar, skinTone: tone.value });
                      }}
                      aria-label={tone.label}
                      title={tone.label}
                      className={`w-10 h-10 rounded-full border-2 transition-transform ${
                        avatar.skinTone === tone.value
                          ? 'border-[#173D69] scale-110 ring-2 ring-[#FFD166]'
                          : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: tone.value }}
                    />
                  ))}
                </div>
              </div>

              {/* Hair Style */}
              <div>
                <p className="text-sm font-bold text-[#173D69] mb-2">
                  {activeGender === 'female' ? 'Gaya Rambut / Hijab' : 'Gaya Rambut'}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {hairOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        playSoundEffect('select');
                        setAvatar({ ...avatar, hairStyle: opt.id });
                      }}
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                        avatar.hairStyle === opt.id
                          ? 'bg-[#173D69] text-white border-[#173D69]'
                          : 'bg-[#F5F8FC] text-[#173D69] border-slate-200 hover:border-[#55C6B0]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Hair / Hijab Color */}
              <div>
                <p className="text-sm font-bold text-[#173D69] mb-2">
                  {avatar.hairStyle === 'hijab' ? 'Warna Jilbab' : 'Warna Rambut'}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {visibleHairColors.map((hc) => (
                    <button
                      key={hc.value}
                      type="button"
                      onClick={() => {
                        playSoundEffect('select');
                        setAvatar({ ...avatar, hairColor: hc.value });
                      }}
                      aria-label={hc.label}
                      title={hc.label}
                      className={`w-10 h-10 rounded-full border-2 transition-transform ${
                        avatar.hairColor === hc.value
                          ? 'border-[#173D69] scale-110 ring-2 ring-[#55C6B0]'
                          : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: hc.value }}
                    />
                  ))}
                </div>
              </div>

              {/* Outfit Style */}
              <div>
                <p className="text-sm font-bold text-[#173D69] mb-2">Model Pakaian Sekolah</p>
                <div className="grid grid-cols-3 gap-2">
                  {OUTFIT_STYLES.map((os) => (
                    <button
                      key={os.id}
                      type="button"
                      onClick={() => {
                        playSoundEffect('select');
                        setAvatar({ ...avatar, outfitStyle: os.id });
                      }}
                      className={`min-h-[44px] px-3 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                        (avatar.outfitStyle ?? 'vest') === os.id
                          ? 'bg-[#173D69] text-white border-[#173D69]'
                          : 'bg-[#F5F8FC] text-[#173D69] border-slate-200 hover:border-[#55C6B0]'
                      }`}
                    >
                      {os.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Shirt Color */}
              <div>
                <p className="text-sm font-bold text-[#173D69] mb-2">Warna Pakaian</p>
                <div className="flex flex-wrap gap-2.5">
                  {SHIRT_COLORS.map((sc) => (
                    <button
                      key={sc.value}
                      type="button"
                      onClick={() => {
                        playSoundEffect('select');
                        setAvatar({ ...avatar, shirtColor: sc.value });
                      }}
                      aria-label={sc.label}
                      title={sc.label}
                      className={`w-10 h-10 rounded-xl border-2 transition-transform ${
                        avatar.shirtColor === sc.value
                          ? 'border-[#173D69] scale-110 ring-2 ring-[#FFD166]'
                          : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: sc.value }}
                    />
                  ))}
                </div>
              </div>

              {/* Accessories */}
              <div>
                <p className="text-sm font-bold text-[#173D69] mb-2">Aksesori</p>
                <div className="flex flex-wrap gap-2">
                  {accessoryOptions.map((acc) => (
                    <button
                      key={acc.id}
                      type="button"
                      onClick={() => {
                        playSoundEffect('select');
                        setAvatar({ ...avatar, accessory: acc.id });
                      }}
                      className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                        avatar.accessory === acc.id
                          ? 'bg-[#55C6B0] text-[#173D69] border-[#173D69] font-bold'
                          : 'bg-[#F5F8FC] text-[#173D69] border-slate-200 hover:border-[#55C6B0]'
                      }`}
                    >
                      {acc.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    playSoundEffect('click');
                    setStep(3);
                  }}
                  className="w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-2xl bg-[#FFD166] hover:bg-[#f6c44e] text-[#173D69] font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors"
                >
                  Simpan & Pilih Pemandu
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* LANGKAH 3 – PILIH PENJELAJAH SIGAP (KARAKTER PEMANDU) */}
        {step === 3 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold text-[#2D9B86] mb-1">
                  LANGKAH 3 · KARAKTER PEMANDU (PENDAMPING)
                </p>
                <h1 className="text-2xl sm:text-3xl font-black text-[#173D69]">
                  Pilih Penjelajah SIGAP
                </h1>
                <p className="text-sm text-slate-600 mt-1">
                  Pilih satu kakak pemandu perempuan yang akan menyapa, membimbing, dan menemanimu selama permainan.
                </p>
              </div>

              {/* Player's own avatar reminder */}
              <div className="flex items-center gap-3 bg-[#F5F8FC] px-4 py-2.5 rounded-2xl border border-slate-200 shrink-0">
                <AvatarSvg avatar={avatar} expression="happy" size={44} />
                <div className="text-xs">
                  <p className="font-bold text-slate-500">Avatar Kamu</p>
                  <p className="font-extrabold text-[#173D69]">
                    Penjelajah: {nickname.trim()}
                  </p>
                </div>
              </div>
            </div>

            {/* 4 Fixed Female Mentors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GUIDE_CHARACTERS.map((guide) => {
                const isSelected = guideId === guide.id;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    onClick={() => {
                      playSoundEffect('select');
                      setGuideId(guide.id);
                    }}
                    aria-pressed={isSelected}
                    className={`relative rounded-3xl p-5 border-2 flex flex-col items-center text-center transition-all duration-150 ${
                      isSelected
                        ? 'border-[#173D69] bg-[#E6EEF8] shadow-md scale-[1.02]'
                        : 'border-slate-200 bg-white hover:border-[#55C6B0] hover:bg-[#F5F8FC]'
                    }`}
                  >
                    {isSelected && (
                      <span className="absolute top-3 right-3 text-[#173D69]">
                        <CheckCircle2 className="w-5 h-5 fill-[#55C6B0] text-[#173D69]" />
                      </span>
                    )}
                    <div className="w-32 h-32 flex items-center justify-center my-1">
                      <AvatarSvg avatar={guide.avatar} expression="happy" size={128} />
                    </div>
                    <p className="font-display font-black text-lg text-[#173D69] mt-1">
                      {guide.name}
                    </p>
                    <p className="text-xs text-slate-600 mt-1 leading-snug">
                      {guide.tagline}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  playSoundEffect('success');
                  setStep(4);
                  speakIndonesian(
                    `Hallo ${nickname.trim()}! Aku ${selectedGuide.name}, siap menemanimu bertualang di SIGAP!`,
                    audioSettings.masterEnabled,
                    guideId
                  );
                }}
                className="w-full sm:w-auto min-h-[50px] px-7 py-3 rounded-2xl bg-[#173D69] hover:bg-[#1f4d82] text-white font-extrabold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors"
              >
                Lihat Tim Petualangan
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* LANGKAH 4 – MULAI PETUALANGAN (DUAL CHARACTER PREVIEW) */}
        {step === 4 && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#55C6B0] shadow-sm max-w-3xl mx-auto w-full space-y-6 text-center">
            <div>
              <p className="text-xs font-bold text-[#2D9B86] mb-1">
                LANGKAH 4 · SIAP BERPETUALANG
              </p>
              <h1 className="text-2xl sm:text-3xl font-black text-[#173D69]">
                Tim Petualanganmu Sudah Siap!
              </h1>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Player Custom Avatar Card */}
              <div className="rounded-3xl bg-[#F5F8FC] border border-slate-200 p-5 flex flex-col items-center">
                <span className="text-xs font-bold text-[#173D69] inline-flex items-center gap-1 mb-2">
                  <User className="w-3.5 h-3.5" />
                  Avatar Pemain ({activeGender === 'male' ? 'Laki-laki' : 'Perempuan'})
                </span>
                <AvatarSvg avatar={avatar} expression="brave" size={144} />
                <p className="font-display font-black text-xl text-[#173D69] mt-2">
                  Penjelajah: {nickname.trim()}
                </p>
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="mt-2 text-xs font-bold text-[#2D9B86] hover:underline"
                >
                  Ubah Custom Avatar
                </button>
              </div>

              {/* Female Mentor Card */}
              <div className="rounded-3xl bg-[#FFFDF5] border border-[#FFD166] p-5 flex flex-col items-center">
                <span className="text-xs font-bold text-[#C99018] inline-flex items-center gap-1 mb-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  Karakter Pemandu
                </span>
                <AvatarSvg avatar={selectedGuide.avatar} expression="happy" size={144} />
                <p className="font-display font-black text-xl text-[#173D69] mt-2">
                  Pendamping: {selectedGuide.name}
                </p>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="mt-2 text-xs font-bold text-[#173D69] hover:underline"
                >
                  Ganti Pemandu
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#E6EEF8] p-4 text-left border border-slate-200">
              <p className="text-xs font-bold text-[#173D69] mb-1">
                {selectedGuide.name} · Pemandu untuk {nickname.trim()}
              </p>
              <p className="text-sm sm:text-base text-[#173D69] font-medium">
                “Hallo, {nickname.trim()}! Selamat datang di petualangan SIGAP. Sebelum menjelajahi sekolah, yuk jawab dulu pertanyaan awal dengan jujur ya!”
              </p>
            </div>

            <button
              type="button"
              onClick={handleFinalStart}
              className="w-full sm:w-auto min-h-[54px] px-8 py-3.5 rounded-2xl bg-[#FFD166] hover:bg-[#f6c44e] text-[#173D69] font-black text-base shadow-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              MULAI PETUALANGAN
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 px-4 py-5 mt-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm font-bold text-[#173D69]">PKM-RSH UNISA @2026</p>
        </div>
      </footer>
    </div>
  );
};
