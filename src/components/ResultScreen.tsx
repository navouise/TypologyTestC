/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Award, Brain, Compass, HelpCircle, Shield, Sparkles, Copy, RefreshCw, BarChart2, Heart, ShieldAlert, AlertTriangle, Zap, Check, ThumbsUp, Flame } from 'lucide-react';
import { TestResult, CognitiveFunction, EnneagramType, BigFiveTrait, Temperament } from '../types';
import { MBTI_PROFILES, FUNCTIONS_INFO, ENNEAGRAM_PROFILES, SOCIONICS_DESCRIPTIONS, PSYCHE_TYPES, MORAL_ALIGNMENTS } from '../data/descriptions';
import { MBTI_STACKS } from '../scoring/mbtiStacks';

interface ResultScreenProps {
  result: TestResult;
  onRestart: () => void;
}

export default function ResultScreen({ result, onRestart }: ResultScreenProps) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'mbti' | 'enneagram' | 'bigfive' | 'detil'>('mbti');

  const topProfile = MBTI_PROFILES[result.topMBTI];
  const topEnneagramInfo = ENNEAGRAM_PROFILES[result.topEnneagram];

  const handleCopy = () => {
    const textToCopy = `=== HASIL TES KEPRIBADIAN MENDALAM ===
Tipe MBTI: ${result.topMBTI} - ${topProfile?.title || 'Tipe Utama'}
Akurasi: ${result.confidence}%
Stack Fungsi Kognitif: ${MBTI_STACKS[result.topMBTI].dominant}-${MBTI_STACKS[result.topMBTI].auxiliary}-${MBTI_STACKS[result.topMBTI].tertiary}-${MBTI_STACKS[result.topMBTI].inferior}

Enneagram: ${result.wing} (${result.instinctualStacking})
Tritype: ${result.tritype}
Socionics: ${result.socionics}
Attitudinal Psyche: ${result.attitudinalPsyche}
Moral Alignment: ${result.moralAlignment}

Big Five:
- O: ${result.bigFive.openness.level} (${result.bigFive.openness.score}%)
- C: ${result.bigFive.conscientiousness.level} (${result.bigFive.conscientiousness.score}%)
- E: ${result.bigFive.extraversion.level} (${result.bigFive.extraversion.score}%)
- A: ${result.bigFive.agreeableness.level} (${result.bigFive.agreeableness.score}%)
- N: ${result.bigFive.neuroticism.level} (${result.bigFive.neuroticism.score}%)

Temperamen: ${result.temperament.primary.toUpperCase()} / ${result.temperament.secondary.toUpperCase()}
Detektor Bias: ${result.biasLevel} (${result.biasDescription})
Detektor Stres: ${result.stressLevel} (${result.stressDescription})

Dihitung mandiri via Tes Kepribadian Mendalam.`;

    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch(err => {
        alert("Gagal menyalin teks hasil.");
      });
  };

  return (
    <div className="min-h-screen px-4 py-8 md:py-12 bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
      <div className="w-full max-w-4xl mx-auto">
        
        {/* UPPER MAIN HEADER CARD */}
        <div className="rounded-2xl p-6 md:p-10 mb-8 border text-center relative overflow-hidden bg-white dark:bg-gray-905 border-gray-100 dark:border-gray-800 bg-linear-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-950/70 shadow-sm">
          
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/60 mb-6">
            <Award className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="text-xs font-mono font-bold tracking-wider text-emerald-700 dark:text-emerald-300">
              PROFIL KEPRIBADIAN UTAMA
            </span>
          </div>

          <p className="text-sm font-mono font-medium text-gray-400 dark:text-gray-500 mb-1">
            ESTIMASI TIPE KEPRIBADIAN TERKUAT:
          </p>
          <h1 className="text-5xl md:text-7xl font-sans font-extrabold tracking-tight mb-2 text-gray-900 dark:text-gray-50">
            {result.topMBTI}
          </h1>
          <h2 className="text-xl md:text-2xl font-sans font-medium text-emerald-600 dark:text-emerald-400 mb-4">
            {topProfile?.title || 'Penjelajah Jiwa'}
          </h2>

          <div className="w-full max-w-xs mx-auto bg-gray-200/60 dark:bg-gray-800 h-2 rounded-full mb-8 overflow-hidden">
            <div 
              className="bg-emerald-600 dark:bg-emerald-500 h-full rounded-full transition-all duration-1000"
              style={{ width: `${result.confidence}%` }}
            />
          </div>

          {/* Core metadata: Enneagram, Confidence, etc */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto rounded-xl p-4 bg-gray-50 dark:bg-gray-850 border border-gray-100 dark:border-gray-850">
            <div className="flex flex-col items-center">
              <span className="text-[10px] font-mono text-gray-400">AKURASI</span>
              <span className="text-base font-bold font-sans text-gray-800 dark:text-gray-200">{result.confidence}%</span>
            </div>
            <div className="flex flex-col items-center border-l border-gray-200 dark:border-gray-800">
              <span className="text-[10px] font-mono text-gray-400">ENNEAGRAM</span>
              <span className="text-base font-bold font-sans text-gray-800 dark:text-gray-200">{result.wing}</span>
            </div>
            <div className="flex flex-col items-center border-l border-gray-200 dark:border-gray-800">
              <span className="text-[10px] font-mono text-gray-400">INSTINCT</span>
              <span className="text-base font-bold font-sans text-gray-800 dark:text-gray-200">{result.instinctualStacking}</span>
            </div>
            <div className="flex flex-col items-center border-l border-gray-200 dark:border-gray-800">
              <span className="text-[10px] font-mono text-gray-400">TRITYPE</span>
              <span className="text-base font-bold font-sans text-gray-800 dark:text-gray-200">{result.tritype}</span>
            </div>
          </div>

          {/* Action buttons on Header card for quick use */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button
              onClick={handleCopy}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Berhasil Disalin!' : 'Salin Ringkasan'}
            </button>
            <button
              onClick={onRestart}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 border bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs transition cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" />
              Ulangi Tes
            </button>
          </div>
        </div>

        {/* DETECTED BIASES AND REALITY METRICS (Ethical Check) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          <div className="rounded-2xl p-5 border bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <ShieldAlert className="w-5 h-5 text-amber-500" />
              <h3 className="text-sm font-bold font-sans text-gray-800 dark:text-gray-200">
                Detektor Bias (Diri Ideal)
              </h3>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                result.biasLevel === 'Tinggi' 
                  ? 'bg-red-50 text-red-600' 
                  : result.biasLevel === 'Sedang' 
                  ? 'bg-amber-50 text-amber-600' 
                  : 'bg-emerald-50 text-emerald-600'
              }`}>
                {result.biasLevel}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
              {result.biasDescription}
            </p>
          </div>

          <div className="rounded-2xl p-5 border bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-xs">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-red-400" />
              <h3 className="text-sm font-bold font-sans text-gray-800 dark:text-gray-200">
                Pencari Pola Stres Saraf
              </h3>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-md ${
                result.stressLevel === 'Tinggi' 
                  ? 'bg-red-50 text-red-600' 
                  : result.stressLevel === 'Sedang' 
                  ? 'bg-amber-50 text-amber-600' 
                  : 'bg-emerald-50 text-emerald-600'
              }`}>
                {result.stressLevel}
              </span>
            </div>
            <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
              {result.stressDescription}
            </p>
          </div>

        </div>

        {/* SECTION TABS */}
        <div className="flex border-b border-gray-200 dark:border-gray-800 mb-8 overflow-x-auto gap-2">
          {[
            { id: 'mbti', label: 'MBTI & Fungsi' },
            { id: 'enneagram', label: 'Enneagram & Wing' },
            { id: 'bigfive', label: 'Big Five Traits' },
            { id: 'detil', label: 'Tipologi Lainnya' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-3 text-xs font-semibold border-b-2 transition whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TAB 1: MBTI & COGNITIVE FUNCTIONS */}
        {activeTab === 'mbti' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Detailed MBTI Narrative */}
            <div className="rounded-2xl p-6 md:p-8 border bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-xs">
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold font-sans text-gray-800 dark:text-gray-100">
                  Deskripsi Arsitektur {result.topMBTI}
                </h3>
              </div>
              <p className="text-sm font-sans leading-relaxed text-gray-600 dark:text-gray-300 mb-6 font-normal">
                {topProfile?.description || 'Anda memiliki tipe personal unik yang berdaya guna.'}
              </p>

              {/* Strengths & Weaknesses list */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-3">
                    KELEBIHAN UNIK TIPE INI:
                  </h4>
                  <ul className="space-y-2">
                    {(topProfile?.strengths || result.strengths).map((str, sIdx) => (
                      <li key={sIdx} className="flex gap-2 text-xs font-sans text-gray-600 dark:text-gray-300">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-3">
                    MATA BUTA / RADAR RAPUH:
                  </h4>
                  <ul className="space-y-2">
                    {(topProfile?.weaknesses || result.weaknesses).map((wk, wIdx) => (
                      <li key={wIdx} className="flex gap-2 text-xs font-sans text-gray-600 dark:text-gray-300">
                        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                        <span>{wk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Growth advise and work environment */}
              <div className="border-t border-gray-100 dark:border-gray-800/60 mt-6 pt-6">
                <h4 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider mb-3">
                  SARAN PERTUMBUHAN DEWASA:
                </h4>
                <ul className="space-y-1.5 mb-6 text-xs text-gray-650 dark:text-gray-400">
                  {(topProfile?.growthAdvice || result.growthAdvice).map((adv, aIdx) => (
                    <li key={aIdx} className="flex gap-2 list-none font-sans">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                      <span>{adv}</span>
                    </li>
                  ))}
                </ul>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-100/50">
                    <span className="text-[10px] font-mono text-emerald-800 dark:text-emerald-400 font-bold block mb-1">
                      LINGKUNGAN YANG MEMBUAT BERKEMBANG:
                    </span>
                    <p className="text-xs leading-relaxed text-gray-650 dark:text-gray-400">
                      {topProfile?.developmentEnv || "Lingkungan penuh kebebasan intelektual dan keteraturan visi."}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-red-50/30 dark:bg-red-950/10 border border-red-100/30">
                    <span className="text-[10px] font-mono text-red-800 dark:text-red-450 font-bold block mb-1">
                      LINGKUNGAN YANG MEMBUAT LELEHAN ENERGI:
                    </span>
                    <p className="text-xs leading-relaxed text-gray-650 dark:text-gray-400">
                      {topProfile?.exhaustingEnv || "Struktur birokrasi bising tanpa nalar rasional yang jelas."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cognitive Function Rankings Visualization */}
            <div className="rounded-2xl p-6 md:p-8 border bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-xs">
              <div className="flex items-center gap-2 mb-5">
                <BarChart2 className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold font-sans text-gray-800 dark:text-gray-105">
                  Ranking Fungsi Kognitif (Cognitive Stacks)
                </h3>
              </div>
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">
                Berikut adalah tatanan urutan pencerapan informasi Anda, dari yang paling subur aktif hingga yang paling inferior (tertekan).
              </p>

              {/* Dynamic SVG / HTML charts */}
              <div className="space-y-4">
                {result.functionRanking.map((fun, fIdx) => {
                  const maxVal = Math.max(...result.functionRanking.map(r => r.score));
                  const percentageWidth = maxVal > 0 ? (fun.score / maxVal) * 100 : 0;
                  const fInfo = FUNCTIONS_INFO[fun.name];

                  return (
                    <div key={fun.name} className="p-4 rounded-xl bg-gray-50 dark:bg-gray-850/60 border border-gray-100 dark:border-gray-850">
                      <div className="flex justify-between items-center mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold font-mono text-emerald-600 dark:text-emerald-400">
                            {fun.name}
                          </span>
                          <span className="text-xs font-sans text-gray-500 dark:text-gray-400">
                            ({fInfo?.full || ''})
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-sm ${
                            fun.activeInStack 
                              ? 'bg-emerald-100 text-emerald-700' 
                              : 'bg-gray-200 text-gray-500'
                          }`}>
                            {fun.activeInStack ? 'Aktif di Stack' : 'Shadow'}
                          </span>
                          <span className="text-xs font-bold font-sans text-gray-800 dark:text-gray-300">
                            {fun.score} poin
                          </span>
                        </div>
                      </div>

                      <div className="w-full bg-gray-200 dark:bg-gray-800 h-2.5 rounded-full mb-2 overflow-hidden">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ${
                            fun.activeInStack ? 'bg-emerald-600' : 'bg-gray-400'
                          }`}
                          style={{ width: `${percentageWidth}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-light">
                        <strong className="text-gray-605">Definisi:</strong> {fInfo?.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tie Breakers: Top 3 MATCHES */}
            <div className="rounded-2xl p-6 md:p-8 border bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-xs">
              <div className="flex items-center gap-2 mb-4">
                <Compass className="w-5 h-5 text-emerald-605" />
                <h3 className="text-lg font-bold font-sans text-gray-800 dark:text-gray-100">
                  Metrik Pemecah Seri (Top 3 Kecocokan MBTI)
                </h3>
              </div>
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">
                Untuk mencegah bias hasil tunggal, kami menghitung probabilitas kesamaan strukturnya terhadap 16 stack teoretis. Berikut adalah peringkat tiga terdekat yang bersaing ketat:
              </p>

              <div className="space-y-4">
                {result.mbtiMatches.map((mat, mIdx) => (
                  <div key={mat.type} className="p-4 rounded-xl border border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/30">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-base font-extrabold font-sans text-gray-800 dark:text-gray-200">
                        Peringkat {mIdx + 1}: {mat.type}
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        Skor: {mat.score}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 leading-relaxed">
                      {mat.fitReason}
                    </p>
                    {mat.conflictReason && (
                      <p className="text-xs text-amber-800/90 dark:text-amber-400/90 leading-relaxed border-t border-gray-200/50 dark:border-gray-800/50 pt-2 mt-2">
                        <strong>Titik Ambigu:</strong> {mat.conflictReason}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: ENNEAGRAM PROFILE */}
        {activeTab === 'enneagram' && (
          <div className="space-y-8 animate-fadeIn">
            
            <div className="rounded-2xl p-6 md:p-8 border bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-xs">
              <div className="flex items-center gap-2 mb-4">
                <Flame className="w-5 h-5 text-emerald-600 animate-pulse" />
                <h3 className="text-lg font-bold font-sans text-gray-800 dark:text-gray-105">
                  Dinamika Enneagram Utama: Tipe {result.topEnneagram}
                </h3>
              </div>
              <h4 className="text-base font-bold font-sans text-emerald-600 dark:text-emerald-400 mb-2">
                {topEnneagramInfo?.role || 'Pengabdi Luhur'}
              </h4>
              <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300 mb-6 font-light">
                Profil Enneagram membaca motif batin bawah sadarmu, dari ketakutan purba harian yang kaulompati hingga strategi bertahannya.
              </p>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-red-50/40 dark:bg-red-950/10 border border-red-100/50">
                  <span className="text-xs font-mono font-extrabold text-red-655 dark:text-red-400 block mb-1">
                    KETAKUTAN PURBA UTAMA (CORE FEAR):
                  </span>
                  <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300">
                    {topEnneagramInfo?.fear}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50/40 dark:bg-emerald-950/10 border border-emerald-100/50">
                  <span className="text-xs font-mono font-extrabold text-emerald-655 dark:text-emerald-400 block mb-1">
                    KEINGINAN BATIN TERDALAM (BASIC DESIRE):
                  </span>
                  <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300">
                    {topEnneagramInfo?.desire}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-gray-50 dark:bg-gray-850 border border-gray-100 dark:border-gray-800">
                  <span className="text-xs font-mono font-extrabold text-gray-400 block mb-1">
                    MEKANISME PERTAHANAN MENTAL (DEFENSE MECHANISM):
                  </span>
                  <p className="text-xs leading-relaxed text-gray-600 dark:text-gray-300">
                    {topEnneagramInfo?.defense}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="p-4 rounded-xl border border-gray-100 dark:border-gray-850">
                  <span className="text-xs font-mono text-emerald-600 block mb-1">STRES JALUR BAWAH:</span>
                  <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                    {topEnneagramInfo?.stressPattern}
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-gray-100 dark:border-gray-850">
                  <span className="text-xs font-mono text-amber-500 block mb-1">LOMPATAN SEHAT MAJU:</span>
                  <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                    {topEnneagramInfo?.healthyPattern}
                  </p>
                </div>
              </div>
            </div>

            {/* Enneagram scores list */}
            <div className="rounded-2xl p-6 md:p-8 border bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-xs">
              <h3 className="text-sm font-bold font-sans text-gray-805 mb-4">
                Peringkat Akumulasi Tipe Enneagram
              </h3>
              <div className="grid grid-cols-3 md:grid-cols-9 gap-2">
                {result.enneagramRanking.map(en => (
                  <div key={en.type} className="p-3 text-center rounded-xl bg-gray-50 dark:bg-gray-850 border border-gray-100 dark:border-gray-800">
                    <span className="text-xs font-bold text-gray-450 block">Tipe {en.type}</span>
                    <span className="text-sm font-extrabold text-emerald-600">{en.score}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* TAB 3: BIG FIVE PROFILE */}
        {activeTab === 'bigfive' && (
          <div className="space-y-6 animate-fadeIn">
            
            <div className="rounded-2xl p-6 md:p-8 border bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-xs">
              <div className="flex items-center gap-2 mb-4">
                <Compass className="w-5 h-5 text-emerald-605" />
                <h3 className="text-lg font-bold font-sans text-gray-800 dark:text-gray-110">
                  Metode Big Five (OCEAN Model)
                </h3>
              </div>
              <p className="text-xs text-gray-400 dark:text-gray-500 mb-6">
                Big Five mengukur kestabilan watak temperamen Anda dalam lima poros murni secara global yang divalidasi sains psikologi modern.
              </p>

              <div className="space-y-6">
                {Object.entries(result.bigFive).map(([trait, data]) => {
                  let colorClass = 'bg-emerald-600';
                  if (trait === 'neuroticism') colorClass = 'bg-red-500';
                  
                  return (
                    <div key={trait} className="p-5 rounded-xl bg-gray-50 dark:bg-gray-850/40 border border-gray-100 dark:border-gray-850">
                      <div className="flex justify-between items-center mb-1.5">
                        <span className="text-sm font-extrabold font-sans text-gray-800 dark:text-gray-250 capitalize">
                          {trait === 'openness' ? 'Openness (Keterbukaan Ide)' :
                           trait === 'conscientiousness' ? 'Conscientiousness (Keteraturan Tugas)' :
                           trait === 'extraversion' ? 'Extraversion (Sirkulasi Gairah Sosial)' :
                           trait === 'agreeableness' ? 'Agreeableness (Kerukunan Sosial)' :
                           'Neuroticism (Kepekaan Kecemasan harian)'}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                            data.level === 'Tinggi' ? 'bg-emerald-100 text-emerald-700' :
                            data.level === 'Rendah' ? 'bg-red-100 text-red-700' : 'bg-gray-200 text-gray-600'
                          }`}>
                            {data.level}
                          </span>
                          <span className="text-xs font-mono font-bold text-gray-500">{data.score}%</span>
                        </div>
                      </div>

                      <div className="w-full bg-gray-200 dark:bg-gray-850 h-2 rounded-full mb-3 overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${colorClass}`}
                          style={{ width: `${Math.max(3, data.score)}%` }}
                        />
                      </div>
                      <p className="text-xs leading-relaxed text-gray-500 dark:text-gray-400 font-light font-sans">
                        {data.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* TAB 4: ADDITIONAL TYPOLOGIES */}
        {activeTab === 'detil' && (
          <div className="space-y-8 animate-fadeIn">
            
            <div className="rounded-2xl p-6 md:p-8 border bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-xs">
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold font-sans text-gray-800 dark:text-gray-100">
                  Pencatatan Tipologi Sampingan
                </h3>
              </div>

              <div className="space-y-6">
                {/* 1. Temperament */}
                <div className="p-5 rounded-xl bg-gray-50 dark:bg-gray-850 border border-gray-100 dark:border-gray-800">
                  <span className="text-xs font-mono text-gray-400 block mb-1">TEMPERAMEN FISIK (GALENUS FORM):</span>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-base font-bold text-emerald-600 capitalize">
                      {result.temperament.primary}
                    </span>
                    <span className="text-xs text-gray-400">utama /</span>
                    <span className="text-sm font-semibold text-gray-650 capitalize">
                      {result.temperament.secondary}
                    </span>
                    <span className="text-xs text-gray-400">sekunder</span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed font-light">
                    Kombinasi cairan cairan tubuh murni yang mendominasi kecenderungan fisik spontanmu saat dirimu dikejutkan oleh keadaan gila dadakan.
                  </p>
                </div>

                {/* 2. Socionics */}
                <div className="p-5 rounded-xl bg-gray-50 dark:bg-gray-850 border border-gray-100 dark:border-gray-800">
                  <span className="text-xs font-mono text-gray-400 block mb-1">LOGIKA INTUITIF SOSIOL (SOCIONICS):</span>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-base font-bold text-emerald-600">
                      {result.socionics}
                    </span>
                  </div>
                  <p className="text-xs text-gray-650 dark:text-gray-400 leading-relaxed font-light">
                    {SOCIONICS_DESCRIPTIONS[result.socionics] || 'Profil sosiologis Anda mengindikasikan kelancaran interaksi taktis tertentu.'}
                  </p>
                </div>

                {/* 3. Psychosophy */}
                <div className="p-5 rounded-xl bg-gray-50 dark:bg-gray-850 border border-gray-100 dark:border-gray-800">
                  <span className="text-xs font-mono text-gray-400 block mb-1">ATTITUDINAL PSYCHE / PSYCHOSOPHY AP-TYPE:</span>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-base font-bold text-emerald-600">
                      {result.attitudinalPsyche}
                    </span>
                  </div>
                  <p className="text-xs text-gray-650 dark:text-gray-400 leading-relaxed font-light">
                    {PSYCHE_TYPES[result.attitudinalPsyche] || 'Peringkat AP-Type mengukur otonomi daya tahan logis batin, emosi, volition, dan fisik.'}
                  </p>
                </div>

                {/* 4. Moral Alignment */}
                <div className="p-5 rounded-xl bg-gray-50 dark:bg-gray-850 border border-gray-100 dark:border-gray-800">
                  <span className="text-xs font-mono text-gray-400 block mb-1">PENYELARASAN MORAL (MORAL ALIGNMENT):</span>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-base font-bold text-emerald-600">
                      {result.moralAlignment}
                    </span>
                  </div>
                  <p className="text-xs text-gray-650 dark:text-gray-400 leading-relaxed font-light">
                    {MORAL_ALIGNMENTS[result.moralAlignment] || 'Cara Anda menyelaraskan tindakan dengan tertib hukum, keadilan, otonomi ataupun hasrat pribadi.'}
                  </p>
                </div>
              </div>

            </div>

            {/* Evidence checklist of actual answers */}
            <div className="rounded-2xl p-6 md:p-8 border bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800 shadow-xs">
              <h3 className="text-sm font-bold font-sans text-gray-800 mb-4 flex items-center gap-2">
                <ThumbsUp className="w-4 h-4 text-emerald-500" />
                Dukungan Bukti dari Jawaban Nyata Anda:
              </h3>
              <p className="text-xs text-gray-400 mb-4">
                Ini adalah rincian pencerapan adegan yang paling mewakili riwayat memori aslimu saat tes berlangsung:
              </p>
              <div className="space-y-2 h-64 overflow-y-auto pr-2">
                {result.evidences.map((ev, eIdx) => (
                  <div key={eIdx} className="p-2.5 rounded-lg border border-gray-100 dark:border-gray-850 text-xs text-gray-550 dark:text-gray-400 font-sans">
                    {ev}
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* BOTTOM RESTART REMINDER & DISCLAIMER */}
        <div id="result-disclaimer" className="mt-12 p-6 rounded-2xl border text-center transition-colors bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800">
          <Shield className="w-8 h-8 mx-auto text-emerald-600 mb-3 animate-bounce" />
          <h4 className="text-sm font-bold font-sans text-gray-800 dark:text-gray-105 mb-2">
            Apakah Anda Ingin Menguji Sisi Lain Kepalamu?
          </h4>
          <p className="text-xs leading-relaxed text-gray-550 dark:text-gray-400 max-w-2xl mx-auto mb-6">
            Hasil kualitatif dapat bergeser jika Anda menjawabnya saat berada di samping kawan nongkrong, sedang mengantuk berat, atau memproyeksikan cita-cita palsu imajiner. Jika Anda merasa profil di atas kurang pas dengan keseharian aslimu, luangkan waktu esok pagi dan ulangi tes tipologinya secara tenang sendirian.
          </p>

          <button
            onClick={onRestart}
            className="px-8 py-3.5 rounded-xl font-semibold text-sm bg-emerald-600 hover:bg-emerald-505 text-white active:scale-95 transition cursor-pointer"
          >
            Ulangi Tes Psikometri
          </button>
        </div>

      </div>
    </div>
  );
}
