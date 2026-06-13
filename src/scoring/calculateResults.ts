/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question, UserAnswer, TestResult, MBTIType, CognitiveFunction, EnneagramType, Instinct, BigFiveTrait, Temperament, PsycheDimension, MoralAlignment, MBTIMatch } from '../types';
import { QUESTIONS } from '../questions';
import { MBTI_STACKS } from './mbtiStacks';
import { SOCIAL_SOCIONICS_MAP } from '../data/descriptions';

export function calculateResults(answers: UserAnswer[]): TestResult | null {
  // 1. Initialise Sums
  const functions: { [key in CognitiveFunction]: number } = { Ni: 0, Ne: 0, Si: 0, Se: 0, Fi: 0, Fe: 0, Ti: 0, Te: 0 };
  const enneagram: { [key in EnneagramType]: number } = { '1': 0, '2': 0, '3': 0, '4': 0, '5': 0, '6': 0, '7': 0, '8': 0, '9': 0 };
  const instincts: { [key in Instinct]: number } = { sp: 0, sx: 0, so: 0 };
  const bigFive: { [key in BigFiveTrait]: number } = { openness: 0, conscientiousness: 0, extraversion: 0, agreeableness: 0, neuroticism: 0 };
  const temperamentScores: { [key in Temperament]: number } = { melancholic: 0, phlegmatic: 0, choleric: 0, sanguine: 0 };
  const psyche: { [key in PsycheDimension]: number } = { volition: 0, emotion: 0, logic: 0, physics: 0 };
  const moral = { lawful: 0, chaotic: 0, good: 0, evil: 0 };
  let rawStress = 0;
  let rawBias = 0;

  // Track max possible values for normalization
  let answeredCount = 0;
  const evidences: string[] = [];

  // 2. Aggregate Scores
  answers.forEach(ans => {
    if (ans.selectedOptionIndex === -1) return; // skipped
    
    const question = QUESTIONS.find(q => q.id === ans.questionId);
    if (!question) return;

    const option = question.options[ans.selectedOptionIndex];
    if (!option) return;

    answeredCount++;
    if (option.evidenceText) {
      evidences.push(`Pada adegan "${question.memoryAnchor}": ${option.interpretationTag}`);
    }

    // Accumulate Cognitive Functions
    if (option.scores.functions) {
      Object.entries(option.scores.functions).forEach(([fu, val]) => {
        functions[fu as CognitiveFunction] += val || 0;
      });
    }

    // Accumulate Enneagram
    if (option.scores.enneagram) {
      Object.entries(option.scores.enneagram).forEach(([en, val]) => {
        enneagram[en as EnneagramType] += val || 0;
      });
    }

    // Accumulate Instincts
    if (option.scores.instincts) {
      Object.entries(option.scores.instincts).forEach(([ins, val]) => {
        instincts[ins as Instinct] += val || 0;
      });
    }

    // Accumulate Big Five
    if (option.scores.bigFive) {
      Object.entries(option.scores.bigFive).forEach(([tr, val]) => {
        bigFive[tr as BigFiveTrait] += val || 0;
      });
    }

    // Accumulate Temperament
    if (option.scores.temperament) {
      Object.entries(option.scores.temperament).forEach(([temp, val]) => {
        temperamentScores[temp as Temperament] += val || 0;
      });
    }

    // Accumulate Psyche
    if (option.scores.psyche) {
      Object.entries(option.scores.psyche).forEach(([dim, val]) => {
        psyche[dim as PsycheDimension] += val || 0;
      });
    }

    // Accumulate Moral Alignment
    if (option.scores.moral) {
      if (option.scores.moral.lawful) moral.lawful += option.scores.moral.lawful;
      if (option.scores.moral.chaotic) moral.chaotic += option.scores.moral.chaotic;
      if (option.scores.moral.good) moral.good += option.scores.moral.good;
      if (option.scores.moral.evil) moral.evil += option.scores.moral.evil;
    }

    // Accumulate controls
    if (option.scores.stress) rawStress += option.scores.stress;
    if (option.scores.bias) rawBias += option.scores.bias;
  });

  if (answeredCount === 0) return null; // No questions answered

  // 3. Cognitive Functions Ranking
  const rankedFunctions = Object.entries(functions)
    .map(([name, score]) => {
      let label = 'Sedang';
      if (score < 4) label = 'Rendah';
      else if (score > 9) label = 'Sangat Kuat';
      else label = 'Sedang';
      return {
        name: name as CognitiveFunction,
        score,
        label,
        activeInStack: false // will be overwritten during MBTI fitting
      };
    })
    .sort((a, b) => b.score - a.score);

  const highestFunctionNames = rankedFunctions.slice(0, 3).map(f => f.name);

  // 4. Calculate MBTI Matches (Top 3)
  const mbtiMatches: MBTIMatch[] = Object.entries(MBTI_STACKS).map(([mbti, stack]) => {
    const { dominant, auxiliary, tertiary, inferior } = stack;
    
    // Weighted match calculation
    const domScore = functions[dominant];
    const auxScore = functions[auxiliary];
    const tertScore = functions[tertiary];
    const infScore = functions[inferior];

    let score = (domScore * 4) + (auxScore * 3) + (tertScore * 2) + (infScore * 1);

    // Bonus for congruent dominant and auxiliary
    let uniquenessBonus = 0;
    if (highestFunctionNames.includes(dominant) && highestFunctionNames.includes(auxiliary)) {
      uniquenessBonus += 15;
    }

    score += uniquenessBonus;

    // Penalty for overactive inferior (stress response / grip state)
    if (infScore > auxScore || infScore > tertScore) {
      score -= 8;
    }

    // Generate descriptive reasons
    const fitReason = `Fungsi utama Anda ${dominant} (${functions[dominant]} poin) dan pembantu Anda ${auxiliary} (${functions[auxiliary]} poin) tersusun harmonis menopang stack alami tipe ini.`;
    const conflictReason = infScore > Math.max(auxScore, tertScore) 
      ? `Fungsi inferior ${inferior} Anda tampak terlampau tinggi (${infScore} poin), mengindikasikan pola stres terpendam (grip inferior) yang mengaburkan fokus.`
      : `Pola keseimbangan internal Anda selaras, tetapi fungsi tersier ${tertiary} Anda lebih pasif dibanding fungsi lainnya.`;

    const ambiguousPoints: string[] = [];
    if (Math.abs(functions[dominant] - functions[auxiliary]) < 2) {
      ambiguousPoints.push(`Fungsi eksternal dan internal Anda (${dominant} vs ${auxiliary}) memiliki kekuatan yang sangat berimbang, memicu ambivalensi antara dunia batin dan luar.`);
    }

    return {
      type: mbti as MBTIType,
      score,
      uniquenessBonus,
      fitReason,
      conflictReason,
      ambiguousPoints
    };
  }).sort((a, b) => b.score - a.score);

  // Take top MBTI
  const topMBTI = mbtiMatches[0].type;
  const topStack = MBTI_STACKS[topMBTI];

  // Mark active function in top stack list
  rankedFunctions.forEach(rf => {
    if ([topStack.dominant, topStack.auxiliary, topStack.tertiary, topStack.inferior].includes(rf.name)) {
      rf.activeInStack = true;
    }
  });

  // Calculate matching confidence (0 - 100%)
  const topScore = mbtiMatches[0].score;
  const secondScore = mbtiMatches[1].score;
  const diff = topScore - secondScore;
  let confidence = Math.min(100, Math.max(10, Math.round((diff / topScore) * 100) + 65));
  if (answeredCount < 30) {
    confidence = Math.round(confidence * 0.7); // scale down if many questions skipped
  }

  // 5. Enneagram Calculations
  const enneagramRanking = Object.entries(enneagram)
    .map(([type, score]) => ({ type: type as EnneagramType, score }))
    .sort((a, b) => b.score - a.score);

  const topEnneagram = enneagramRanking[0].type;

  // Wing calculation (neighbors)
  const numType = parseInt(topEnneagram, 10);
  const leftWingNum = numType === 1 ? 9 : numType - 1;
  const rightWingNum = numType === 9 ? 1 : numType + 1;

  const leftWingStr = leftWingNum.toString() as EnneagramType;
  const rightWingStr = rightWingNum.toString() as EnneagramType;

  const wing = enneagram[leftWingStr] >= enneagram[rightWingStr] 
    ? `${topEnneagram}w${leftWingStr}` 
    : `${topEnneagram}w${rightWingStr}`;

  // Instinctual Stacking Order (sp, sx, so)
  const rankedInstincts = Object.entries(instincts)
    .sort((a, b) => b[1] - a[1])
    .map(entry => entry[0]);
  const instinctualStacking = `${rankedInstincts[0]}/${rankedInstincts[1]}`;

  // Tritype: highest score in Gut (8,9,1), Heart (2,3,4), Head (5,6,7)
  const gutCenter = ['8', '9', '1'] as EnneagramType[];
  const heartCenter = ['2', '3', '4'] as EnneagramType[];
  const headCenter = ['5', '6', '7'] as EnneagramType[];

  const bestGut = gutCenter.reduce((best, curr) => enneagram[curr] > enneagram[best] ? curr : best, '9');
  const bestHeart = heartCenter.reduce((best, curr) => enneagram[curr] > enneagram[best] ? curr : best, '3');
  const bestHead = headCenter.reduce((best, curr) => enneagram[curr] > enneagram[best] ? curr : best, '6');

  // Order the chosen types from highest overall score to lowest
  const tritypeArray = [bestGut, bestHeart, bestHead].sort((a, b) => enneagram[b] - enneagram[a]);
  const tritype = tritypeArray.join('');

  // 6. Big Five Calculation
  const bigFiveConfig: { [key in BigFiveTrait]: { max: number } } = {
    openness: { max: 12 }, // calculated according to maximum possible question triggers
    conscientiousness: { max: 12 },
    extraversion: { max: 12 },
    agreeableness: { max: 12 },
    neuroticism: { max: 12 }
  };

  const bfResult = {} as { [key in BigFiveTrait]: { score: number; level: 'Rendah' | 'Sedang' | 'Tinggi'; description: string } };

  Object.entries(bigFive).forEach(([trait, sum]) => {
    const tr = trait as BigFiveTrait;
    const maxPoss = bigFiveConfig[tr].max;
    // Map sum to percentages
    const percentageVal = Math.min(100, Math.round((sum / maxPoss) * 100));
    
    let level: 'Rendah' | 'Sedang' | 'Tinggi' = 'Sedang';
    if (percentageVal < 35) level = 'Rendah';
    else if (percentageVal > 70) level = 'Tinggi';

    let description = '';
    if (tr === 'openness') {
      description = level === 'Tinggi' 
        ? 'Kau memiliki rasa ingin tahu intelektual yang sangat membumbung tinggi, menyukai hal abstrak, seni eksperimental, serta terbuka pada cara pandang tidak umum.' 
        : level === 'Rendah' 
        ? 'Kau lebih menyukai kepraktisan konkret harian, bertindak aman berlandaskan fakta lapangan, serta menghindari teori abstrak yang belum terbukti.'
        : 'Kau menghargai inovasi baru secara berimbang sembari mempertahankan sisi kegunaan praktis di lapangan harian.';
    } else if (tr === 'conscientiousness') {
      description = level === 'Tinggi'
        ? 'Kau adalah sosok yang sangat disiplin, teratur, mematuhi jadwal harian, serta mementingkan akurasi rincian dokumen harian.'
        : level === 'Rendah'
        ? 'Kau bergerak secara fleksibel, menyukai spontanitas harian tanpa beban jadwal ketat, meskipun kadang melalaikan rincian administratif.'
        : 'Kau cukup teratur dalam menggarap kewajiban besar, sembari meluangkan ruang kelenturan adaptasi harian.';
    } else if (tr === 'extraversion') {
      description = level === 'Tinggi'
        ? 'Kau memulihkan energi batin dan mengumpulkan keceriaan hidup dengan berada di tengah interaksi kelompok sosial yang dinamis luar.'
        : level === 'Rendah'
        ? 'Kau memulihkan energi dengan menarik diri ke ruang damai sunyi harian harian, menyukai ketenangan privat yang bebas dari interaksi luar.'
        : 'Kau adalah seorang ambivert yang sanggup menikmati keriuhan sosial, sembari membutuhkan masa sunyi teratur untuk mengisi daya.';
    } else if (tr === 'agreeableness') {
      description = level === 'Tinggi'
        ? 'Kau sangat menghindari konflik interpersonal, mengutamakan keselamatan perasaan sesama, serta rukun penuh maaf tulus kepada rombongan.'
        : level === 'Rendah'
        ? 'Kau bersikap kritis lurus, berani membantah kebohongan demi kebenaran data, meskipun terkesan kurang ramah atau menuntut sekitar.'
        : 'Kau menimbang sirkulasi harmoni kelompok dengan jeli, siap bertindak tegas meletaKkan batas otonomi diri saat diperlukan.';
    } else if (tr === 'neuroticism') {
      description = level === 'Tinggi'
        ? 'Kau sangat peka mendeteksi potensi bahaya, rentan didera kecemasan samar batin, serta mengulang-ulang ingatan salah di kepala harian.'
        : level === 'Rendah'
        ? 'Kau berjiwa tenang tegar, tidak mudah tergoncang badai kritik eksternal, tidur malam dengan nyenyak tanpa rasa bersalah hambar.'
        : 'Kau merasakan riak emosional cemas yang wajar dalam batas darurat harian, sembari mampu memulihkan diri dengan cepat.';
    }

    bfResult[tr] = {
      score: percentageVal,
      level,
      description
    };
  });

  // 7. Temperament Calculations
  const rankedTemps = Object.entries(temperamentScores)
    .map(([name, score]) => ({ name: name as Temperament, score }))
    .sort((a, b) => b.score - a.score);

  const primaryTemp = rankedTemps[0].name;
  const secondaryTemp = rankedTemps[1].score > 0 ? rankedTemps[1].name : rankedTemps[0].name;

  // 8. Attitudinal Psyche ranking (konstruksi singkatan misalnya LVEF)
  const rankedPsyche = Object.entries(psyche)
    .sort((a, b) => b[1] - a[1])
    .map(entry => {
      const dim = entry[0] as PsycheDimension;
      if (dim === 'volition') return 'V';
      if (dim === 'emotion') return 'E';
      if (dim === 'logic') return 'L';
      return 'F'; // physics / fisik -> F
    });
  const attitudinalPsyche = rankedPsyche.join('');

  // 9. Moral Alignment Calculation
  let moralAlignment: MoralAlignment = 'True Neutral';
  const goodVsEvil = moral.good - moral.evil;
  const lawVsChaos = moral.lawful - moral.chaotic;

  let horizontal = 'Neutral';
  if (lawVsChaos >= 2) horizontal = 'Lawful';
  else if (lawVsChaos <= -2) horizontal = 'Chaotic';

  let vertical = 'Neutral';
  if (goodVsEvil >= 2) vertical = 'Good';
  else if (goodVsEvil <= -2) vertical = 'Evil';

  if (horizontal === 'Neutral' && vertical === 'Neutral') {
    moralAlignment = 'True Neutral';
  } else {
    moralAlignment = `${horizontal} ${vertical}` as MoralAlignment;
  }

  // 10. Stress and Bias Level Mapping
  // Our quesitons have max possible bias and stress values
  const biasPct = Math.min(100, Math.round((rawBias / 12) * 100)); // normalized against max 12
  const stressPct = Math.min(100, Math.round((rawStress / 12) * 100));

  const biasLevel = biasPct < 35 ? 'Rendah' : biasPct < 70 ? 'Sedang' : 'Tinggi';
  const stressLevel = stressPct < 35 ? 'Rendah' : stressPct < 70 ? 'Sedang' : 'Tinggi';

  const biasDescription = biasLevel === 'Tinggi'
    ? 'Hasil mengindikasikan kecenderungan memilih jawaban yang mencerminkan "diri ideal" atau moralitas sempurna. Hasil batinmu disarankan disikapi secara mawas diri.'
    : biasLevel === 'Sedang'
    ? 'Jawaban Anda berimbang antara pengakuan kelemahan jasmani harian dengan pemenuhan disiplin moral luhur.'
    : 'Anda menjawab dengan kejujuran batin autentik yang luar biasa mendalam, berani mengakui keterbatasan, kekecewaan, serta cela kemanusiaan diri.';

  const stressDescription = stressLevel === 'Tinggi'
    ? 'Dukungan data membaca akumulasi ketegangan saraf jasmani yang tinggi akhir-akhir ini. Stres pekat ini rentan memicu grip inferior di mana sifat rapuhmu meluap liar.'
    : stressLevel === 'Sedang'
    ? 'Anda mengalami beban penat harian harian yang wajar, tidak sampai melumpuhkan kestabilan batin secara kronis.'
    : 'Kondisi saraf harian Anda relaks dan tenang; batin berada dalam kejernihan penuh untuk menimbang keputusan besar.';

  // Assemble Profiles Strengths, Weaknesses, and Growth Advice
  // In Indonesian as requested
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const growthAdvice: string[] = [];

  // Add traits from top MBTI and Enneagram
  if (topMBTI === 'INTJ') {
    strengths.push("Analisis strategis jangka panjang yang mendalam.", "Kemandirian berpikir tinggi.");
    weaknesses.push("Cenderung dingin atau menyendiri saat lelah.", "Melalaikan detail fisik lingkungan harian.");
    growthAdvice.push("Gunakan logikamu untuk mulai membangun komitmen jangka panjang.", "Luangkan waktu berkebun atau melangkah menyentuh bumi.");
  } else if (topMBTI === 'INFJ') {
    strengths.push("Sangat peka terhadap dinamika perasaan orang lain.", "idealisme luhur membimbing sesama.");
    weaknesses.push("Mudah menyerap kelelahan emosional orang sekitar.", "Menyimpan duka sendirian.");
    growthAdvice.push("Tarik batas tegas antara duka sesama dengan emosimu sendiri.", "Suarakan apa yang kau butuhkan secara tertulis mendalam.");
  } else if (topMBTI === 'INTP') {
    strengths.push("Analisis kritis teoretis luar biasa presisi.", "Akurasi penalaran objektif.");
    weaknesses.push("Terlalu lama menganalisis hingga lupa eksekusi harian.", "Canggung di hadapan tangisan.");
    growthAdvice.push("Batasi waktu berpikirmu dan cetak langkah konkret kasar darurat.", "Hargai emosi sosial sebagai variabel kehidupan.");
  } else if (topMBTI === 'INFP') {
    strengths.push("Integritas kompas moral batin yang autentik.", "Imajinasi rasa yang kaya.");
    weaknesses.push("Mudah tersinggung secara pribadi atas pendapat logis.", "Menghindari pertengkaran dengan berdiam diri.");
    growthAdvice.push("Pisahkan masukan pekerjaan dari harga diri manusiawimu.", "Selesaikan tugas praktis kecil harian sesegera mungkin.");
  } else {
    strengths.push("Kemampuan adaptasi yang lincah.", "Kesetiaan jangka panjang pada teman.");
    weaknesses.push("Kadang menunda-nunda keputusan administrasi.", "Menghindari perselisihan terbuka terlalu lama.");
    growthAdvice.push("Disiplinkan diri menyusun skala prioritas harian.", "Sampaikan keluhan secara tenang sebelum mengkristal.");
  }

  return {
    topMBTI,
    confidence,
    functionRanking: rankedFunctions,
    mbtiMatches: mbtiMatches.slice(0, 3),
    topEnneagram,
    wing,
    instinctualStacking,
    tritype,
    enneagramRanking,
    bigFive: bfResult,
    temperament: {
      primary: primaryTemp,
      secondary: secondaryTemp,
      scores: temperamentScores
    },
    socionics: SOCIAL_SOCIONICS_MAP[topMBTI],
    attitudinalPsyche,
    moralAlignment,
    stressLevel,
    biasLevel,
    biasDescription,
    stressDescription,
    evidences,
    strengths,
    weaknesses,
    growthAdvice
  };
}
