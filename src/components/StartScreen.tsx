/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Shield, Sparkles, Compass, Lightbulb, Moon, Sun } from 'lucide-react';

interface StartScreenProps {
  onStart: () => void;
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
}

export default function StartScreen({ onStart, theme, setTheme }: StartScreenProps) {
  return (
    <div className="min-h-screen px-4 py-12 md:py-16 flex items-center justify-center transition-colors duration-300">
      <div id="start-card" className="w-full max-w-3xl rounded-2xl border p-8 md:p-12 shadow-md bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 transition-colors duration-300">
        
        {/* Upper Header and Theme Swapper */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 dark:bg-gray-800 border border-gray-100 dark:border-gray-700">
            <Compass className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-mono font-medium text-gray-500 dark:text-gray-400">
              INSTRUMEN PSIKOMETRIK MANDIRI
            </span>
          </div>
          
          <button
            id="theme-toggle"
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 transition"
            aria-label="Ganti Tema"
          >
            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
        </div>

        {/* Title */}
        <div className="text-center md:text-left mb-8">
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight mb-4 text-gray-900 dark:text-gray-50">
            Tes Kepribadian Mendalam
          </h1>
          <p className="text-lg md:text-xl font-sans font-light leading-relaxed text-gray-600 dark:text-gray-300">
            Sebuah eksplorasi kepribadian mendalam yang dirancang serius untuk memetakan arsitektur fungsi kognitif (MBTI), dinamika Enneagram, wings, tritypes, sirkulasi Big Five, temperamen, logika Socionics, Psychosophy, hingga gaya penyelarasan moral secara autentik.
          </p>
        </div>

        {/* Guidance Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="flex gap-4 p-5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100/50 dark:border-gray-800">
            <Lightbulb className="w-6 h-6 shrink-0 text-amber-500" />
            <div>
              <h3 className="text-sm font-semibold mb-1 text-gray-800 dark:text-gray-200">
                Pancing Memori Nyata
              </h3>
              <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                Kami tidak menanyakan klaim kosong seperti &quot;Aku orang yang rapi&quot;. Jawablah berdasarkan riwayat tindakan nyata, ucapan spontan, dan caramu bertindak saat lelah atau di bawah tekanan.
              </p>
            </div>
          </div>

          <div className="flex gap-4 p-5 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-100/50 dark:border-gray-800">
            <Sparkles className="w-6 h-6 shrink-0 text-emerald-500" />
            <div>
              <h3 className="text-sm font-semibold mb-1 text-gray-800 dark:text-gray-200">
                Konteks yang Fleksibel
              </h3>
              <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                Jika sebuah adegan tidak sama persis dengan hidupmu, pilihlah jawaban yang paling mirip dengan caramu menghadapi rasa atau dilema yang serupa.
              </p>
            </div>
          </div>
        </div>

        {/* Mandatory Ethical Notice */}
        <div className="p-5 rounded-xl bg-red-50/50 dark:bg-red-950/20 border border-red-100 dark:border-red-900/40 mb-10">
          <div className="flex gap-3">
            <Shield className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-red-700 dark:text-red-400 mb-1">
                Catatan Etis Sebelum Mulai
              </h3>
              <p className="text-xs leading-relaxed text-red-800/90 dark:text-red-350">
                Ini bukan diagnosis klinis. Ini hanyalah alat bantu estimasi tipologi psikometri berdasarkan pilihan respons sadarmu. Hasil pengukuran dapat dipengaruhi jika dirimu sedang berada dalam tingkat lelah kronis, dipengaruhi obat-obatan, atau secara sadar sedang berpura-pura menjadi figur imajiner tertentu. Jawablah sejujurnya apa adanya diri sosialmu agar peta analisis akurat.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex flex-col items-center justify-center gap-4">
          <button
            id="start-button"
            onClick={onStart}
            className="w-full md:w-auto px-10 py-4 rounded-xl font-sans font-semibold text-base transition-all bg-emerald-600 hover:bg-emerald-500 text-white shadow-md hover:shadow-emerald-500/10 cursor-pointer active:scale-[0.98]"
          >
            Mulai Tes Kepribadian
          </button>
          <p className="text-xs font-mono text-gray-400 dark:text-gray-500">
            Estimasi waktu: 15–20 menit • Menyediakan tombol Lewati & Kembali
          </p>
        </div>

      </div>
    </div>
  );
}
