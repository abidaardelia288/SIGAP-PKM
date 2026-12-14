// Global Audio Manager for SIGAP:
// - Single HTMLAudioElement for Beranda / ambient children's adventure music
// - Web Audio API synthesized sound effects with anti-overlap cooldowns
// - Indonesian Web Speech API narration per selected female mentor

import berandaThemeUrl from '../assets/audio/sigap_beranda_theme.wav';
import { GuideId, PageRoute } from '../types/game';
import { AudioSettings } from './storage';

export type SoundEffectType =
  | 'click'
  | 'hover'
  | 'sparkle'
  | 'adventureStart'
  | 'adventureOpen'
  | 'select'
  | 'success'
  | 'gentle'
  | 'levelUp';

const VOLUME_HIGH = 0.22; // Beranda, Info, Avatar, Appreciation
const VOLUME_SOFT = 0.09; // Reading / gameplay / assessment pages
const VOLUME_DUCKED = 0.04; // While TTS narration is speaking

const SOFT_BGM_ROUTES = new Set<PageRoute>([
  'pretest',
  'tutorial_map',
  'play_level',
  'posttest',
  'results',
]);

class SigapAudioManager {
  private audioCtx: AudioContext | null = null;
  private bgmAudio: HTMLAudioElement | null = null;
  private bgmLoadFailed = false;
  private hasUserInteracted = false;
  private isSpeaking = false;
  private currentRoute: PageRoute = 'landing';
  private settings: AudioSettings = {
    masterEnabled: true,
    musicEnabled: true,
    sfxEnabled: true,
  };
  private fadeTimer: number | null = null;
  private lastPlayedAt: Record<string, number> = {};
  private playingStateListeners = new Set<(playing: boolean) => void>();

  public subscribeMusicState(listener: (playing: boolean) => void): () => void {
    this.playingStateListeners.add(listener);
    listener(this.isMusicPlaying());
    return () => {
      this.playingStateListeners.delete(listener);
    };
  }

  private notifyMusicState(): void {
    const active = this.isMusicPlaying();
    this.playingStateListeners.forEach((fn) => fn(active));
  }

  public isMusicPlaying(): boolean {
    return Boolean(this.bgmAudio && !this.bgmAudio.paused && this.bgmAudio.volume > 0.005);
  }

  public hasUnlockedAudio(): boolean {
    return this.hasUserInteracted;
  }

  public setSettings(next: AudioSettings): void {
    this.settings = next;
    if (!next.masterEnabled) {
      this.stopSpeaking();
      this.pauseBgmSmooth();
      return;
    }
    if (!next.musicEnabled) {
      this.pauseBgmSmooth();
      return;
    }
    if (this.hasUserInteracted) {
      this.ensureBgmPlaying();
    }
  }

  public setRoute(route: PageRoute): void {
    this.currentRoute = route;
    if (this.hasUserInteracted && this.settings.masterEnabled && this.settings.musicEnabled) {
      this.updateBgmTargetVolume();
    }
  }

  public unlockAndStartMusicIfAllowed(): void {
    this.hasUserInteracted = true;
    this.getAudioContext();
    if (this.settings.masterEnabled && this.settings.musicEnabled) {
      this.ensureBgmPlaying();
    }
  }

  private getTargetBgmVolume(): number {
    if (!this.settings.masterEnabled || !this.settings.musicEnabled) return 0;
    if (this.isSpeaking) return VOLUME_DUCKED;
    return SOFT_BGM_ROUTES.has(this.currentRoute) ? VOLUME_SOFT : VOLUME_HIGH;
  }

  private ensureBgmElement(): HTMLAudioElement | null {
    if (typeof window === 'undefined' || this.bgmLoadFailed) return null;
    if (!this.bgmAudio) {
      try {
        const audio = new Audio(berandaThemeUrl);
        audio.loop = true;
        audio.preload = 'auto';
        audio.volume = 0;
        audio.addEventListener('error', () => {
          this.bgmLoadFailed = true;
          this.notifyMusicState();
        });
        audio.addEventListener('play', () => this.notifyMusicState());
        audio.addEventListener('pause', () => this.notifyMusicState());
        this.bgmAudio = audio;
      } catch {
        this.bgmLoadFailed = true;
        return null;
      }
    }
    return this.bgmAudio;
  }

