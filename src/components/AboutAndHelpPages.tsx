import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  HeartHandshake,
  PhoneCall,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { playSoundEffect } from '../utils/audio';
import { AudioSettings } from '../utils/storage';
import { SpeakerButton } from './AudioControls';
import { SigapLogo } from './SigapLogo';

interface InfoPageProps {
  mode: 'about' | 'howto';
  audioSettings: AudioSettings;
  isMusicPlaying: boolean;
  onToggleSpeaker: () => void;
  onBack: () => void;
  onStartMission: () => void;
}

export const AboutAndHelpPages: React.FC<InfoPageProps> = ({
  mode,
  audioSettings,
  isMusicPlaying,
  onToggleSpeaker,
  onBack,
  onStartMission,
}) => {
  return (
    <div className="min-h-screen bg-[#F5F8FC] flex flex-col">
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
                onBack();
              }}
              className="min-h-[42px] px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-sm font-bold text-[#173D69] inline-flex items-center gap-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-8 space-y-6">
        {mode === 'about' ? (
          <>
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#E6EEF8] text-[#173D69] flex items-center justify-center">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#2D9B86]">Mengenal SIGAP</p>
                  <h1 className="text-2xl sm:text-3xl font-black text-[#173D69]">
                    Tentang SIGAP
                  </h1>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                <strong>SIGAP (Sistem Interaktif Game Anti-Perundungan)</strong> adalah media game edukasi interaktif untuk membantu siswa Sekolah Dasar kelas 4–6 (usia 9–12 tahun) belajar menghadapi situasi perundungan melalui cerita sehari-hari dan simulasi pengambilan keputusan yang aman.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="rounded-2xl bg-[#F5F8FC] p-4 border border-slate-200">
                  <h2 className="font-display font-extrabold text-sm text-[#173D69] mb-1.5">
                    Berani Peduli dengan Aman
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Melalui cerita nyata di kantin, kelas, dan grup chat, siswa belajar menjadi teman penolong tanpa memakai kekerasan.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F5F8FC] p-4 border border-slate-200">
                  <h2 className="font-display font-extrabold text-sm text-[#173D69] mb-1.5">
                    Belajar Tanpa Takut Salah
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Tidak ada hukuman atau Game Over. Setiap pilihan memberi penjelasan yang ramah dan kesempatan mencoba cara lain.
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F5F8FC] p-4 border border-slate-200">
                  <h2 className="font-display font-extrabold text-sm text-[#173D69] mb-1.5">
                    Selalu Libatkan Orang Dewasa
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    SIGAP selalu mengingatkan pentingnya meminta bantuan guru, petugas sekolah, atau orang tua ketika melihat perundungan.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-[#173D69] text-white rounded-3xl p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-2.5 text-[#FFD166]">
                <PhoneCall className="w-5 h-5" />
                <h2 className="text-lg sm:text-xl font-extrabold">
                  Keamanan Anak & Bantuan Orang Dewasa Tepercaya
                </h2>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                SIGAP tidak pernah menyarankan anak menghadapi pelaku secara fisik atau membalas ejekan. Jika kamu mengalami atau menyaksikan perundungan secara langsung maupun di dunia digital, segera ceritakan kepada <strong>Wali Kelas, Guru BK, Kepala Sekolah, atau Orang Tua/Wali</strong>.
              </p>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            <div>
              <p className="text-xs font-bold text-[#2D9B86]">Panduan Pemain</p>
              <h1 className="text-2xl sm:text-3xl font-black text-[#173D69]">
                Cara Bermain SIGAP
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-1">
                Ikuti 6 langkah mudah ini untuk menyelesaikan misi dan menjadi Duta SIGAP!
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  step: '1. Buat karakter',
                  desc: 'Masukkan nama panggilanmu dan pilih karakter avatar anak yang kamu suka beserta warna baju, gaya rambut, dan aksesori.',
                  icon: Users,
                  bg: '#E6EEF8',
                },
                {
                  step: '2. Jawab pertanyaan awal',
                  desc: 'Pilih ekspresi wajah dari Sangat Tidak Yakin sampai Sangat Yakin untuk 8 pernyataan singkat. Tidak ada nilai benar atau salah.',
                  icon: ShieldCheck,
                  bg: '#E5F7F3',
                },
                {
                  step: '3. Jelajahi peta sekolah',
                  desc: 'Masuki 3 lokasi sekolah secara berurutan: Kantin (Level 1), Ruang Kelas (Level 2), serta Lorong & Grup Chat (Level 3).',
                  icon: BookOpen,
                  bg: '#FFF6DB',
                },
                {
                  step: '4. Selesaikan misi',
                  desc: 'Baca atau dengarkan dialog cerita, lalu pilih tindakan aman. Jika pilihanmu belum membantu, kamu bisa mencoba cara lain tanpa batas!',
                  icon: HeartHandshake,
                  bg: '#FDE8ED',
                },
                {
                  step: '5. Jawab pertanyaan akhir',
                  desc: 'Isi pertanyaan akhir setelah seluruh misi selesai dan lihat perbandingan ceritamu.',
                  icon: ShieldCheck,
                  bg: '#E6EEF8',
                },
                {
                  step: '6. Dapatkan apresiasi Duta SIGAP',
                  desc: 'Raih Lencana Duta SIGAP dan unduh sertifikat apresiasi dalam bentuk PDF.',
                  icon: ArrowRight,
                  bg: '#E5F7F3',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="rounded-2xl p-4 sm:p-5 border border-slate-200 bg-[#F5F8FC] flex items-start gap-4"
                  >
                    <div
                      className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 text-[#173D69]"
                      style={{ backgroundColor: item.bg }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="font-display font-extrabold text-base sm:text-lg text-[#173D69]">
                        {item.step}
                      </h2>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={onStartMission}
            className="min-h-[48px] px-7 py-3 rounded-2xl bg-[#FFD166] hover:bg-[#f6c44e] text-[#173D69] font-extrabold text-sm sm:text-base inline-flex items-center gap-2 transition-colors"
          >
            Mulai Petualangan
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 px-4 py-6 mt-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm font-bold text-[#173D69]">PKM-RSH UNISA @2026</p>
        </div>
      </footer>
    </div>
  );
};
