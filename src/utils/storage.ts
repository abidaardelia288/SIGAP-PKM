import { getDefaultAvatarForGender, GUIDE_CHARACTERS } from '../data/scenarios';
import { AvatarConfig, GuideId, PlayerGender, SessionRecord } from '../types/game';

const CURRENT_SESSION_KEY = 'sigap_current_session_v1';
const SETTINGS_KEY = 'sigap_audio_settings_v1';

// Separate LocalStorage keys for draft character creation before starting
export const DRAFT_STORAGE_KEYS = {
  nickname: 'sigap_draft_nickname_v2',
  gender: 'sigap_draft_gender_v2',
  avatar: 'sigap_draft_avatar_v2',
  guideId: 'sigap_draft_guide_id_v2',
} as const;

export interface AudioSettings {
  masterEnabled: boolean;
  musicEnabled: boolean;
  sfxEnabled: boolean;
}

export function loadAudioSettings(): AudioSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AudioSettings> & {
        soundEnabled?: boolean;
      };
      if (typeof parsed.masterEnabled === 'boolean') {
        return {
          masterEnabled: parsed.masterEnabled,
          musicEnabled:
            typeof parsed.musicEnabled === 'boolean' ? parsed.musicEnabled : true,
          sfxEnabled:
            typeof parsed.sfxEnabled === 'boolean' ? parsed.sfxEnabled : true,
        };
      }
      if (typeof parsed.soundEnabled === 'boolean') {
        return {
          masterEnabled: parsed.soundEnabled,
          musicEnabled: parsed.soundEnabled,
          sfxEnabled: parsed.soundEnabled,
        };
      }
    }
  } catch {
    // fallback
  }
  return { masterEnabled: true, musicEnabled: true, sfxEnabled: true };
}

export function saveAudioSettings(settings: AudioSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore storage quota
  }
}

export function createNewSession(
  nickname: string,
  playerGender: PlayerGender,
  avatar: AvatarConfig,
  guideId: GuideId
): SessionRecord {
  const now = new Date().toISOString();
  const internalId = `SGP-${Math.floor(100 + Math.random() * 899)}`;
  const normalizedAvatar: AvatarConfig = {
    ...avatar,
    gender: playerGender,
    isFemale: playerGender === 'female',
  };

  const session: SessionRecord = {
    sessionId: `sess_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    participantCode: internalId,
    nickname: nickname.trim(),
    playerGender,
    avatar: normalizedAvatar,
    guideId,
    startedAt: now,
    updatedAt: now,
    preTestResponses: [],
    preTestTotal: null,
    postTestResponses: [],
    postTestTotal: null,
    completedLevels: [],
    courageMeter: 20,
    tutorialSeen: false,
    chosenStrategies: [],
    reflectionAnswers: {},
    isCompleted: false,
  };
  saveCurrentSession(session);
  return session;
}

export function loadCurrentSession(): SessionRecord | null {
  try {
    const raw = localStorage.getItem(CURRENT_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SessionRecord;

    const validGuideIds = new Set(GUIDE_CHARACTERS.map((g) => g.id));
    if (!parsed.guideId || !validGuideIds.has(parsed.guideId)) {
      parsed.guideId = 'kak_abidah';
    }

    if (!parsed.playerGender) {
      parsed.playerGender = parsed.avatar?.isFemale ? 'female' : 'male';
    }

    if (!parsed.avatar) {
      parsed.avatar = getDefaultAvatarForGender(parsed.playerGender);
    } else {
      parsed.avatar = {
        ...parsed.avatar,
        gender: parsed.playerGender,
        isFemale: parsed.playerGender === 'female',
      };
    }

    return parsed;
  } catch {
    return null;
  }
}

export function saveCurrentSession(session: SessionRecord): void {
  const updated: SessionRecord = {
    ...session,
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(CURRENT_SESSION_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage error
  }
}

export function clearCurrentSession(): void {
  try {
    localStorage.removeItem(CURRENT_SESSION_KEY);
    localStorage.removeItem(DRAFT_STORAGE_KEYS.nickname);
    localStorage.removeItem(DRAFT_STORAGE_KEYS.gender);
    localStorage.removeItem(DRAFT_STORAGE_KEYS.avatar);
    localStorage.removeItem(DRAFT_STORAGE_KEYS.guideId);
  } catch {
    // ignore
  }
}
