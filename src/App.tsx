/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AboutAndHelpPages } from './components/AboutAndHelpPages';
import { AppreciationPage } from './components/AppreciationPage';
import { AssessmentPage } from './components/AssessmentPage';
import { AvatarBuilderPage } from './components/AvatarBuilderPage';
import { LandingPage } from './components/LandingPage';
import { ResultsPage } from './components/ResultsPage';
import { TutorialAndMapPage } from './components/TutorialAndMapPage';
import { VisualNovelPage } from './components/VisualNovelPage';
import {
  AssessmentResponse,
  AvatarConfig,
  GuideId,
  PageRoute,
  PlayerGender,
  SessionRecord,
  StrategyChoice,
} from './types/game';
import { audioManager, playSoundEffect, stopSpeaking } from './utils/audio';
import {
  AudioSettings,
  clearCurrentSession,
  createNewSession,
  loadAudioSettings,
  loadCurrentSession,
  saveAudioSettings,
  saveCurrentSession,
} from './utils/storage';

export default function App() {
  const [route, setRoute] = useState<PageRoute>('landing');
  const [session, setSession] = useState<SessionRecord | null>(() => loadCurrentSession());
  const [activeLevelId, setActiveLevelId] = useState<number>(1);
  const [audioSettings, setAudioSettings] = useState<AudioSettings>(() =>
    loadAudioSettings()
  );
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  useEffect(() => {
    audioManager.setSettings(audioSettings);
  }, [audioSettings]);

  useEffect(() => {
    audioManager.setRoute(route);
  }, [route]);

  useEffect(() => {
    return audioManager.subscribeMusicState(setIsMusicPlaying);
  }, []);

  const navigate = (nextRoute: PageRoute) => {
    stopSpeaking();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setRoute(nextRoute);
  };

  const handleToggleSpeaker = () => {
    if (
      audioSettings.masterEnabled &&
      audioSettings.musicEnabled &&
      !audioManager.hasUnlockedAudio()
    ) {
      audioManager.unlockAndStartMusicIfAllowed();
      playSoundEffect('click');
      return;
    }

    const next: AudioSettings = {
      ...audioSettings,
      masterEnabled: !audioSettings.masterEnabled,
    };
    setAudioSettings(next);
    saveAudioSettings(next);
    audioManager.setSettings(next);

    if (next.masterEnabled) {
      audioManager.unlockAndStartMusicIfAllowed();
      playSoundEffect('click', next.sfxEnabled);
    }
  };

  const handleToggleMusic = () => {
    const next: AudioSettings = {
      ...audioSettings,
      musicEnabled: !audioSettings.musicEnabled,
    };
    setAudioSettings(next);
    saveAudioSettings(next);
    audioManager.setSettings(next);

    if (next.masterEnabled) {
      audioManager.unlockAndStartMusicIfAllowed();
      if (next.sfxEnabled) playSoundEffect('click', true);
    }
  };

  const handleToggleSfx = () => {
    const next: AudioSettings = {
      ...audioSettings,
      sfxEnabled: !audioSettings.sfxEnabled,
    };
    setAudioSettings(next);
    saveAudioSettings(next);
    audioManager.setSettings(next);

    if (next.masterEnabled && next.sfxEnabled) {
      playSoundEffect('click', true);
    }
  };

  const updateSession = (updater: (prev: SessionRecord) => SessionRecord) => {
    setSession((prev) => {
      if (!prev) return prev;
      const updated = updater(prev);
      saveCurrentSession(updated);
      return updated;
    });
  };

  // Start fresh mission -> Avatar Builder
  const handleStartNewMission = () => {
    playSoundEffect('adventureStart');
    navigate('avatar');
  };

  // Reset stored session cleanly
  const handleResetSession = () => {
    playSoundEffect('click');
    clearCurrentSession();
    setSession(null);
    navigate('landing');
  };

  // Play again from Appreciation -> goes straight to School Map to replay or start fresh
  const handlePlayAgain = () => {
    playSoundEffect('adventureOpen');
    navigate('tutorial_map');
  };

  // Resume existing saved session intelligently
  const handleResumeMission = () => {
    playSoundEffect('adventureStart');
    if (!session) {
      navigate('avatar');
      return;
    }
    if (session.preTestTotal === null) {
      navigate('pretest');
    } else if (session.isCompleted) {
      navigate('appreciation');
    } else {
      navigate('tutorial_map');
    }
  };

  const handleAvatarComplete = (
    nickname: string,
    playerGender: PlayerGender,
    avatar: AvatarConfig,
    guideId: GuideId
  ) => {
    playSoundEffect('adventureOpen');
    const created = createNewSession(nickname, playerGender, avatar, guideId);
    setSession(created);
    navigate('pretest');
  };

  const handlePreTestSubmit = (responses: AssessmentResponse[], totalScore: number) => {
    updateSession((prev) => ({
      ...prev,
      preTestResponses: responses,
      preTestTotal: totalScore,
    }));
    navigate('tutorial_map');
  };

  const handleMarkTutorialSeen = () => {
    updateSession((prev) => ({
      ...prev,
      tutorialSeen: true,
    }));
  };

  const handleSelectLevel = (levelId: number) => {
    playSoundEffect('adventureOpen');
    setActiveLevelId(levelId);
    navigate('play_level');
  };

  const handleRecordChoice = (
    levelId: number,
    beatId: string,
    choice: StrategyChoice
  ) => {
    updateSession((prev) => {
      const alreadyEarnedForBeat = prev.chosenStrategies.some(
        (c) => c.levelId === levelId && c.beatId === beatId && c.isSafeDefender
      );
      const addedCourage =
        choice.isSafeDefender && !alreadyEarnedForBeat ? choice.courageGain : 0;

      return {
        ...prev,
        courageMeter: Math.min(100, prev.courageMeter + addedCourage),
        chosenStrategies: [
          ...prev.chosenStrategies,
          {
            levelId,
            beatId,
            choiceId: choice.id,
            isSafeDefender: choice.isSafeDefender,
            timestamp: new Date().toISOString(),
          },
        ],
      };
    });
  };

  const handleCompleteLevel = (levelId: number, reflectionAnswerId: string) => {
    updateSession((prev) => {
      const completedSet = new Set(prev.completedLevels);
      completedSet.add(levelId);
      return {
        ...prev,
        completedLevels: Array.from(completedSet).sort((a, b) => a - b),
        reflectionAnswers: {
          ...prev.reflectionAnswers,
          [levelId]: reflectionAnswerId,
        },
      };
    });
    navigate('tutorial_map');
  };

  const handlePostTestSubmit = (responses: AssessmentResponse[], totalScore: number) => {
    updateSession((prev) => ({
      ...prev,
      postTestResponses: responses,
      postTestTotal: totalScore,
      courageMeter: 100,
      isCompleted: true,
    }));
    navigate('results');
  };

  const sharedAudioProps = {
    audioSettings,
    isMusicPlaying,
    onToggleSpeaker: handleToggleSpeaker,
  };

  if (route === 'landing') {
    return (
      <LandingPage
        existingSession={session}
        {...sharedAudioProps}
        onStartMission={handleStartNewMission}
        onResumeMission={handleResumeMission}
        onResetSession={handleResetSession}
        onOpenAbout={() => navigate('about')}
        onOpenHowTo={() => navigate('howto')}
      />
    );
  }

  if (route === 'avatar') {
    return (
      <AvatarBuilderPage
        initialNickname={session?.nickname}
        initialGender={session?.playerGender}
        initialAvatar={session?.avatar}
        initialGuideId={session?.guideId}
        {...sharedAudioProps}
        onBack={() => navigate('landing')}
        onComplete={handleAvatarComplete}
      />
    );
  }

  if (route === 'about' || route === 'howto') {
    return (
      <AboutAndHelpPages
        mode={route}
        {...sharedAudioProps}
        onBack={() => navigate('landing')}
        onStartMission={session ? handleResumeMission : handleStartNewMission}
      />
    );
  }

  // Protected session routes fallback safely to Avatar Builder
  if (!session) {
    return (
      <AvatarBuilderPage
        {...sharedAudioProps}
        onBack={() => navigate('landing')}
        onComplete={handleAvatarComplete}
      />
    );
  }

  if (route === 'pretest') {
    return (
      <AssessmentPage
        mode="pretest"
        session={session}
        {...sharedAudioProps}
        onBackToStart={() => navigate('avatar')}
        onSubmit={handlePreTestSubmit}
      />
    );
  }

  if (route === 'tutorial_map') {
    return (
      <TutorialAndMapPage
        session={session}
        {...sharedAudioProps}
        onToggleMusic={handleToggleMusic}
        onToggleSfx={handleToggleSfx}
        onMarkTutorialSeen={handleMarkTutorialSeen}
        onSelectLevel={handleSelectLevel}
        onGoToPostTest={() => navigate('posttest')}
        onGoHome={() => navigate('landing')}
        onResetSession={handleResetSession}
      />
    );
  }

  if (route === 'play_level') {
    return (
      <VisualNovelPage
        levelId={activeLevelId}
        session={session}
        {...sharedAudioProps}
        onToggleMusic={handleToggleMusic}
        onToggleSfx={handleToggleSfx}
        onRecordChoice={handleRecordChoice}
        onCompleteLevel={handleCompleteLevel}
        onBackToMap={() => navigate('tutorial_map')}
        onGoHome={() => navigate('landing')}
        onResetSession={handleResetSession}
      />
    );
  }

  if (route === 'posttest') {
    return (
      <AssessmentPage
        mode="posttest"
        session={session}
        {...sharedAudioProps}
        onBackToStart={() => navigate('tutorial_map')}
        onSubmit={handlePostTestSubmit}
      />
    );
  }

  if (route === 'results') {
    return (
      <ResultsPage
        session={session}
        {...sharedAudioProps}
        onGoToAppreciation={() => navigate('appreciation')}
        onBackToMap={() => navigate('tutorial_map')}
      />
    );
  }

  return (
    <AppreciationPage
      session={session}
      {...sharedAudioProps}
      onViewResults={() => navigate('results')}
      onGoHome={() => navigate('landing')}
      onPlayAgain={handlePlayAgain}
    />
  );
}