  private ensureBgmPlaying(): void {
    if (!this.settings.masterEnabled || !this.settings.musicEnabled) return;
    const audio = this.ensureBgmElement();
    if (!audio) return;

    const targetVol = this.getTargetBgmVolume();
    if (audio.paused) {
      audio
        .play()
        .then(() => {
          this.fadeBgmTo(targetVol, 650);
        })
        .catch(() => {
          // Ignore autoplay restriction errors cleanly
        });
    } else {
      this.fadeBgmTo(targetVol, 450);
    }
  }

  private updateBgmTargetVolume(): void {
    if (!this.bgmAudio || this.bgmAudio.paused) return;
    this.fadeBgmTo(this.getTargetBgmVolume(), 500);
  }

  private pauseBgmSmooth(): void {
    if (!this.bgmAudio || this.bgmAudio.paused) {
      this.notifyMusicState();
      return;
    }
    this.fadeBgmTo(0, 220, () => {
      if (this.bgmAudio && (!this.settings.masterEnabled || !this.settings.musicEnabled)) {
        this.bgmAudio.pause();
        this.notifyMusicState();
      }
    });
  }

  private fadeBgmTo(target: number, durationMs: number, onComplete?: () => void): void {
    const audio = this.bgmAudio;
    if (!audio) {
      onComplete?.();
      return;
    }
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }

    const clampedTarget = Math.max(0, Math.min(1, target));
    const startVol = audio.volume;
    const diff = clampedTarget - startVol;
    if (Math.abs(diff) < 0.004 || durationMs <= 0) {
      audio.volume = clampedTarget;
      this.notifyMusicState();
      onComplete?.();
      return;
    }

