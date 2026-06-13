# Tes Kepribadian Mendalam

Aplikasi psikometrik terlengkap dan serius berbasis **React + TypeScript + Vite** untuk mengukur tatanan tipologi kepribadian manusia secara holistik dan mendalam.

## Sistem Tipologi yang Diukur
1. **MBTI (Cognitive Functions)**: Menghitung peringkat kognitif (Ni, Ne, Si, Se, Fi, Fe, Ti, Te) dan mencocokkannya ke dalam 16 stack teoretis menggunakan pembobotan tingkat fungsional (Dominant: 4, Auxiliary: 3, Tertiary: 2, Inferior: 1).
2. **Enneagram & Wing**: Menemukan tipe batiniah dasar beserta wing terdekat (misal: 4w5 atau 5w6).
3. **Instinctual Stacking**: Memetakan urutan energi insting (Self-Preservation `sp`, Intimate `sx`, Social `so`).
4. **Tritype**: Mencari perwakilan tipe terkuat pada masing-masing pusat kecerdasan: Gut (8,9,1), Heart (2,3,4), dan Head (5,6,7).
5. **Big Five Model (OCEAN)**: Mengukur Openness, Conscientiousness, Extraversion, Agreeableness, dan Neuroticism secara persentase global.
6. **Temperamen**: Galenus core temper dari Melankolis, Phlegmatis, Koleris, dan Sanguinis.
7. **Socionics**: Mengidentifikasi representasi sosiologis relasi (ILI, IEI, LII, dll).
8. **Attitudinal Psyche**: Menilai urutan Psychosophy (Logic, Emotion, Volition, Physics).
9. **Moral Alignment**: Klasifikasi keadilan moral (dari Lawful Good hingga Chaotic Evil).

## Struktur File
* `/src/types.ts`: TypeScript interfaces dan type maps.
* `/src/questions.ts`: 90 pertanyaan adegan situasi dengan bobot numerik komprehensif.
* `/src/scoring/calculateResults.ts`: Algoritma perhitungan matematis psikometri.
* `/src/scoring/mbtiStacks.ts`: Konfigurasi cognitive stack 16 tipe MBTI.
* `/src/data/descriptions.ts`: Diksi penjelasan tipe dan kamus besar Indonesian.
* `/src/components/StartScreen.tsx`: Layar pembuka, catatan etis, panduan pengenalan jujur.
* `/src/components/QuizScreen.tsx`: Layar interaksi kuesioner dengan progress bar, back & skip.
* `/src/components/ResultScreen.tsx`: Dashboard ringkasan profil, grafik progress bar kognitif, sirkulasi bias.

## Pengembangan Lokal
```bash
npm install
npm run dev
```
Buka `http://localhost:3000` di peramban internet Anda.
