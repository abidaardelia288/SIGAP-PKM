import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Volume2 } from 'lucide-react';
import {
  ASSESSMENT_ITEMS,
  LIKERT_EXPRESSION_SCALE,
  calculateTotalScore,
} from '../data/assessmentItems';
import { getGuideById } from '../data/scenarios';
import { AssessmentResponse, SessionRecord } from '../types/game';
import { playSoundEffect, speakIndonesian, stopSpeaking } from '../utils/audio';
import { AudioSettings } from '../utils/storage';
import { SpeakerButton } from './AudioControls';
import { AvatarSvg } from './AvatarSvg';
import { SigapLogo } from './SigapLogo';

interface AssessmentPageProps {
  mode: 'pretest' | 'posttest';
  session: SessionRecord;
  audioSettings: AudioSettings;
  isMusicPlaying: boolean;
  onToggleSpeaker: () => void;
  onBackToStart?: () => void;
  onSubmit: (responses: AssessmentResponse[], totalScore: number) => void;
}

const ExpressionFaceSvg: React.FC<{ level: number; selected: boolean }> = ({
  level,
  selected,
}) => {
  const faceFill =
    level === 1
      ? '#FDE8ED'
      : level === 2
      ? '#FDEEE9'
      : level === 3
      ? '#FFF6DB'
      : level === 4
      ? '#E5F7F3'
      : '#E6EEF8';

  const strokeColor = selected ? '#173D69' : '#475569';

  return (
    <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        r="20"
        fill={faceFill}
        stroke={strokeColor}
        strokeWidth={selected ? '3' : '2'}
      />
      {/* Eyes */}
      {level === 5 ? (
        <>
          <path d="M14 20C15.5 17 18.5 17 20 20" stroke={strokeColor} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M28 20C29.5 17 32.5 17 34 20" stroke={strokeColor} strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="17" cy="20" r="2.3" fill={strokeColor} />
          <circle cx="31" cy="20" r="2.3" fill={strokeColor} />
        </>
      )}

      {/* Mouth per level */}
      {level === 1 && (
        <path
          d="M16 33C19 28 29 28 32 33"
          stroke="#D9536F"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
      {level === 2 && (
        <path
          d="M17 31C20 29 28 29 31 31"
          stroke="#E07A5F"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      )}
      {level === 3 && (
        <path d="M17 30H31" stroke="#C99018" strokeWidth="2.5" strokeLinecap="round" />
      )}
      {level === 4 && (
        <path
          d="M17 28C20 33 28 33 31 28"
          stroke="#2D9B86"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      )}
      {level === 5 && (
        <path
          d="M15 27C18 35 30 35 33 27"
          stroke="#173D69"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};

export const AssessmentPage: React.FC<AssessmentPageProps> = ({
  mode,
  session,
  audioSettings,
  isMusicPlaying,
  onToggleSpeaker,
  onBackToStart,
  onSubmit,
}) => {
  const existing =
    mode === 'pretest' ? session.preTestResponses : session.postTestResponses;

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>(() => {
    const map: Record<string, number> = {};
    existing.forEach((r) => {
      map[r.itemId] = r.score;
    });
    return map;
  });
  const [validationError, setValidationError] = useState('');

  const currentItem = ASSESSMENT_ITEMS[currentIdx];
  const selectedScore = answers[currentItem.id];
  const answeredCount = Object.keys(answers).length;
  const progressPct = Math.round(((currentIdx + 1) / ASSESSMENT_ITEMS.length) * 100);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleSelectScore = (score: number) => {
    playSoundEffect('select');
    setAnswers((prev) => ({ ...prev, [currentItem.id]: score }));
    setValidationError('');
  };

  const handleNext = () => {
    if (!selectedScore) {
      playSoundEffect('gentle');
      setValidationError('Pilih salah satu ekspresi wajah yang paling sesuai dengan perasaanmu ya!');
      return;
    }

    if (currentIdx < ASSESSMENT_ITEMS.length - 1) {
      playSoundEffect('click');
      stopSpeaking();
      setCurrentIdx((idx) => idx + 1);
      setValidationError('');
    } else {
      // Check all items answered
      const missingIndex = ASSESSMENT_ITEMS.findIndex((item) => !answers[item.id]);
      if (missingIndex >= 0) {
        setCurrentIdx(missingIndex);
        setValidationError('Yuk lengkapi pertanyaan ini dulu sebelum lanjut.');
        return;
      }

      const finalResponses: AssessmentResponse[] = ASSESSMENT_ITEMS.map((item) => ({
        itemId: item.id,
        score: answers[item.id],
      }));
      const total = calculateTotalScore(finalResponses);
      playSoundEffect('success');
      stopSpeaking();
      onSubmit(finalResponses, total);
    }
  };

  const handlePrev = () => {
    playSoundEffect('click');
    stopSpeaking();
    setValidationError('');
    if (currentIdx > 0) {
      setCurrentIdx((idx) => idx - 1);
    } else if (onBackToStart) {
      onBackToStart();
    }
  };

  const handleSpeakItem = () => {
    speakIndonesian(currentItem.text, audioSettings.masterEnabled, session.guideId);
  };

  const guide = getGuideById(session.guideId);

  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col">
      <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <SigapLogo size="sm" />
          <div className="flex items-center gap-3">
            <SpeakerButton
              audioSettings={audioSettings}
              isMusicPlaying={isMusicPlaying}
              onToggleSpeaker={onToggleSpeaker}
            />
            <div className="flex items-center -space-x-2 shrink-0">
              <div className="w-9 h-9 rounded-full bg-[#E6EEF8] border-2 border-[#55C6B0] overflow-hidden flex items-center justify-center z-10">
                <AvatarSvg avatar={session.avatar} expression="neutral" size={38} />
              </div>
              <div className="w-8 h-8 rounded-full bg-[#FFF6DB] border-2 border-[#FFD166] overflow-hidden flex items-center justify-center">
                <AvatarSvg avatar={guide.avatar} expression="happy" size={34} />
              </div>
            </div>
            <div className="hidden sm:block leading-tight">
              <p className="text-xs sm:text-sm font-bold text-[#173D69]">
                Penjelajah: {session.nickname}
              </p>
              <p className="text-[11px] font-semibold text-[#2D9B86]">
                Pendamping: {guide.name}
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col justify-center">
        {/* Title & Instruction */}
        <div className="text-center mb-6">
          <p className="text-sm font-bold text-[#2D9B86] mb-1">
            {mode === 'pretest' ? 'Level 0 · Pertanyaan Awal' : 'Pertanyaan Akhir'}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#173D69]">
            Seberapa Berani Kamu Membantu Teman?
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl mx-auto">
            Jawablah pertanyaan berikut sesuai dengan apa yang kamu rasakan. Tidak ada jawaban yang membuatmu menjadi anak baik atau buruk.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-5">
          <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-[#173D69] mb-1.5 tabular-nums">
            <span>
              Pertanyaan {currentIdx + 1} dari {ASSESSMENT_ITEMS.length}
            </span>
            <span>{answeredCount}/{ASSESSMENT_ITEMS.length} terjawab · {progressPct}%</span>
          </div>
          <div className="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#55C6B0] to-[#173D69] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-slate-200">
          <div className="flex items-start justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold text-[#2D9B86] mb-1">
                Pertanyaan {currentIdx + 1} · {currentItem.aspect}
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#173D69] leading-snug">
                “{currentItem.text}”
              </h2>
            </div>

            <button
              type="button"
              onClick={handleSpeakItem}
              title="Dengarkan pernyataan"
              aria-label="Dengarkan pernyataan"
              className={`min-h-[44px] min-w-[44px] px-3 rounded-2xl border inline-flex items-center gap-1.5 text-xs font-bold shrink-0 transition-colors ${
                audioSettings.masterEnabled
                  ? 'bg-[#FFF6DB] border-[#FFD166] text-[#173D69] hover:bg-[#fdeca9]'
                  : 'bg-slate-100 border-slate-200 text-slate-500'
              }`}
            >
              <Volume2 className="w-4 h-4" />
              <span className="hidden sm:inline">Bacakan</span>
            </button>
          </div>

          {/* 5 Facial Expression Scale */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-5">
            {LIKERT_EXPRESSION_SCALE.map((option) => {
              const isSelected = selectedScore === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => handleSelectScore(option.value)}
                  className={`min-h-[112px] p-3 rounded-2xl border-2 flex flex-col items-center justify-center text-center gap-2 transition-all ${
                    isSelected
                      ? 'border-[#173D69] bg-[#E6EEF8] scale-[1.02] shadow-sm'
                      : 'border-slate-200 bg-white hover:border-[#55C6B0] hover:bg-[#F5F8FC]'
                  }`}
                >
                  <ExpressionFaceSvg level={option.value} selected={isSelected} />
                  <span className="text-xs font-bold text-[#173D69] leading-tight">
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>

          {validationError && (
            <div className="mb-4 rounded-2xl bg-[#FDE8ED] border border-[#F3A6B8] px-4 py-3 text-xs sm:text-sm font-semibold text-[#173D69]">
              {validationError}
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIdx === 0 && !onBackToStart}
              className="min-h-[46px] px-5 py-2.5 rounded-2xl border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-sm font-bold text-[#173D69] inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Sebelumnya
            </button>

            <button
              type="button"
              onClick={handleNext}
              className="min-h-[48px] px-6 py-2.5 rounded-2xl bg-[#FFD166] hover:bg-[#f6c44e] text-[#173D69] font-extrabold text-sm sm:text-base inline-flex items-center gap-2 shadow-sm transition-colors"
            >
              {currentIdx === ASSESSMENT_ITEMS.length - 1 ? (
                <>
                  {mode === 'pretest' ? 'Selesai & Masuk Sekolah' : 'Simpan & Lihat Hasil'}
                  <CheckCircle2 className="w-5 h-5" />
                </>
              ) : (
                <>
                  Selanjutnya
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>

        {/* Question Quick Dots */}
        <div className="flex items-center justify-center gap-2 mt-5">
          {ASSESSMENT_ITEMS.map((item, idx) => {
            const answered = Boolean(answers[item.id]);
            const isCurrent = idx === currentIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setCurrentIdx(idx);
                  setValidationError('');
                }}
                aria-label={`Pernyataan ${idx + 1}`}
                className={`h-3 rounded-full transition-all ${
                  isCurrent
                    ? 'w-8 bg-[#173D69]'
                    : answered
                    ? 'w-3 bg-[#55C6B0]'
                    : 'w-3 bg-slate-300'
                }`}
              />
            );
          })}
        </div>
      </main>
    </div>
  );
};