    const steps = Math.max(4, Math.round(durationMs / 25));
    let step = 0;
    this.fadeTimer = window.setInterval(() => {
      step += 1;
      const progress = Math.min(1, step / steps);
      const eased = 1 - Math.pow(1 - progress, 2);
      audio.volume = Math.max(0, Math.min(1, startVol + diff * eased));

      if (step >= steps) {
        if (this.fadeTimer !== null) {
          window.clearInterval(this.fadeTimer);
          this.fadeTimer = null;
        }
        audio.volume = clampedTarget;
        this.notifyMusicState();
        onComplete?.();
      }
    }, 25);
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    return this.audioCtx;
  }

  public playSfx(type: SoundEffectType, forceEnableOverride?: boolean): void {
    const sfxAllowed =
      typeof forceEnableOverride === 'boolean'
        ? forceEnableOverride
        : this.settings.masterEnabled && this.settings.sfxEnabled;

    if (!sfxAllowed) return;

    // Hover and sparkle should wait until user has interacted once so browsers never block AudioContext
    if ((type === 'hover' || type === 'sparkle') && !this.hasUserInteracted) {
      return;
    }

    // Deduplicate rapid repeated triggers so identical audio never stacks
    const nowMs = Date.now();
    const cooldownMs =
      type === 'hover' ? 160 : type === 'sparkle' ? 450 : 65;
    if (nowMs - (this.lastPlayedAt[type] ?? 0) < cooldownMs) {
      return;
    }
    this.lastPlayedAt[type] = nowMs;

    if (type !== 'hover' && type !== 'sparkle') {
      this.unlockAndStartMusicIfAllowed();
    }

    const ctx = this.getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const playTone = (
      freq: number,
      start: number,
      duration: number,
      oscType: OscillatorType = 'sine',
      gainVal = 0.09
    ) => {
      try {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = oscType;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(gainVal, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + duration + 0.02);
      } catch {
        // ignore audio scheduling failure
      }
    };

    switch (type) {
      case 'click':
        playTone(540, now, 0.08, 'sine', 0.08);
        break;
      case 'hover':
        playTone(740, now, 0.045, 'sine', 0.028);
        break;
      case 'sparkle':
        playTone(1046.5, now, 0.14, 'sine', 0.045);
        playTone(1318.5, now + 0.07, 0.18, 'sine', 0.045);
        break;
      case 'select':
        playTone(620, now, 0.09, 'triangle', 0.085);
        break;
      case 'adventureStart':
        playTone(523.25, now, 0.12, 'triangle', 0.11);
        playTone(659.25, now + 0.08, 0.12, 'triangle', 0.11);
        playTone(783.99, now + 0.16, 0.14, 'triangle', 0.12);
        playTone(1046.5, now + 0.24, 0.28, 'sine', 0.13);
        break;
      case 'adventureOpen':
        playTone(392.0, now, 0.11, 'triangle', 0.1);
        playTone(523.25, now + 0.08, 0.12, 'triangle', 0.11);
        playTone(659.25, now + 0.16, 0.14, 'triangle', 0.11);
        playTone(783.99, now + 0.24, 0.24, 'sine', 0.12);
        break;
      case 'success':
        playTone(523.25, now, 0.13, 'triangle', 0.11);
        playTone(659.25, now + 0.09, 0.13, 'triangle', 0.11);
        playTone(783.99, now + 0.18, 0.24, 'triangle', 0.12);
        break;
      case 'gentle':
        playTone(392, now, 0.15, 'sine', 0.085);
        playTone(349.23, now + 0.11, 0.19, 'sine', 0.07);
        break;
      case 'levelUp':
        playTone(523.25, now, 0.12, 'triangle', 0.11);
        playTone(659.25, now + 0.1, 0.12, 'triangle', 0.11);
        playTone(783.99, now + 0.2, 0.12, 'triangle', 0.11);
        playTone(1046.5, now + 0.3, 0.3, 'triangle', 0.13);
        break;
    }
  }

  public stopSpeaking(): void {
    this.isSpeaking = false;
    this.updateBgmTargetVolume();
    if (!isSpeechSupported()) return;
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore speech cancel error
    }
  }

  public speakIndonesian(
    text: string,
    enabled: boolean,
    guideId?: GuideId,
    onEnd?: () => void
  ): void {
    const canSpeak = enabled && this.settings.masterEnabled && isSpeechSupported() && Boolean(text.trim());
    if (!canSpeak) {
      onEnd?.();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.96;

      // Subtle warm voice pitch differentiation per chosen female mentor
      const pitchByGuide: Record<GuideId, number> = {
        kak_abidah: 1.06,
        kak_clara: 1.1,
        kak_vina: 1.04,
        kak_maya: 1.08,
      };
      utterance.pitch = guideId ? pitchByGuide[guideId] : 1.06;

      const voices = window.speechSynthesis.getVoices();
      const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
      if (idVoice) {
        utterance.voice = idVoice;
      }

      this.isSpeaking = true;
      this.updateBgmTargetVolume();

      const finish = () => {
        this.isSpeaking = false;
        this.updateBgmTargetVolume();
        onEnd?.();
      };

      utterance.onend = finish;
      utterance.onerror = finish;

      window.speechSynthesis.speak(utterance);
    } catch {
      this.isSpeaking = false;
      this.updateBgmTargetVolume();
      onEnd?.();
    }
  }
}

export const audioManager = new SigapAudioManager();

export function playSoundEffect(type: SoundEffectType, enabled?: boolean): void {
  audioManager.playSfx(type, enabled);
}

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function stopSpeaking(): void {
  audioManager.stopSpeaking();
}

export function speakIndonesian(
  text: string,
  enabled: boolean,
  onEndOrGuide?: (() => void) | GuideId,
  maybeOnEnd?: () => void
): void {
  if (typeof onEndOrGuide === 'string') {
    audioManager.speakIndonesian(text, enabled, onEndOrGuide, maybeOnEnd);
  } else {
    audioManager.speakIndonesian(text, enabled, undefined, onEndOrGuide);
  }
}
