import React from 'react';
import { ArrowRight, Award, BarChart3, Map as MapIcon } from 'lucide-react';
import {
  ASSESSMENT_ITEMS,
  MAX_ASSESSMENT_SCORE,
  calculateAverageScore,
} from '../data/assessmentItems';
import { getGuideById } from '../data/scenarios';
import { SessionRecord } from '../types/game';
import { playSoundEffect } from '../utils/audio';
import { AudioSettings } from '../utils/storage';
import { SpeakerButton } from './AudioControls';
import { AvatarSvg } from './AvatarSvg';
import { SigapLogo } from './SigapLogo';

interface ResultsPageProps {
  session: SessionRecord;
  audioSettings: AudioSettings;
  isMusicPlaying: boolean;
  onToggleSpeaker: () => void;
  onGoToAppreciation: () => void;
  onBackToMap: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({
  session,
  audioSettings,
  isMusicPlaying,
  onToggleSpeaker,
  onGoToAppreciation,
  onBackToMap,
}) => {
  const preTotal = session.preTestTotal ?? 0;
  const postTotal = session.postTestTotal ?? 0;
  const diff = postTotal - preTotal;
  const preAvg = calculateAverageScore(session.preTestResponses);
  const postAvg = calculateAverageScore(session.postTestResponses);

  const prePct = Math.round((preTotal / MAX_ASSESSMENT_SCORE) * 100);
  const postPct = Math.round((postTotal / MAX_ASSESSMENT_SCORE) * 100);

  const getSummaryNote = () => {
    if (diff > 0) {
      return `Setelah berlatih melalui cerita Kantin, Ruang Kelas, dan Lorong & Grup Chat, skor respons keyakinan menolongmu berubah naik sebesar +${diff} poin.`;
    }
    if (diff === 0) {
      return 'Skor responsmu tetap stabil. Terus berlatih memilih cara aman untuk menolong teman di sekolah maupun di grup chat ya!';
    }
    return `Skor responsmu berubah sebesar ${diff} poin. Setelah bermain, kamu mungkin semakin memahami bahwa beberapa situasi membutuhkan bantuan guru atau orang dewasa agar tetap aman.`;
  };

  const guide = getGuideById(session.guideId);

  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col">
      <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-3.5">
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-4">
          <SigapLogo size="sm" />
          <div className="flex items-center gap-3">
            <SpeakerButton
              audioSettings={audioSettings}
              isMusicPlaying={isMusicPlaying}
              onToggleSpeaker={onToggleSpeaker}
            />
            <div className="flex items-center -space-x-2 shrink-0">
              <div className="w-9 h-9 rounded-full bg-[#E6EEF8] border-2 border-[#55C6B0] overflow-hidden flex items-center justify-center z-10">
                <AvatarSvg avatar={session.avatar} expression="happy" size={38} />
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

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-bold text-[#2D9B86] mb-1">
              Ringkasan Perbandingan Respons Peserta
            </p>
            <h1 className="text-2xl sm:text-3xl font-black text-[#173D69]">
              Hasil Perjalanan Belajarmu di SIGAP
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              playSoundEffect('success');
              onGoToAppreciation();
            }}
            className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#FFD166] hover:bg-[#f6c44e] text-[#173D69] font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors shrink-0"
          >
            <Award className="w-5 h-5" />
            Lihat Lencana & Sertifikat Duta SIGAP
          </button>
        </div>

