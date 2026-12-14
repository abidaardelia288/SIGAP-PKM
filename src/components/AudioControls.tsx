import React from 'react';
import { Music, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { AudioSettings } from '../utils/storage';

interface SpeakerButtonProps {
  audioSettings: AudioSettings;
  isMusicPlaying: boolean;
  onToggleSpeaker: () => void;
  showLabel?: boolean;
  className?: string;
}

export const SpeakerButton: React.FC<SpeakerButtonProps> = ({
  audioSettings,
  isMusicPlaying,
  onToggleSpeaker,
  showLabel = true,
  className = '',
}) => {
  const active = audioSettings.masterEnabled;

  return (
    <button
      type="button"
      onClick={onToggleSpeaker}
      aria-label={active ? 'Matikan suara dan musik' : 'Nyalakan suara dan musik'}
      title={
        active
          ? isMusicPlaying
            ? 'Suara & Musik Aktif (klik untuk mematikan)'
            : 'Suara Aktif (klik untuk putar/matikan audio)'
          : 'Suara Mati (klik untuk mengaktifkan)'
      }
      className={`min-h-[40px] min-w-[40px] px-3 rounded-xl border text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] whitespace-nowrap shrink-0 ${
        active
          ? 'bg-[#E5F7F3] border-[#55C6B0] text-[#173D69] hover:bg-[#d5f2ec]'
          : 'bg-slate-100 border-slate-200 text-slate-500 hover:bg-slate-200'
      } ${className}`}
    >
      {active ? (
        <Volume2 className="w-4 h-4 text-[#2D9B86]" />
      ) : (
        <VolumeX className="w-4 h-4 text-slate-500" />
      )}
      {showLabel && (
        <span className="hidden sm:inline">
          {active ? (isMusicPlaying ? 'Audio Aktif' : 'Suara Nyala') : 'Suara Mati'}
        </span>
      )}
    </button>
  );
};

interface AudioSettingsPanelProps {
  audioSettings: AudioSettings;
  onToggleMaster: () => void;
  onToggleMusic: () => void;
  onToggleSfx: () => void;
}

export const AudioSettingsPanel: React.FC<AudioSettingsPanelProps> = ({
  audioSettings,
  onToggleMaster,
  onToggleMusic,
  onToggleSfx,
}) => {
  return (
    <div className="rounded-2xl bg-[#F5F8FC] border border-slate-200 p-4 text-left space-y-2.5">
      <p className="text-xs font-extrabold text-[#173D69]">Pengaturan Audio</p>

      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5">
          {audioSettings.masterEnabled ? (
            <Volume2 className="w-4 h-4 text-[#2D9B86]" />
          ) : (
            <VolumeX className="w-4 h-4 text-slate-400" />
          )}
          Speaker Utama
        </span>
        <button
          type="button"
          onClick={onToggleMaster}
          className={`min-h-[34px] px-3 rounded-xl text-xs font-bold transition-colors ${
            audioSettings.masterEnabled
              ? 'bg-[#55C6B0] text-[#173D69]'
              : 'bg-slate-200 text-slate-600'
          }`}
        >
          {audioSettings.masterEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5">
          <Music className="w-4 h-4 text-[#173D69]" />
          Musik Latar
        </span>
        <button
          type="button"
          disabled={!audioSettings.masterEnabled}
          onClick={onToggleMusic}
          className={`min-h-[34px] px-3 rounded-xl text-xs font-bold transition-colors disabled:opacity-45 ${
            audioSettings.musicEnabled && audioSettings.masterEnabled
              ? 'bg-[#FFD166] text-[#173D69]'
              : 'bg-slate-200 text-slate-600'
          }`}
        >
          {audioSettings.musicEnabled && audioSettings.masterEnabled ? 'ON' : 'OFF'}
        </button>
      </div>

      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#C99018]" />
          Efek Suara
        </span>
        <button
          type="button"
          disabled={!audioSettings.masterEnabled}
          onClick={onToggleSfx}
          className={`min-h-[34px] px-3 rounded-xl text-xs font-bold transition-colors disabled:opacity-45 ${
            audioSettings.sfxEnabled && audioSettings.masterEnabled
              ? 'bg-[#E6EEF8] text-[#173D69] border border-[#173D69]/20'
              : 'bg-slate-200 text-slate-600'
          }`}
        >
          {audioSettings.sfxEnabled && audioSettings.masterEnabled ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
};
