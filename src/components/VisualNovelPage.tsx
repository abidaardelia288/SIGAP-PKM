import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  HeartHandshake,
  MessageSquare,
  RotateCcw,
  ShieldAlert,
  Volume2,
} from 'lucide-react';
import { GAME_ASSETS } from '../data/assets';
import { STORY_LEVELS, getGuideById } from '../data/scenarios';
import {
  CharacterExpression,
  SessionRecord,
  StrategyChoice,
} from '../types/game';
import { playSoundEffect, speakIndonesian, stopSpeaking } from '../utils/audio';
import { AudioSettings } from '../utils/storage';
import { AvatarSvg } from './AvatarSvg';
import { GameHud } from './GameHud';

interface VisualNovelPageProps {
  levelId: number;
  session: SessionRecord;
  audioSettings: AudioSettings;
  isMusicPlaying: boolean;
  onToggleSpeaker: () => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
  onRecordChoice: (
    levelId: number,
    beatId: string,
    choice: StrategyChoice
  ) => void;
  onCompleteLevel: (levelId: number, reflectionAnswerId: string) => void;
  onBackToMap: () => void;
  onGoHome: () => void;
  onResetSession: () => void;
}

type StagePhase = 'dialogue' | 'decision' | 'feedback' | 'reflection';