        {/* 3 Score Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <p className="text-xs font-bold text-slate-500 mb-1">Skor Awal (Pre-Test)</p>
            <p className="text-3xl font-black text-[#173D69] tabular-nums">
              {preTotal}{' '}
              <span className="text-base font-bold text-slate-400">
                / {MAX_ASSESSMENT_SCORE}
              </span>
            </p>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              Rata-rata butir: {preAvg} dari 5.00
            </p>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-[#55C6B0] shadow-sm">
            <p className="text-xs font-bold text-[#2D9B86] mb-1">Skor Akhir (Post-Test)</p>
            <p className="text-3xl font-black text-[#173D69] tabular-nums">
              {postTotal}{' '}
              <span className="text-base font-bold text-slate-400">
                / {MAX_ASSESSMENT_SCORE}
              </span>
            </p>
            <p className="text-xs text-slate-500 mt-1 tabular-nums">
              Rata-rata butir: {postAvg} dari 5.00
            </p>
          </div>

          <div className="bg-[#173D69] text-white rounded-3xl p-6 shadow-sm">
            <p className="text-xs font-bold text-[#FFD166] mb-1">Selisih Skor</p>
            <p className="text-3xl font-black tabular-nums">
              {diff > 0 ? `+${diff}` : diff}{' '}
              <span className="text-base font-semibold text-slate-300">poin</span>
            </p>
            <p className="text-xs text-slate-300 mt-1 tabular-nums">
              Meteran Keberanian: {session.courageMeter}%
            </p>
          </div>
        </div>

        {/* Visual Comparison Chart */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#173D69]" />
            <h2 className="text-lg sm:text-xl font-extrabold text-[#173D69]">
              Grafik Perbandingan Skor Awal dan Akhir
            </h2>
          </div>

          {/* Aggregate Visual Bar */}
          <div className="space-y-3 bg-[#F5F8FC] rounded-2xl p-5 border border-slate-200">
            <div>
              <div className="flex justify-between text-xs sm:text-sm font-bold text-[#173D69] mb-1.5 tabular-nums">
                <span>Sebelum Bermain (Pre-Test)</span>
                <span>
                  {preTotal} poin ({prePct}%)
                </span>
              </div>
              <div className="w-full h-5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#3D7AC7] rounded-full transition-all duration-500"
                  style={{ width: `${prePct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs sm:text-sm font-bold text-[#173D69] mb-1.5 tabular-nums">
                <span>Setelah Bermain (Post-Test)</span>
                <span>
                  {postTotal} poin ({postPct}%)
                </span>
              </div>
              <div className="w-full h-5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#55C6B0] rounded-full transition-all duration-500"
                  style={{ width: `${postPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Item-by-Item Breakdown */}
          <div>
            <h3 className="text-sm font-extrabold text-[#173D69] mb-3">
              Perbandingan Setiap Aspek Pernyataan (Skala 1–5)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ASSESSMENT_ITEMS.map((item) => {
                const preVal =
                  session.preTestResponses.find((r) => r.itemId === item.id)?.score ?? 0;
                const postVal =
                  session.postTestResponses.find((r) => r.itemId === item.id)?.score ?? 0;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl p-4 border border-slate-200 bg-white space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#2D9B86]">
                        {item.aspect}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#173D69] tabular-nums">
                        {preVal} → {postVal}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">{item.text}</p>
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full bg-[#3D7AC7] rounded-full"
                          style={{ width: `${(preVal / 5) * 100}%` }}
                        />
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full bg-[#55C6B0] rounded-full"
                          style={{ width: `${(postVal / 5) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Simple Explanation & Research Disclaimer */}
          <div className="rounded-2xl bg-[#FFF6DB] p-5 border border-[#FFD166] space-y-2.5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-white border-2 border-[#FFD166] overflow-hidden flex items-center justify-center shrink-0">
                <AvatarSvg avatar={guide.avatar} expression="happy" size={44} />
              </div>
              <h3 className="font-display font-extrabold text-base text-[#173D69]">
                Catatan {guide.name} untuk {session.nickname}
              </h3>
            </div>
            <p className="text-sm text-[#173D69] leading-relaxed">{getSummaryNote()}</p>
            <p className="text-xs text-slate-700 leading-relaxed pt-1">
              Catatan penting: Angka ini merupakan gambaran perubahan jawaban peserta di dalam prototipe permainan, bukan diagnosis psikologis ataupun bukti efektivitas penelitian sebelum dilakukan pengujian ilmiah oleh tim ahli.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToMap}
            className="min-h-[46px] px-5 py-2.5 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50 text-[#173D69] font-bold text-sm inline-flex items-center gap-2 transition-colors"
          >
            <MapIcon className="w-4 h-4" />
            Kembali ke Peta Sekolah
          </button>

          <button
            type="button"
            onClick={onGoToAppreciation}
            className="min-h-[48px] px-7 py-3 rounded-2xl bg-[#173D69] hover:bg-[#1f4d82] text-white font-extrabold text-sm inline-flex items-center gap-2 transition-colors"
          >
            Lanjut ke Apresiasi Duta SIGAP
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 px-4 py-5 mt-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm font-bold text-[#173D69]">PKM-RSH UNISA @2026</p>
        </div>
      </footer>
    </div>
  );
};