export const VisualNovelPage: React.FC<VisualNovelPageProps> = ({
  levelId,
  session,
  audioSettings,
  isMusicPlaying,
  onToggleSpeaker,
  onToggleMusic,
  onToggleSfx,
  onRecordChoice,
  onCompleteLevel,
  onBackToMap,
  onGoHome,
  onResetSession,
}) => {
  const level = STORY_LEVELS.find((l) => l.id === levelId) ?? STORY_LEVELS[0];
  const guide = getGuideById(session.guideId);

  const [beatIndex, setBeatIndex] = useState(0);
  const [dialogueIndex, setDialogueIndex] = useState(0);
  const [phase, setPhase] = useState<StagePhase>('dialogue');
  const [selectedChoice, setSelectedChoice] = useState<StrategyChoice | null>(null);
  const [selectedReflection, setSelectedReflection] = useState<string>('');
  const [couragePulse, setCouragePulse] = useState(false);
  const [bgError, setBgError] = useState(false);

  const currentBeat = level.beats[beatIndex];
  const currentDialogue = currentBeat.introDialogues[dialogueIndex];
  const resolvedSpeakerName = currentDialogue
    ? currentDialogue.speaker === 'pemandu'
      ? guide.name
      : currentDialogue.speakerName
    : '';

  // Reset stage when levelId changes
  useEffect(() => {
    setBeatIndex(0);
    setDialogueIndex(0);
    setPhase('dialogue');
    setSelectedChoice(null);
    setSelectedReflection('');
  }, [levelId]);

  // Auto voice-over when dialogue or feedback changes (respects global Speaker ON/OFF)
  useEffect(() => {
    if (!audioSettings.masterEnabled) return;
    if (phase === 'dialogue' && currentDialogue) {
      speakIndonesian(
        `${resolvedSpeakerName} berkata: ${currentDialogue.text}`,
        audioSettings.masterEnabled,
        session.guideId
      );
    } else if (phase === 'decision') {
      speakIndonesian(
        currentBeat.decisionPrompt,
        audioSettings.masterEnabled,
        session.guideId
      );
    } else if (phase === 'feedback' && selectedChoice) {
      speakIndonesian(
        `${selectedChoice.feedbackTitle}. ${selectedChoice.outcomeNarrative} ${selectedChoice.guideMessage}`,
        audioSettings.masterEnabled,
        session.guideId
      );
    } else if (phase === 'reflection') {
      speakIndonesian(
        level.reflection.question,
        audioSettings.masterEnabled,
        session.guideId
      );
    }
    return () => stopSpeaking();
  }, [phase, beatIndex, dialogueIndex, selectedChoice, audioSettings.masterEnabled]);

  const bgImage =
    currentBeat.backgroundKey === 'canteen'
      ? GAME_ASSETS.canteenBg
      : currentBeat.backgroundKey === 'classroom'
      ? GAME_ASSETS.classroomBg
      : GAME_ASSETS.hallwayBg;

  // Compute current expressions on stage
  let victimExpr: CharacterExpression = level.victim.expression;
  let bullyExpr: CharacterExpression = level.bully.expression;
  let allyExpr: CharacterExpression = level.ally.expression;
  let playerExpr: CharacterExpression = 'neutral';

  if (phase === 'dialogue' && currentDialogue) {
    victimExpr = currentDialogue.victimExpr ?? victimExpr;
    bullyExpr = currentDialogue.bullyExpr ?? bullyExpr;
    allyExpr = currentDialogue.allyExpr ?? allyExpr;
    playerExpr = currentDialogue.playerExpr ?? playerExpr;
  } else if (phase === 'feedback' && selectedChoice) {
    victimExpr = selectedChoice.victimExpressionAfter;
    bullyExpr = selectedChoice.npcExpressionAfter;
    playerExpr = selectedChoice.playerExpressionAfter;
    allyExpr = selectedChoice.isSafeDefender ? 'happy' : 'worried';
  }

  const handleNextDialogue = () => {
    playSoundEffect('click');
    if (dialogueIndex < currentBeat.introDialogues.length - 1) {
      setDialogueIndex((d) => d + 1);
    } else {
      setPhase('decision');
    }
  };

  const handleChooseStrategy = (choice: StrategyChoice) => {
    setSelectedChoice(choice);
    onRecordChoice(level.id, currentBeat.id, choice);

    if (choice.isSafeDefender) {
      playSoundEffect('success');
      setCouragePulse(true);
      setTimeout(() => setCouragePulse(false), 700);
    } else {
      playSoundEffect('gentle');
    }
    setPhase('feedback');
  };

  const handleContinueAfterFeedback = () => {
    if (!selectedChoice) return;
    if (!selectedChoice.isSafeDefender) {
      // Safe Trial-and-Error: return to decision cards with zero penalty
      playSoundEffect('click');
      setSelectedChoice(null);
      setPhase('decision');
      return;
    }

    if (beatIndex < level.beats.length - 1) {
      playSoundEffect('click');
      setBeatIndex((b) => b + 1);
      setDialogueIndex(0);
      setSelectedChoice(null);
      setPhase('dialogue');
    } else {
      playSoundEffect('levelUp');
      setPhase('reflection');
    }
  };

  const handleFinishReflection = () => {
    if (!selectedReflection) return;
    playSoundEffect('levelUp');
    stopSpeaking();
    onCompleteLevel(level.id, selectedReflection);
  };

  const handleReplayNarration = () => {
    if (phase === 'dialogue' && currentDialogue) {
      speakIndonesian(
        `${resolvedSpeakerName} berkata: ${currentDialogue.text}`,
        audioSettings.masterEnabled,
        session.guideId
      );
    } else if (phase === 'decision') {
      speakIndonesian(
        currentBeat.decisionPrompt,
        audioSettings.masterEnabled,
        session.guideId
      );
    } else if (phase === 'feedback' && selectedChoice) {
      speakIndonesian(
        `${selectedChoice.feedbackTitle}. ${selectedChoice.outcomeNarrative} ${selectedChoice.guideMessage}`,
        audioSettings.masterEnabled,
        session.guideId
      );
    } else if (phase === 'reflection') {
      speakIndonesian(
        level.reflection.question,
        audioSettings.masterEnabled,
        session.guideId
      );
    }
  };

  const chosenReflectionObj = level.reflection.options.find(
    (o) => o.id === selectedReflection
  );

  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col">
      <GameHud
        session={session}
        audioSettings={audioSettings}
        isMusicPlaying={isMusicPlaying}
        onToggleSpeaker={onToggleSpeaker}
        onToggleMusic={onToggleMusic}
        onToggleSfx={onToggleSfx}
        onGoToMap={onBackToMap}
        onGoHome={onGoHome}
        onResetSession={onResetSession}
        couragePulse={couragePulse}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-6 flex flex-col gap-4">
        {/* Scene Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs sm:text-sm font-bold text-[#2D9B86]">
              Level {level.id} · {level.locationName} · {level.bullyingType}
            </p>
            <h1 className="text-lg sm:text-2xl font-black text-[#173D69]">
              {currentBeat.subLabel || level.title}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 bg-white border border-slate-200 rounded-xl px-3 py-1.5">
              <div className="w-6 h-6 rounded-full bg-[#FFF6DB] border border-[#FFD166] overflow-hidden flex items-center justify-center shrink-0">
                <AvatarSvg avatar={guide.avatar} expression="happy" size={26} />
              </div>
              <span className="text-xs font-bold text-[#173D69]">
                Pendamping: {guide.name}
              </span>
            </div>
            <button
              type="button"
              onClick={handleReplayNarration}
              className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 hover:bg-[#FFF6DB] text-[#173D69] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <Volume2 className="w-4 h-4" />
              Ulangi Narasi
            </button>
          </div>
        </div>

        {/* Visual Novel Stage */}
        {phase !== 'reflection' && (
          <div className="relative rounded-3xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            {/* Background & Character Cast */}
            <div className="relative min-h-[300px] sm:min-h-[370px] flex flex-col justify-end">
              {!bgError ? (
                <img
                  src={bgImage}
                  alt={level.locationName}
                  referrerPolicy="no-referrer"
                  onError={() => setBgError(true)}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-b from-[#E6EEF8] to-[#E5F7F3]" />
              )}

              {/* Subtle scrim for readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#173D69]/80 via-[#173D69]/20 to-transparent" />

              {/* Group Chat Simulator Overlay for Level 3B */}
              {currentBeat.isGroupChatMode && currentBeat.chatMessages && (
                <div className="relative z-10 mx-auto my-4 w-[94%] max-w-md bg-white rounded-2xl shadow-lg border-2 border-[#173D69] overflow-hidden">
                  <div className="bg-[#173D69] text-white px-4 py-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-4 h-4 text-[#FFD166]" />
                      <span className="text-xs sm:text-sm font-bold">
                        {currentBeat.chatGroupName}
                      </span>
                    </div>
                    <span className="text-[11px] text-[#55C6B0] font-semibold">
                      Simulasi Aman
                    </span>
                  </div>
                  <div className="p-3 space-y-2.5 bg-[#F5F8FC] max-h-[215px] overflow-y-auto">
                    {currentBeat.chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`rounded-xl p-2.5 text-xs sm:text-sm border ${
                          msg.isBullying
                            ? 'bg-[#FDE8ED] border-[#F3A6B8]'
                            : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <span
                            className="font-bold text-xs"
                            style={{ color: msg.avatarColor }}
                          >
                            {msg.sender}
                          </span>
                          <span className="text-[10px] text-slate-400 tabular-nums">
                            {msg.time}
                          </span>
                        </div>
                        <p className="text-[#173D69] leading-snug">{msg.text}</p>
                      </div>
                    ))}
                    {phase === 'feedback' && selectedChoice?.isSafeDefender && (
                      <div className="rounded-xl p-2.5 text-xs sm:text-sm bg-[#E5F7F3] border border-[#55C6B0]">
                        <p className="font-bold text-xs text-[#2D9B86] mb-0.5">
                          {session.nickname} (Kamu)
                        </p>
                        <p className="text-[#173D69] font-medium">
                          {selectedChoice.quote}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Character Sprites Row (hidden/minimized in GroupChat mode to avoid overlap, shown cleanly otherwise) */}
              {!currentBeat.isGroupChatMode && (
                <div className="relative z-10 px-4 sm:px-10 pt-8 pb-2 grid grid-cols-3 items-end gap-2 max-w-4xl w-full mx-auto">
                  {/* Left: Player Customized Avatar */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-center"
                  >
                    <div className="drop-shadow-md">
                      <AvatarSvg
                        avatar={session.avatar}
                        expression={playerExpr}
                        size={140}
                        className="w-24 h-24 sm:w-36 sm:h-36"
                      />
                    </div>
                    <span className="mt-1 px-2.5 py-0.5 rounded-lg bg-[#FFD166] text-[#173D69] text-xs font-extrabold shadow-sm">
                      Penjelajah: {session.nickname}
                    </span>
                  </motion.div>

                  {/* Center: Victim */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.05 }}
                    className="flex flex-col items-center"
                  >
                    <div className="drop-shadow-md">
                      <AvatarSvg
                        avatar={level.victim.avatar}
                        expression={victimExpr}
                        size={140}
                        className="w-24 h-24 sm:w-36 sm:h-36"
                      />
                    </div>
                    <span className="mt-1 px-2.5 py-0.5 rounded-lg bg-white text-[#173D69] text-xs font-extrabold shadow-sm">
                      {level.victim.name}
                    </span>
                  </motion.div>

                  {/* Right: Bully or Ally */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.1 }}
                    className="flex flex-col items-center"
                  >
                    <div className="drop-shadow-md">
                      <AvatarSvg
                        avatar={
                          phase === 'feedback' && selectedChoice?.isSafeDefender
                            ? level.ally.avatar
                            : level.bully.avatar
                        }
                        expression={
                          phase === 'feedback' && selectedChoice?.isSafeDefender
                            ? allyExpr
                            : bullyExpr
                        }
                        size={140}
                        flipHorizontal
                        className="w-24 h-24 sm:w-36 sm:h-36"
                      />
                    </div>
                    <span className="mt-1 px-2.5 py-0.5 rounded-lg bg-white/95 text-[#173D69] text-xs font-extrabold shadow-sm">
                      {phase === 'feedback' && selectedChoice?.isSafeDefender
                        ? level.ally.name
                        : level.bully.name}
                    </span>
                  </motion.div>
                </div>
              )}
            </div>

            {/* Bottom Dialogue / Interaction Area */}
            <div className="p-5 sm:p-6 bg-white border-t border-slate-200">
              {/* Phase 1: Dialogue */}
              {phase === 'dialogue' && currentDialogue && (
                <motion.div
                  key={`${beatIndex}_${dialogueIndex}`}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      {currentDialogue.speaker === 'pemandu' && (
                        <div className="w-8 h-8 rounded-full bg-[#FFF6DB] border border-[#FFD166] overflow-hidden flex items-center justify-center shrink-0">
                          <AvatarSvg avatar={guide.avatar} expression="happy" size={34} />
                        </div>
                      )}
                      <span className="text-sm font-extrabold text-[#173D69]">
                        {resolvedSpeakerName}
                      </span>
                    </div>
                    <span className="text-xs text-slate-400 tabular-nums">
                      Dialog {dialogueIndex + 1}/{currentBeat.introDialogues.length}
                    </span>
                  </div>
                  <p className="text-base sm:text-lg text-[#173D69] font-medium leading-relaxed mb-5 min-h-[54px]">
                    {currentDialogue.text}
                  </p>
                  <div className="flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={handleNextDialogue}
                      className="min-h-[46px] px-6 py-2.5 rounded-2xl bg-[#173D69] hover:bg-[#1f4d82] text-white font-extrabold text-sm inline-flex items-center gap-2 transition-colors"
                    >
                      {dialogueIndex < currentBeat.introDialogues.length - 1
                        ? 'Lanjut Cerita'
                        : 'Pilih Tindakanmu'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Phase 2: Decision Strategy Cards */}
              {phase === 'decision' && (
                <div>
                  <div className="mb-4">
                    <p className="text-xs font-bold text-[#2D9B86] mb-1">
                      Giliranmu Memilih Strategi
                    </p>
                    <h2 className="text-lg sm:text-xl font-extrabold text-[#173D69]">
                      {currentBeat.decisionPrompt}
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {currentBeat.choices.map((choice) => (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() => handleChooseStrategy(choice)}
                        className="text-left p-4 rounded-2xl border-2 border-slate-200 hover:border-[#173D69] hover:bg-[#F5F8FC] bg-white transition-all flex flex-col justify-between gap-2 min-h-[92px] group"
                      >
                        <div>
                          <p className="font-display font-extrabold text-sm sm:text-base text-[#173D69] group-hover:text-[#173D69]">
                            {choice.title}
                          </p>
                          <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-snug">
                            {choice.quote}
                          </p>
                        </div>
                        <span className="text-[11px] font-bold text-[#2D9B86] inline-flex items-center gap-1 mt-1">
                          Pilih tindakan ini
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Phase 3: Branching Consequence & Feedback */}
              {phase === 'feedback' && selectedChoice && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <div
                    className={`rounded-2xl p-4 sm:p-5 border-2 ${
                      selectedChoice.isSafeDefender
                        ? 'bg-[#E5F7F3] border-[#55C6B0]'
                        : 'bg-[#FFF6DB] border-[#FFD166]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
                        {selectedChoice.isSafeDefender ? (
                          <CheckCircle2 className="w-6 h-6 text-[#2D9B86]" />
                        ) : (
                          <ShieldAlert className="w-6 h-6 text-[#C99018]" />
                        )}
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-bold text-[#173D69]">
                          Peran yang Ditunjukkan: {selectedChoice.roleIllustrated}
                          {selectedChoice.isSafeDefender && ` · +${selectedChoice.courageGain}% Meteran Keberanian`}
                        </p>
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#173D69]">
                          {selectedChoice.feedbackTitle}
                        </h3>
                        <p className="text-sm sm:text-base text-[#173D69] leading-relaxed">
                          {selectedChoice.outcomeNarrative}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Vicarious Experience (peer/teacher support) */}
                  {selectedChoice.vicariousLine && (
                    <div className="rounded-2xl bg-[#E6EEF8] p-4 border border-slate-200">
                      <p className="text-xs font-bold text-[#173D69] mb-1">
                        Dukungan dari {selectedChoice.vicariousCharacterName}:
                      </p>
                      <p className="text-sm text-[#173D69] font-medium">
                        {selectedChoice.vicariousLine}
                      </p>
                    </div>
                  )}

                  {/* Psychological Explanation + Guide Verbal Persuasion */}
                  <div className="rounded-2xl bg-[#F5F8FC] p-4 border border-slate-200 space-y-2.5">
                    <p className="text-xs font-bold text-[#2D9B86]">
                      Mengapa Ini Penting?
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {selectedChoice.psychologicalWhy}
                    </p>
                    <div className="flex items-center gap-3 pt-2 border-t border-slate-200/80">
                      <div className="w-11 h-11 rounded-full bg-[#FFF6DB] border-2 border-[#FFD166] overflow-hidden flex items-center justify-center shrink-0">
                        <AvatarSvg avatar={guide.avatar} expression="happy" size={44} />
                      </div>
                      <p className="text-sm font-bold text-[#173D69] leading-snug">
                        {guide.name}: “{selectedChoice.guideMessage}”
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    {!selectedChoice.isSafeDefender ? (
                      <button
                        type="button"
                        onClick={handleContinueAfterFeedback}
                        className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#FFD166] hover:bg-[#f6c44e] text-[#173D69] font-extrabold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Coba Cara Lain yang Lebih Aman
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedChoice(null);
                            setPhase('decision');
                          }}
                          className="min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-[#173D69] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
                        >
                          <RotateCcw className="w-4 h-4" />
                          Coba Strategi Lain
                        </button>
                        <button
                          type="button"
                          onClick={handleContinueAfterFeedback}
                          className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#173D69] hover:bg-[#1f4d82] text-white font-extrabold text-sm inline-flex items-center gap-2 transition-colors"
                        >
                          {beatIndex < level.beats.length - 1
                            ? 'Lanjut ke Bagian Berikutnya'
                            : 'Buka Kartu Refleksi'}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        )}

        {/* Phase 4: Kartu Refleksi */}
        {phase === 'reflection' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.22 }}
            className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#55C6B0] shadow-sm max-w-3xl mx-auto w-full space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#FFD166] text-[#173D69] flex items-center justify-center shrink-0">
                  <Award className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#2D9B86]">
                    Kartu Refleksi · Level {level.id} Selesai!
                  </p>
                  <h2 className="text-2xl font-black text-[#173D69]">
                    Lencana “{level.badgeName}”
                  </h2>
                </div>
              </div>
              <div className="flex items-center gap-2 bg-[#F5F8FC] px-3 py-1.5 rounded-2xl border border-slate-200">
                <AvatarSvg avatar={session.avatar} expression="happy" size={34} />
                <span className="text-xs font-bold text-[#173D69]">
                  Penjelajah: {session.nickname}
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F5F8FC] p-5 border border-slate-200">
              <p className="text-sm font-bold text-[#2D9B86] mb-1">
                Pertanyaan Refleksi Singkat
              </p>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#173D69] mb-4">
                {level.reflection.question}
              </h3>

              <div className="space-y-3">
                {level.reflection.options.map((opt) => {
                  const chosen = selectedReflection === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        playSoundEffect('select');
                        setSelectedReflection(opt.id);
                      }}
                      className={`w-full text-left p-4 rounded-2xl border-2 text-sm sm:text-base font-semibold transition-all ${
                        chosen
                          ? 'bg-[#E5F7F3] border-[#173D69] text-[#173D69]'
                          : 'bg-white border-slate-200 hover:border-[#55C6B0] text-slate-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {chosenReflectionObj && (
              <div className="rounded-2xl bg-[#FFF6DB] p-4 border border-[#FFD166] flex items-start gap-3">
                <div className="w-12 h-12 rounded-full bg-white border-2 border-[#FFD166] overflow-hidden flex items-center justify-center shrink-0">
                  <AvatarSvg avatar={guide.avatar} expression="happy" size={48} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#173D69] mb-0.5 inline-flex items-center gap-1">
                    <HeartHandshake className="w-4 h-4 text-[#2D9B86]" />
                    Pesan {guide.name}:
                  </p>
                  <p className="text-sm font-semibold text-[#173D69]">
                    {chosenReflectionObj.affirmation}
                  </p>
                </div>
              </div>
            )}

            <div className="flex justify-end">
              <button
                type="button"
                disabled={!selectedReflection}
                onClick={handleFinishReflection}
                className="min-h-[48px] px-7 py-3 rounded-2xl bg-[#55C6B0] hover:bg-[#46b39d] disabled:bg-slate-200 disabled:text-slate-400 text-[#173D69] font-extrabold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
              >
                Simpan Lencana & Kembali ke Peta
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};
