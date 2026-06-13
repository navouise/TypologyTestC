/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Question } from './types';

export const QUESTIONS: Question[] = [
  // COGNITIVE FUNCTIONS (q001 - q024)
  {
    id: "q001",
    target: "Ni vs Ne",
    contextType: "Sendiri",
    memoryAnchor: "Membayangkan masa depan ketika bersantai sendirian",
    pressureType: "Ketidakpastian arah hidup",
    text: "Saat sedang sendirian melamun tanpa gawai, bagaimanakah cara pikiranmu bergerak membayangkan masa depan?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Pikiranku memadat ke satu titik sasaran utama; samar-samar aku yakin ke mana hidupku akan mengarah secara keseluruhan.",
        primarySignal: "Ni",
        antiTieSignal: "Ni-high",
        interpretationTag: "Visi masa depan mengerucut pada satu tema makro tunggal.",
        evidenceText: "Mengejar visi tunggal masa depan yang terpadu.",
        scores: {
          functions: { Ni: 3, Ne: 0 },
          enneagram: { "5": 1, "1": 1 },
          psyche: { volition: 1 }
        }
      },
      {
        text: "Pikiranku melompat lincah ke berbagai alternatif menarik; melahirkan banyak skenario baru yang saling bercabang.",
        primarySignal: "Ne",
        antiTieSignal: "Ne-high",
        interpretationTag: "Eksplorasi berbagai peluang alternatif secara bercabang.",
        evidenceText: "Mengeksplorasi berbagai cabang alternatif konseptual.",
        scores: {
          functions: { Ne: 3, Ni: 0 },
          enneagram: { "7": 2 },
          bigFive: { openness: 2 }
        }
      }
    ]
  },
  {
    id: "q002",
    target: "Si vs Se",
    contextType: "Pekerjaan",
    memoryAnchor: "Menghadapi perubahan tata letak ruangan atau alat kerja",
    pressureType: "Kecemasan terhadap perubahan fisik",
    text: "Ketika kau melangkah masuk ke ruangan kerja yang baru saja ditata ulang sepenuhnya, apa reaksi pertamamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku segera memperhatikan barang-barang kecil lama yang tidak berada di posisinya atau mendadak hilang; rasanya canggung tidur atau bekerja di sana.",
        primarySignal: "Si",
        antiTieSignal: "Si-high",
        interpretationTag: "Keterikatan kuat pada kenyamanan fisik masa lalu dan detail lampau.",
        evidenceText: "Mengingat dengan baik tata letak dan kenyamanan fisik masa lalu.",
        scores: {
          functions: { Si: 3, Se: 0 },
          enneagram: { "6": 1, "9": 1 }
        }
      },
      {
        text: "Aku segera bereaksi menikmati suasana baru; langsung berniat menyentuh barang atau melihat pemandangan luar tanpa terjebak bayang-bayang masa lalu.",
        primarySignal: "Se",
        antiTieSignal: "Se-high",
        interpretationTag: "Adaptasi sensorik instan terhadap lingkungan baru.",
        evidenceText: "Merespons keadaan fisik sekitar secara langsung dan adaptif.",
        scores: {
          functions: { Se: 3, Si: 0 },
          enneagram: { "7": 1, "8": 1 }
        }
      }
    ]
  },
  {
    id: "q003",
    target: "Fi vs Fe",
    contextType: "Relasi",
    memoryAnchor: "Mendengar teman menyembunyikan kekecewaan di depan rombongan",
    pressureType: "Pilihan antara harmoni sosial versus keaslian rasa",
    text: "Ketika seorang teman tersenyum tegar di depan rombongan padahal kau tahu dia baru saja terluka, apa tindakan spontanmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku ikut menjaga wajah cerianya di depan kelompok untuk menyelamatkan mukanya; membantunya mengalirkan obrolan agar terasa damai.",
        primarySignal: "Fe",
        antiTieSignal: "Fe-high",
        interpretationTag: "Menjaga keharmonisan suasana sosial luar demi kenyamanan kelompok.",
        evidenceText: "Mengutamakan keselarasan emosional lingkungan luar.",
        scores: {
          functions: { Fe: 3, Fi: 0 },
          enneagram: { "2": 2, "9": 1 }
        }
      },
      {
        text: "Aku merasa canggung bersikap pura-pura di sana; aku memilih menatapnya teduh dari jauh atau menariknya ke luar ruangan untuk memberi ruang jujur.",
        primarySignal: "Fi",
        antiTieSignal: "Fi-high",
        interpretationTag: "Mencari keautentikan rasa secara tertutup dan menolak kepura-puraan.",
        evidenceText: "Mencari ketulusan emosional terdalam tanpa kepalsuan.",
        scores: {
          functions: { Fi: 3, Fe: 0 },
          enneagram: { "4": 2 }
        }
      }
    ]
  },
  {
    id: "q004",
    target: "Ti vs Te",
    contextType: "Pekerjaan",
    memoryAnchor: "Mempelajari instruksi kerja yang diberikan oleh atasan",
    pressureType: "Tekanan efisiensi versus rasa ingin paham sedalamnya",
    text: "Saat diberi tugas menyelesaikan masalah, manakah rute kerja yang paling memuaskan rasa ingin tahumu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Mendekonstruksi masalah dari prinsip paling dasar secara mandiri sampai aku paham penuh mengapa cara ini bekerja, biarpun butuh waktu lebih lama.",
        primarySignal: "Ti",
        antiTieSignal: "Ti-high",
        interpretationTag: "Membongkar sistem berpikir mandiri demi kebenaran logika mendalam.",
        evidenceText: "Menganalisis keteraturan logis batin secara tajam dan mandiri.",
        scores: {
          functions: { Ti: 3, Te: 0 },
          enneagram: { "5": 2 },
          psyche: { logic: 2 }
        }
      },
      {
        text: "Mencari metode praktis yang sudah terbukti mendatangkan hasil tercepat; menyusun langkah kerja taktis agar tugas selesai tanpa bertele-tele.",
        primarySignal: "Te",
        antiTieSignal: "Te-high",
        interpretationTag: "Mengatur langkah taktis luar demi efisiensi nyata.",
        evidenceText: "Menggunakan logika objektif yang terstandar demi hasil nyata.",
        scores: {
          functions: { Te: 3, Ti: 0 },
          enneagram: { "3": 1, "8": 1 },
          psyche: { volition: 1 }
        }
      }
    ]
  },
  {
    id: "q005",
    target: "Ni vs Ne",
    contextType: "Pekerjaan",
    memoryAnchor: "Tiba-tiba diberi rencana darurat oleh atasan",
    pressureType: "Kebingungan konseptual",
    text: "Ketika rencana proyek dibongkar tiba-tiba secara mendasar, bagaimana kepalamu menyikapi ketiadaan panduan baru?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku segera fokus memilah satu konsep inti dari perubahan itu guna meyakini ke mana arah akhir proyek ini kelak.",
        primarySignal: "Ni",
        antiTieSignal: "Ni-high",
        interpretationTag: "Mencari satu kesimpulan makro arah akhir dari perubahan.",
        evidenceText: "Mengarahkan pikiran pada satu arah visi terpusat.",
        scores: {
          functions: { Ni: 3, Ne: 0 },
          enneagram: { "5": 1 }
        }
      },
      {
        text: "Aku langsung mengusulkan lima jalur alternatif pengganti yang bisa dicoba tanpa perlu menunggu konsep tunggal disahkan.",
        primarySignal: "Ne",
        antiTieSignal: "Ne-high",
        interpretationTag: "Membuka banyak kemungkinan skenario alternatif.",
        evidenceText: "Melihat peluang-peluang bercabang dari situasi baru.",
        scores: {
          functions: { Ne: 3, Ni: 0 },
          enneagram: { "7": 2 },
          bigFive: { openness: 1 }
        }
      }
    ]
  },
  {
    id: "q006",
    target: "Si vs Se",
    contextType: "Relasi",
    memoryAnchor: "Menceritakan kembali kenangan liburan atau kumpul bersama",
    text: "Saat mengenang peristiwa reuni atau kumpul bersama tahun lalu, apa yang paling melekat secara alami dalam ingatanmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Suasana nyaman yang persis kurasakan, detail makanan yang disajikan, serta perubahan wajah teman dibanding kumpul terakhir kalinya.",
        primarySignal: "Si",
        antiTieSignal: "Si-high",
        interpretationTag: "Penyimpanan data fisik masa lalu yang kaya akan nuansa.",
        evidenceText: "Menyimpan rekaman kenangan fisik dan sensorik masalalu secara rapi.",
        scores: {
          functions: { Si: 3, Se: 0 },
          enneagram: { "6": 1 }
        }
      },
      {
        text: "Hentakan tawa saat itu, aktivitas seru yang kami lakukan bersama secara spontan, serta betapa hidup terasa nyata hari itu.",
        primarySignal: "Se",
        antiTieSignal: "Se-high",
        interpretationTag: "Pengalaman fisik masa kini yang penuh dinamika sensorik harian.",
        evidenceText: "Menikmati dinamika sensorik fisik dari interaksi momen tersebut.",
        scores: {
          functions: { Se: 3, Si: 0 },
          enneagram: { "7": 1, "8": 1 }
        }
      }
    ]
  },
  {
    id: "q007",
    target: "Fi vs Fe",
    contextType: "Relasi",
    memoryAnchor: "Mengalami perbedaan selera seni atau selera prinsip dengan rombongan",
    text: "Ketika seluruh orang di kelompokmu memuji selera musik atau pilihan moral yang sebenarnya bertentangan dengan kata hatimu, apa reaksimu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku memilih bertutup mulut atau tersenyum pelan agar tidak memicu ketegangan yang tidak perlu di antara kami.",
        primarySignal: "Fe",
        antiTieSignal: "Fe-high",
        interpretationTag: "Meredam perselisihan pendapat demi merawat rasa aman kelompok.",
        evidenceText: "Mendahulukan harmoni emosional permukaaan di hadapan khalayak.",
        scores: {
          functions: { Fe: 3, Fi: 0 },
          enneagram: { "9": 2 }
        }
      },
      {
        text: "Aku menyuarakan perbedaan seleraku secara terus terang tanpa harus cemas dinilai berbeda, karena berpura-pura sejalan terasa menyiksa batin.",
        primarySignal: "Fi",
        antiTieSignal: "Fi-high",
        interpretationTag: "Mengekspresikan jati diri yang autentik terlepas dari tuntutan lingkungan.",
        evidenceText: "Memegang teguh kebenaran batin subjektif personal.",
        scores: {
          functions: { Fi: 3, Fe: 0 },
          enneagram: { "4": 2 }
        }
      }
    ]
  },
  {
    id: "q008",
    target: "Ti vs Te",
    contextType: "Kelompok",
    memoryAnchor: "Menilai kelayakan dari sebuah penjelasan proyek kelompok",
    text: "Saat menilai sebuah tulisan atau penjelasan proyek, bagian manakah yang pertama kali kau periksa?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Keeleganan alur penalarannya; apakah argumennya benar-benar bebas dari cacat logika dari awal hingga akhir.",
        primarySignal: "Ti",
        antiTieSignal: "Ti-high",
        interpretationTag: "Mencari konsistensi nalar logis batiniah yang presisi.",
        evidenceText: "Memeriksa akurasi struktur pemikiran secara mendalam.",
        scores: {
          functions: { Ti: 3, Te: 0 },
          enneagram: { "5": 2 }
        }
      },
      {
        text: "Kecocokan dengan bukti lapangan; apakah konsep tersebut memiliki angka keluaran taktis dan dapat segera dijalankan.",
        primarySignal: "Te",
        antiTieSignal: "Te-high",
        interpretationTag: "Menuntut bukti empiris luar dan kepraktisan rencana.",
        evidenceText: "Menilai kelayakan dari sisi kegunaan praktis eksternal.",
        scores: {
          functions: { Te: 3, Ti: 0 },
          enneagram: { "3": 1, "1": 1 }
        }
      }
    ]
  },
  {
    id: "q009",
    target: "Ni vs Ne",
    contextType: "Sendiri",
    memoryAnchor: "Menyelesaikan tumpukan masalah hidup yang tidak berujung",
    text: "Ketika masalah hidup datang bertubi-tubi tanpa solusi yang instan, bagaimana cara kepalamu meresponsnya secara alami?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku menarik diri dan merenung sampai menemukan satu pola besar akar dari semua kekacauan ini.",
        primarySignal: "Ni",
        antiTieSignal: "Ni-high",
        interpretationTag: "Mendeteksi esensi akar masalah utama untuk masa depan.",
        evidenceText: "Mencari akar penyebab batiniah dalam satu kesimpulan tunggal.",
        scores: {
          functions: { Ni: 3, Ne: 0 },
          enneagram: { "5": 1, "4": 1 }
        }
      },
      {
        text: "Aku mengobrol atau berselancar mencari berbagai macam cara baru untuk mengalihkan pikiran sembari mencari celah kemungkinan acak.",
        primarySignal: "Ne",
        antiTieSignal: "Ne-high",
        interpretationTag: "Membuka keran eksplorasi ide luaran guna menemukan inspirasi tak terduga.",
        evidenceText: "Menjelajahi aneka sudut alternatif luar.",
        scores: {
          functions: { Ne: 3, Ni: 0 },
          enneagram: { "7": 2 }
        }
      }
    ]
  },
  {
    id: "q010",
    target: "Si vs Se",
    contextType: "Sendiri",
    memoryAnchor: "Merasakan tubuh saat didera kelelahan kronis",
    text: "Ketika tubuhmu merasa sangat lelah batin setelah berminggu-minggu beraktivitas berat, apa dorongan pertama yang kaulakukan?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku beristirahat di rumah dengan selimut lama kesayanganku, minum air hangat, memastikan pola makan kembali teratur seperti semula.",
        primarySignal: "Si",
        antiTieSignal: "Si-high",
        interpretationTag: "Merawat keseimbangan fisik internal lewat memori kenyamanan.",
        evidenceText: "Merawat stabilitas sensorik fisik diri secara berulang.",
        scores: {
          functions: { Si: 3, Se: 0 },
          enneagram: { "9": 1, "6": 1 }
        }
      },
      {
        text: "Aku memesan makanan pedas yang belum pernah kucicipi, berolahraga kencang, melakukan pelarian fisik di luar ruangan.",
        primarySignal: "Se",
        antiTieSignal: "Se-high",
        interpretationTag: "Mencari petualangan fisik yang segar untuk membangunkan kembali pencerapan sensoris.",
        evidenceText: "Menyerap stimulus fisik luar yang dinamis secara langsung.",
        scores: {
          functions: { Se: 3, Si: 0 },
          enneagram: { "7": 1, "8": 1 }
        }
      }
    ]
  },
  {
    id: "q011",
    target: "Fi vs Fe",
    contextType: "Relasi",
    memoryAnchor: "Mengkritik tindakan curang dari teman dekat sendiri",
    text: "Bila teman dekatmu melakukan kecurangan demi lolos ujian atau mencapai target kantor, apa yang bergejolak di batinmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Hatiku menolak keras tindakannya; rasa hormatku runtuh seketika karena ia melanggar kompas moral kejujuran yang kuyakini benar.",
        primarySignal: "Fi",
        antiTieSignal: "Fi-high",
        interpretationTag: "Kompromi integritas pribadi hancur demi kebenaran batin subjektif.",
        evidenceText: "Mengevaluasi moralitas dari kemandirian sikap batin moral.",
        scores: {
          functions: { Fi: 3, Fe: 0 },
          enneagram: { "4": 1, "1": 1 }
        }
      },
      {
        text: "Aku memikirkan nasib masa depannya dan tim jika ia tertangkap; aku segera memperingatitnya agar tidak merusak nama baik serta masa depan kami bersama.",
        primarySignal: "Fe",
        antiTieSignal: "Fe-high",
        interpretationTag: "Melindungi keselamatan hubungan kelompok dan keteraturan sosial luar.",
        evidenceText: "Mengelola dampak moralitas terhadap kenyamanan kelompok luar.",
        scores: {
          functions: { Fe: 3, Fi: 0 },
          enneagram: { "2": 1, "6": 1 }
        }
      }
    ]
  },
  {
    id: "q012",
    target: "Ti vs Te",
    contextType: "Sistem",
    memoryAnchor: "Merakit perabotan rumah tangga atau membetulkan barang rusak",
    text: "Ketika merakit peralatan baru yang rumit secara mandiri, manakah gaya pengerjaan yang paling mendeskripsikan dirimu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Membaca buku panduan resmi lembar demi lembar dengan tertib sebelum memegang obeng; mengikuti panduan resmi demi efisiensi hasil.",
        primarySignal: "Te",
        antiTieSignal: "Te-high",
        interpretationTag: "Kepatuhan pada panduan efisiensi objektif luar yang baku.",
        evidenceText: "Menggunakan nalar data standar eksternal yang terukur.",
        scores: {
          functions: { Te: 3, Ti: 0 },
          enneagram: { "1": 1, "3": 1 }
        }
      },
      {
        text: "Langsung mencocokkan suku cadang di kepalaku, mencoba merakitnya menurut nalarku terlebih dahulu; baru melihat panduan jika ada yang buntu.",
        primarySignal: "Ti",
        antiTieSignal: "Ti-high",
        interpretationTag: "Mendesain alur konstruksi dari pemahaman logika internal sendiri.",
        evidenceText: "Merancang pemecahan masalah mandiri lewat korelasi nalar batin.",
        scores: {
          functions: { Ti: 3, Te: 0 },
          enneagram: { "5": 1 }
        }
      }
    ]
  },
  {
    id: "q013",
    target: "Ni vs Ne",
    contextType: "Buku",
    memoryAnchor: "Membaca novel filosofis atau menonton tayangan misteri",
    text: "Saat menonton sebuah tontonan misteri yang penuh dengan plot-twist, apa aktivitas kepalamu yang paling menonjol?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku sibuk menebak-nebak sepuluh kemungkinan motif mencurigakan yang semuanya terasa sah untuk dicurigai.",
        primarySignal: "Ne",
        antiTieSignal: "Ne-high",
        interpretationTag: "Asosiasi peluang gagasan yang tersebar luas.",
        scores: { functions: { Ne: 3 } }
      },
      {
        text: "Aku diam mencerapi suasana dan secara tiba-tiba meyakini satu sosok penjahat sesungguhnya, berlandaskan radar intuitif batin.",
        primarySignal: "Ni",
        antiTieSignal: "Ni-high",
        interpretationTag: "Pemadatan kesimpulan melalui pengamatan tersirat tunggal.",
        scores: { functions: { Ni: 3 } }
      }
    ]
  },
  {
    id: "q014",
    target: "Si vs Se",
    contextType: "Fisik",
    memoryAnchor: "Menikmati malam minggu di pusat keramaian kota",
    text: "Ketika diajak berada di tengah keramaian acara konser musik luar ruangan yang riuh rendah, apa reaksi tubuhmu secara umum?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku segera merasa kewalahan secara sensoris; suara kencang, debu, dan himpitan fisik langsung menguras baterai ketenangan harian milikku.",
        primarySignal: "Si",
        antiTieSignal: "Si-high",
        interpretationTag: "Kepekaan sensoris internal yang menolak kebisingan luar berlebih.",
        scores: { functions: { Si: 3 }, enneagram: { "9": 1 } }
      },
      {
        text: "Aku menyatu dengan aliran ketukan musik, sorot lampu, serta terpompa menyerap ketegangan fisik sekitar dengan gembira.",
        primarySignal: "Se",
        antiTieSignal: "Se-high",
        interpretationTag: "Penyatuan sensoris fisik dengan lingkungan yang dinamis.",
        scores: { functions: { Se: 3 }, enneagram: { "7": 1 } }
      }
    ]
  },
  {
    id: "q015",
    target: "Fi vs Fe",
    contextType: "Relasi",
    memoryAnchor: "Mengasuh kesedihan seorang rekan yang gagal ujian ujian",
    text: "Saat mengasuh duka seorang rekan yang sedang menangis tersedu-sedu karena kegagalan besar, apa yang secara alami kaulakukan?",
    reminder: "Pilih yang paling sering terjadi, bukan/bukan sasaran ideal.",
    options: [
      {
        text: "Aku segera menyesuaikan nada suaraku, merangkul bahunya, mengucapkan kata-kata penenang rasa sedih agar ia merasa dilindungi kelompok.",
        primarySignal: "Fe",
        antiTieSignal: "Fe-high",
        interpretationTag: "Mengatur respons emosional luar agar selaras demi melindungi objek.",
        scores: { functions: { Fe: 3 }, enneagram: { "2": 2 } }
      },
      {
        text: "Aku hanya duduk diam di sisinya, menjaga keheningan tulus, membiarkannya menangis sepuasnya tanpa paksaan hiburan kalimat palsu.",
        primarySignal: "Fi",
        antiTieSignal: "Fi-high",
        interpretationTag: "Membagi empati tulus dari kedalaman rasa personal yang sunyi.",
        scores: { functions: { Fi: 3 }, enneagram: { "4": 1 } }
      }
    ]
  },
  {
    id: "q016",
    target: "Ti vs Te",
    contextType: "Pekerjaan",
    memoryAnchor: "Memimpin pembagian tugas dalam tim yang kacau",
    text: "Ketika tugas kelompok terasa carut-marut tanpa kepemimpinan, kepalamu berputar ke arah mana terlebih dahulu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Bagaimana cara merobek hambatan komunikasi ini; membagi sisa tugas menjadi tabel objektif dengan sasaran waktu harian yang transparan.",
        primarySignal: "Te",
        antiTieSignal: "Te-high",
        interpretationTag: "Penataan langkah taktis taktis operasional demi hasil terukur.",
        scores: { functions: { Te: 3 }, enneagram: { "8": 1, "3": 1 } }
      },
      {
        text: "Bagaimana seluruh kekacauan ini bermula; aku ingin mendalami kesalahan konsep dasar berpikir tim sebelum buru-buru membagi tugas tertulis.",
        primarySignal: "Ti",
        antiTieSignal: "Ti-high",
        interpretationTag: "Penelusuran cacat penalaran sistem secara mendalam keliru.",
        scores: { functions: { Ti: 3 } }
      }
    ]
  },
  {
    id: "q017",
    target: "Ni vs Ne",
    contextType: "Sendiri",
    memoryAnchor: "Mencari inspirasi baru dari sebuah gambar abstrak",
    text: "Saat memandang satu lukisan abstrak yang sangat samar maknanya di museum seni, bagaimana caramu memaknainya?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku merasa lukisan itu memiliki ratusan pesan bercabang yang semuanya menarik untuk diperdebatkan tafsirnya.",
        primarySignal: "Ne",
        antiTieSignal: "Ne-high",
        scores: { functions: { Ne: 3 } }
      },
      {
        text: "Aku memejamkan mata dan membiarkan satu impresi batin mendalam merangkum seluruh jiwa lukisan itu ke dalam satu makna tersirat.",
        primarySignal: "Ni",
        antiTieSignal: "Ni-high",
        scores: { functions: { Ni: 3 } }
      }
    ]
  },
  {
    id: "q018",
    target: "Si vs Se",
    contextType: "Luar",
    memoryAnchor: "Merasakan sensasi alam saat berjalan di hutan atau taman kota",
    text: "Ketika kausedang berjalan kaki di sela deretan pohon rindang di taman kota, apa yang paling dirasakan oleh matamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku menikmati langsung hembusan angin menerpa dahi, gesekan daun kering di bawah sepatu, kilau kemilau matahari yang menembus dahan.",
        primarySignal: "Se",
        antiTieSignal: "Se-high",
        scores: { functions: { Se: 3 } }
      },
      {
        text: "Kejadian ini membangkitkan memoriku bertahun-tahun lalu saat pernah berlibur di kampung halaman bersama keluarga lama.",
        primarySignal: "Si",
        antiTieSignal: "Si-high",
        scores: { functions: { Si: 3 } }
      }
    ]
  },
  {
    id: "q019",
    target: "Fi vs Fe",
    contextType: "Relasi",
    memoryAnchor: "Menghadapi perselisihan sepele dalam obrolan keluarga",
    text: "Jika dalam obrolan meja makan keluarga tercinta ada paman yang menyuarakan sindiran politik yang menurutmu salah besar, apa yang kaulakukan?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku menyuarakan bantahan logis dan sikap batinku dengan jujur agar tidak membiarkan sebuah kebohongan dianggap benar secara paksa.",
        primarySignal: "Fi",
        antiTieSignal: "Fi-high",
        scores: { functions: { Fi: 3 }, moral: { chaotic: 1 } }
      },
      {
        text: "Aku menelan bulat-bulat ketidaksetujuanku, buru-buru mengalihkan topik pembicaraan ke arah makanan agar kedamaian makan malam tidak hancur lebur.",
        primarySignal: "Fe",
        antiTieSignal: "Fe-high",
        scores: { functions: { Fe: 3 }, enneagram: { "9": 2 }, moral: { lawful: 1 } }
      }
    ]
  },
  {
    id: "q020",
    target: "Ti vs Te",
    contextType: "Pekerjaan",
    memoryAnchor: "Mendesain aturan main dalam permainan kelompok",
    text: "Bila kauditunjuk merancang jalannya perlombaan kecil di lingkungan tempat tinggalmu, apa tujuan utamamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Merancang rangkaian aturan main yang adil, efisien waktu, terdokumentasi rapi, serta mudah diawasi tanpa bias juri.",
        primarySignal: "Te",
        antiTieSignal: "Te-high",
        scores: { functions: { Te: 3 } }
      },
      {
        text: "Menyusun keseimbangan mekanisme permainannya agar terasa cerdas secara matematika serta memuaskan akal sehat dalam menyusun siasat.",
        primarySignal: "Ti",
        antiTieSignal: "Ti-high",
        scores: { functions: { Ti: 3 } }
      }
    ]
  },
  {
    id: "q021",
    target: "Dominant vs Inferior Stress",
    contextType: "Sendiri",
    memoryAnchor: "Cara bertindak saat seluruh rencanamu gagal total",
    text: "Saat seluruh rencanamu mengalami kegagalan fatal secara bersamaan, perilaku tidak sehat manakah yang paling sering menguasai tubuhmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku mendadak terperangkap dalam kepanikan sensoris; berbelanja barang acak yang tidak perlu, makan berlebih, atau berolahraga ekstrem (stres Se).",
        primarySignal: "Se-inferior",
        antiTieSignal: "Ni-dominant-under-stress",
        scores: { functions: { Se: 2, Ni: -1 }, stress: 3 }
      },
      {
        text: "Aku mendadak terobsesi menyusun ulang jadwal harian, membersihkan debu lantai berkali-kali, atau meributkan data harian sepele (stres Si).",
        primarySignal: "Si-inferior",
        antiTieSignal: "Ne-dominant-under-stress",
        scores: { functions: { Si: 2, Ne: -1 }, stress: 3 }
      },
      {
        text: "Aku tenggelam dalam amarah taktis dingin; menuduh orang lain tidak becus bekerja, meluncurkan kritik kasar tanpa ampun terhadap siapa pun (stres Te).",
        primarySignal: "Te-inferior",
        antiTieSignal: "Fi-dominant-under-stress",
        scores: { functions: { Te: 2, Fi: -1 }, stress: 3 }
      },
      {
        text: "Aku tersedu-sedu mengasihani kelapangan nasibku; meratapi bahwa seluruh dunia membenciku dan merasa tidak memiliki tempat tulus (stres Fe).",
        primarySignal: "Fe-inferior",
        antiTieSignal: "Ti-dominant-under-stress",
        scores: { functions: { Fe: 2, Ti: -1 }, stress: 3 }
      }
    ]
  },
  {
    id: "q022",
    target: "Ni vs Si (Persepsi Introverted)",
    contextType: "Buku",
    memoryAnchor: "Menghadapi instruksi baru",
    text: "Jika kau harus mempelajari sesuatu yang baru, bagaimana caramu merasa nyaman meletakkan ingatan dasar?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Menghubungkan pola baru tersebut dengan konsep abstrak filosofis yang sudah lama kuendapkan di dalam kepala.",
        primarySignal: "Ni",
        antiTieSignal: "Ni-high",
        scores: { functions: { Ni: 3, Si: 0 } }
      },
      {
        text: "Mendengarkan contoh kasus nyata, menyusun catatan kronologis sejarah, serta memegang contoh fisik nyatanya.",
        primarySignal: "Si",
        antiTieSignal: "Si-high",
        scores: { functions: { Si: 3, Ni: 0 } }
      }
    ]
  },
  {
    id: "q023",
    target: "Ne vs Se (Persepsi Extraverted)",
    contextType: "Luar",
    memoryAnchor: "Melangkah masuk ke jalanan kota asing yang belum dipetakan",
    text: "Saat tiba di kota asing yang belum pernah kau kunjungi, rute manakah yang paling mendebarkan rasa ingin tahumu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Berjalan kaki tanpa arah, menyantap jajanan kaki lima pinggir jalan, membiarkan tubuhku terserap oleh aroma fisik kota asing itu.",
        primarySignal: "Se",
        antiTieSignal: "Se-high",
        scores: { functions: { Se: 3, Ne: 1 } }
      },
      {
        text: "Membayangkan sejarah kota tersebut, mengamati arsitektur unik sembari mendiskusikan kemungkinan masa depannya bersama seorang teman.",
        primarySignal: "Ne",
        antiTieSignal: "Ne-high",
        scores: { functions: { Ne: 3, Se: 1 } }
      }
    ]
  },
  {
    id: "q024",
    target: "Fi vs Ti (Nalar Introverted)",
    contextType: "Sendiri",
    memoryAnchor: "Memilih jalan hidup mandiri",
    text: "Manakah jangkar utama yang paling kau pertahankan mati-matian saat mengambil keputusan prinsip hidup?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Integritas moral batinku; aku harus yakin tindakan ini jujur sesuai keyakinan rasaku walau semua orang mengecamku salah.",
        primarySignal: "Fi",
        antiTieSignal: "Fi-high",
        scores: { functions: { Fi: 3, Ti: 0 }, enneagram: { "4": 1 } }
      },
      {
        text: "Akurasi logis batinku; keputusan tersebut harus masuk akal secara matematika pikiran mandiriku, lepas dari bumbu perasaan emosional.",
        primarySignal: "Ti",
        antiTieSignal: "Ti-high",
        scores: { functions: { Ti: 3, Fi: 0 }, enneagram: { "5": 1 } }
      }
    ]
  },

  // COGNITIVE TIE BREAKERS & INTER-CROSSED PATTERNS (q025 - q036)
  {
    id: "q025",
    target: "INFJ vs INFP",
    tieBreakerFor: ["INFJ", "INFP"],
    contextType: "Relasi",
    memoryAnchor: "Mendengar rahasia buruk dari sahabat dekat",
    pressureType: "Antara empati murni versus tanggung jawab sosial",
    text: "Jika sahabat dekatmu mendatangi rumahmu di malam hari menceritakan bahwa dia baru saja melakukan kesalahan moral fatal secara rahasia, bagaimana cara jiwamu merespons kabar buruk itu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku segera menyesuaikan emosiku untuk melindunginya, memikirkan bagaimana menyelamatkan nama baiknya di hadapan komunitas bersama (Fe).",
        primarySignal: "Fe",
        antiTieSignal: "INFJ-tie",
        interpretationTag: "Mengarahkan energi pelindung ke arah kestabilan sosial luar dan kelanGsungannya.",
        evidenceText: "Fe yang dominan mengarahkan fokus ke arah keselamatan kelompok.",
        scores: { functions: { Fe: 3, Ni: 1 }, enneagram: { "6": 1 } }
      },
      {
        text: "Aku mendengarkan kegelisahan batinku sendiri; aku bergumul hebat mengukur apakah tindakannya melanggar prinsip kebenaran nilai terdalamku (Fi).",
        primarySignal: "Fi",
        antiTieSignal: "INFP-tie",
        interpretationTag: "Mengevaluasi kesesuaian tindakan sahabat dengan integritas moral batin subjektif.",
        evidenceText: "Fi menuntut evaluasi moral batiniah yang jujur tanpa mempedulikan opini luar.",
        scores: { functions: { Fi: 3, Ne: 1 }, enneagram: { "4": 1 } }
      }
    ]
  },
  {
    id: "q026",
    target: "INFJ vs INTJ",
    tieBreakerFor: ["INFJ", "INTJ"],
    contextType: "Pekerjaan",
    memoryAnchor: "Menyampaikan kritik kerja yang menyakitkan rekan",
    pressureType: "Takut melukai rasa versus takut mengorbankan kualitas luar",
    text: "Ketika kau terpaksa harus mengevaluasi kerja rekan tim yang sangat lambat bekerja padahal target dinilai besok pagi, apa tindakan nyatamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Menyampaikan data kesalahannya secara langsung, sopan, dan dingin demi segera menuntaskan sisa pekerjaan secepat mungkin (Te).",
        primarySignal: "Te",
        antiTieSignal: "INTJ-tie",
        interpretationTag: "Menggunakan nalar dingin objektif eksternal demi kebaikan operasional.",
        evidenceText: "Menggunakan Te taktis untuk mengarahkan sasaran hasil.",
        scores: { functions: { Te: 3, Ni: 1 }, enneagram: { "3": 1 } }
      },
      {
        text: "Memikirkan baik-baik bagaimana menyusun kalimat teguran sehalus mungkin agar perasaannya tidak terluka demi merawat kedamaian internal tim (Fe).",
        primarySignal: "Fe",
        antiTieSignal: "INFJ-tie",
        interpretationTag: "Menyelaraskan komunikasi luar demi merawat keutuhan emosional objek.",
        evidenceText: "Menggunakan Fe untuk menjaga keutuhan keselarasan kelompok.",
        scores: { functions: { Fe: 3, Ni: 1 }, enneagram: { "2": 1 } }
      }
    ]
  },
  {
    id: "q027",
    target: "INTP vs INTJ",
    tieBreakerFor: ["INTP", "INTJ"],
    contextType: "Sistem",
    memoryAnchor: "Menghadapi sistem birokrasi acak yang lamban",
    pressureType: "Menahan amarah akibat inefisiensi",
    text: "Saat berhadapan dengan birokrasi kaku yang sama sekali tidak logis dalam pengurusan izin usaha atau studi, apa fokus kemarahan kepalamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Sistem ini merusak efisiensi hidupku dan membuang-buang energi taktis berhargaku tanpa mendatangkan hasil nyata yang terukur (Te).",
        primarySignal: "Te",
        antiTieSignal: "INTJ-tie",
        scores: { functions: { Te: 3, Ni: 1 }, enneagram: { "1": 1 } }
      },
      {
        text: "Sistem ini membodohi akal sehat; penalaran penanggung jawabnya cacat logika mendasar secara matematika konseptual (Ti).",
        primarySignal: "Ti",
        antiTieSignal: "INTP-tie",
        scores: { functions: { Ti: 3, Ne: 1 }, enneagram: { "5": 1 } }
      }
    ]
  },
  {
    id: "q028",
    target: "ISFJ vs INFJ",
    tieBreakerFor: ["ISFJ", "INFJ"],
    contextType: "Relasi",
    memoryAnchor: "Membayangkan bahaya buruk di masa depan",
    text: "Saat mendadak didera rasa cemas yang samar terhadap masa depan, ke arah mana ingatan kecemasanmu berkisar?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Pikiran mengembara ke arah esensi tren kehidupan makro; samar-samar merasa ada takdir buruk atau makna tersirat runtuh (Ni-vision).",
        primarySignal: "Ni",
        antiTieSignal: "INFJ-tie",
        scores: { functions: { Ni: 3, Se: -1 } }
      },
      {
        text: "Pikiran dipenuhi rincian detail skenario kegagalan fisik konkret; cemas tabungan habis, sakit keras, atau melupakan barang bawaan penting (Si-detail).",
        primarySignal: "Si",
        antiTieSignal: "ISFJ-tie",
        scores: { functions: { Si: 3, Ne: -1 } }
      }
    ]
  },
  {
    id: "q029",
    target: "ISFP vs INFP",
    tieBreakerFor: ["ISFP", "INFP"],
    contextType: "Sendiri",
    memoryAnchor: "Meresapi kesepian sunyi di akhir pekan",
    text: "Saat kesepian melanda jiwamu di saat akhir pekan panjang yang sepi, bagaimana caramu memulihkan keheningan batin?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Berjalan menghirup udara segar, merawat tanaman hias, melukis, atau berjalan tanpa alas kaki menyentuh basahnya rumput (Se).",
        primarySignal: "Se",
        antiTieSignal: "ISFP-tie",
        scores: { functions: { Se: 3, Fi: 1 } }
      },
      {
        text: "Mendengarkan melodi puisi sunyi, menulis jurnal batin, atau membayangkan dunia fantasi metafisik yang indah dalam kepalaku (Ne).",
        primarySignal: "Ne",
        antiTieSignal: "INFP-tie",
        scores: { functions: { Ne: 3, Fi: 1 } }
      }
    ]
  },
  {
    id: "q030",
    target: "ESTP vs ENTP",
    tieBreakerFor: ["ESTP", "ENTP"],
    contextType: "Pekerjaan",
    memoryAnchor: "Menghadapi perdebatan argumen mendadak",
    text: "Saat berdebat seru dengan lawan bicaramu yang keras kepala, alat konseptual mana yang paling sering kaugunakan untuk menyerang balik?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Bukti fisik tak terbantahkan yang ada di hadapan kami sekarang, kelemahan kasat mata, serta fakta sensorik real-time (Se).",
        primarySignal: "Se",
        antiTieSignal: "ESTP-tie",
        scores: { functions: { Se: 3, Ti: 1 } }
      },
      {
        text: "Asosiasi peluang gagasan baru, analogi absurd yang tak terpikirkan, serta alternatif kemungkinan masa depan (Ne).",
        primarySignal: "Ne",
        antiTieSignal: "ENTP-tie",
        scores: { functions: { Ne: 3, Ti: 1 } }
      }
    ]
  },
  {
    id: "q031",
    target: "ISTJ vs INTJ",
    tieBreakerFor: ["ISTJ", "INTJ"],
    contextType: "Pekerjaan",
    memoryAnchor: "Memulai hari kerja baru di kantor",
    text: "Manakah gaya penataan tugas yang paling sejalan dengan rasa aman profesional yang kau miliki?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Memiliki kejelasan jadwal tertulis, berlandaskan prosedur sejarah yang sudah terbukti mendatangkan hasil stabil berkali-kali (Si).",
        primarySignal: "Si",
        antiTieSignal: "ISTJ-tie",
        scores: { functions: { Si: 3, Te: 1 } }
      },
      {
        text: "Memiliki kebebasan menembus batas guna menerapkan visi strategis jangka panjang baru rancanganku sendiri (Ni).",
        primarySignal: "Ni",
        antiTieSignal: "INTJ-tie",
        scores: { functions: { Ni: 3, Te: 1 } }
      }
    ]
  },
  {
    id: "q032",
    target: "ESFP vs ENFP",
    tieBreakerFor: ["ESFP", "ENFP"],
    contextType: "Relasi",
    memoryAnchor: "Mengadakan liburan impian bersama lingkaran terdekat",
    text: "Mimpi liburan seperti apakah yang paling sering menyulut gairah petualangan di dalam kepalamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Berada langsung di tepi laut mencium garam pantai, lompat tebing, berselancar, menyantap pesta kuliner lokal yang kaya rempah (Se).",
        primarySignal: "Se",
        antiTieSignal: "ESFP-tie",
        scores: { functions: { Se: 3, Fi: 1 } }
      },
      {
        text: "Menyerap atmosfer sejarah spiritual, mendiskusikan pemikiran filosofis lokal bersama warga adat, berburu makna tersembunyi kebudayaan asing (Ne).",
        primarySignal: "Ne",
        antiTieSignal: "ENFP-tie",
        scores: { functions: { Ne: 3, Fi: 1 } }
      }
    ]
  },
  {
    id: "q033",
    target: "ENTJ vs ESTJ",
    tieBreakerFor: ["ENTJ", "ESTJ"],
    contextType: "Pekerjaan",
    memoryAnchor: "Memilih gaya kontrol organisasi",
    text: "Bila memikul jabatan sebagai pimpinan direksi perusahaan besar, di manakah letak kepuasan batin kepemimpinanmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Merapikan kestabilan operasional harian perusahaan, menjaga kepatuhan Standard Operating Procedure, serta memangkas inefisiensi fisik (Si).",
        primarySignal: "Si",
        antiTieSignal: "ESTJ-tie",
        scores: { functions: { Si: 3, Te: 2 } }
      },
      {
        text: "Merombak total struktur lama guna mengejar lompatan ekspansi pasar baru berlandaskan ramalan masa depan jangka panjang (Ni).",
        primarySignal: "Ni",
        antiTieSignal: "ENTJ-tie",
        scores: { functions: { Ni: 3, Te: 2 } }
      }
    ]
  },
  {
    id: "q034",
    target: "INFP vs INTP",
    tieBreakerFor: ["INFP", "INTP"],
    contextType: "Pikiran",
    memoryAnchor: "Membaca ulasan buku atau artikel ilmiah",
    text: "Jika membaca argumen intelektual seseorang, bagian manakah yang paling pertama memicu respons batin negatif darimu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Argumennya dingin tanpa kemanusiaan; terasa meremehkan martabat, nilai luhur perasaan manusia, atau keautentikan rasa subjektif (Fi).",
        primarySignal: "Fi",
        antiTieSignal: "INFP-tie",
        scores: { functions: { Fi: 3, Ne: 1 } }
      },
      {
        text: "Argumennya kontradiktif; premis awalnya salah arah dan bertolak belakang dengan logika struktur matematika pikiran yang sahih (Ti).",
        primarySignal: "Ti",
        antiTieSignal: "INTP-tie",
        scores: { functions: { Ti: 3, Ne: 1 } }
      }
    ]
  },
  {
    id: "q035",
    target: "ESFJ vs ENFJ",
    tieBreakerFor: ["ESFJ", "ENFJ"],
    contextType: "Relasi",
    memoryAnchor: "Mendorong kepedulian di tengah komunitas terdekat",
    text: "Saat merawat kebahagiaan anggota karang taruna atau komunitas, manakah bentuk pengabdian yang paling kau pilih?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Merancang menu pesta tahunan, membagikan selimut fisik nyaman, mengingat hari lahir mereka dengan kado tertulis tulus (Si).",
        primarySignal: "Si",
        antiTieSignal: "ESFJ-tie",
        scores: { functions: { Si: 3, Fe: 2 } }
      },
      {
        text: "Mengadakan bimbingan spiritual bersama kelompok, memetakan potensi cita-cita batin mereka demi lompatan takdir masa depan (Ni).",
        primarySignal: "Ni",
        antiTieSignal: "ENFJ-tie",
        scores: { functions: { Ni: 3, Fe: 2 } }
      }
    ]
  },
  {
    id: "q036",
    target: "ISTP vs INTP",
    tieBreakerFor: ["ISTP", "INTP"],
    contextType: "Pekerjaan",
    memoryAnchor: "Mempelajari rancangan skema mesin atau aplikasi digital",
    text: "Saat dihadapkan pada skema diagram sistem kelistrikan atau pengkodean pemrograman, bagaimana pendekatan fisik belajarmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku ingin langsung menyentuh sirkuitnya, membongkar perangkat fisiknya, melakukan uji coba trial-and-error di lapangan secara nyata (Se).",
        primarySignal: "Se",
        antiTieSignal: "ISTP-tie",
        scores: { functions: { Se: 3, Ti: 2 } }
      },
      {
        text: "Aku ingin memvisualisasikan seluruh diagram abstrak klasifikasi polanya di dalam layar kepalaku terlebih dahulu untuk merenungkannya lama (Ne).",
        primarySignal: "Ne",
        antiTieSignal: "INTP-tie",
        scores: { functions: { Ne: 3, Ti: 2 } }
      }
    ]
  },

  // ENNEAGRAM CORE MOTIVATIONS & fears (q037 - q048)
  {
    id: "q037",
    target: "Enneagram Tipe 1 vs Tipe 9",
    contextType: "Relasi",
    memoryAnchor: "Menyikapi kritik pedas mertua tentang kerapian rumah",
    pressureType: "Amarah yang diredam demi kedamaian",
    text: "Ketika seorang mertua atau anggota keluarga dekat melontarkan kalimat sindiran pedas bahwa piring di dapur ditaruh berantakan, bagaimana reaksimu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku merapatkan gigi menahan sesak dada; berusah menyelesaikan cucian seketika dengan standardisasi luar biasa licin demi membuktikan kerapian duniaku (Reaction Formation).",
        primarySignal: "Enneagram-1",
        antiTieSignal: "Type1-signal",
        interpretationTag: "Dorongan murni untuk tertib secara moral dan fisik guna membela kesempurnaan diri.",
        evidenceText: "Refleks moralis melahirkan respons disiplin tinggi menghalau amarah batin.",
        scores: { enneagram: { "1": 3, "9": 0 }, bigFive: { conscientiousness: 2 }, temperament: { melancholic: 1 } }
      },
      {
        text: "Aku berpura-pura tidak mendengarnya dengan tenang; menyibukkan diri mengunyah biskuit atau keluar menyiram tanaman, membiarkan badai kata lewat begitu saja (Narkotisasi).",
        primarySignal: "Enneagram-9",
        antiTieSignal: "Type9-signal",
        interpretationTag: "Meredam ketegangan emosional lewat tidur batiniah atau pemindahan aktivitas sepele.",
        evidenceText: "Menghindari perselisihan terbuka dengan membius kesadaran agresif diri.",
        scores: { enneagram: { "9": 3, "1": 0 }, bigFive: { agreeableness: 2 }, temperament: { phlegmatic: 2 } }
      }
    ]
  },
  {
    id: "q038",
    target: "Enneagram Tipe 2 vs Tipe 4",
    contextType: "Relasi",
    memoryAnchor: "Menyikapi ketidakhadiran pasangan saat kau sedang susah",
    pressureType: "Ketakutan akan penolakan rombongan sosial",
    text: "Saat mengalami hari yang sangat buruk di tempat kerja lalu pasangan terdekatmu lupa meneleponmu, apa bisikan duka pertama di kepalamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku merasa diriku melayang terpuruk dalam jurang kesedihan sunyi; meratapi bahwa takdirku memang selalu ditakdirkan berjalan sendirian menanggung duka.",
        primarySignal: "Enneagram-4",
        antiTieSignal: "Type4-signal",
        scores: { enneagram: { "4": 3, "2": 0 }, bigFive: { neuroticism: 2 } }
      },
      {
        text: "Aku segera sibuk memeriksa teleponnya; berpikir mungkin dia sedang mengalami kecelakaan fisik, atau langsung menawarkan bantuan makan malam agar dia segera mendatangi diriku.",
        primarySignal: "Enneagram-2",
        antiTieSignal: "Type2-signal",
        scores: { enneagram: { "2": 3, "4": 0 }, instincts: { sx: 1 } }
      }
    ]
  },
  {
    id: "q039",
    target: "Enneagram Tipe 3 vs Tipe 5",
    contextType: "Pekerjaan",
    memoryAnchor: "Cara menanggapi apresiasi panggung depan",
    pressureType: "Takut dievaluasi dari sisi kelemahan batin",
    text: "Ketika didapuk sebagai pemenang penghargaan bergengsi di depan ratusan pasang mata, apa yang sesungguhnya bergolak batiniah?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku tersenyum bangga, menata postur tubuh dengan sempurna; menikmati sensasi bahwa seluruh peluh usahaku akhirnya terbayar lunas dengan validasi emas dunia.",
        primarySignal: "Enneagram-3",
        antiTieSignal: "Type3-signal",
        scores: { enneagram: { "3": 3, "5": -1 }, bigFive: { extraversion: 1 }, psyche: { volition: 2 } }
      },
      {
        text: "Aku merasa sesak napas; ingin segera turun podium dan kembali ke mejaku, karena sorot mata publisitas terasa menyedot habis privasi batinku.",
        primarySignal: "Enneagram-5",
        antiTieSignal: "Type5-signal",
        scores: { enneagram: { "5": 3, "3": -1 }, bigFive: { extraversion: -2 }, temperament: { melancholic: 1 } }
      }
    ]
  },
  {
    id: "q040",
    target: "Enneagram Tipe 6 vs Tipe 7",
    contextType: "Sendiri",
    memoryAnchor: "Menghadapi libur akhir pekan panjang tanpa rencana tertulis",
    pressureType: "Kecemasan menghadapi kekosongan waktu",
    text: "Saat menghadapi hari libur tanpa rencana kegiatan tertulis apa pun, bagaimana ritme kecemasan harianmu bekerja?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku segera membuka gawai memeriksa jadwal tiket penerbangan mendadak, mengontak lima teman keluyuran, memastikan hari ini penuh gelak tawa fisik.",
        primarySignal: "Enneagram-7",
        antiTieSignal: "Type7-signal",
        scores: { enneagram: { "7": 3, "6": 0 }, bigFive: { extraversion: 2 } }
      },
      {
        text: "Aku merasa waswas cemas; menelepon keluarga memastikan tidak ada bencana tak terduga harian, lalu menata ulang laci untuk mengantisipasi masa depan.",
        primarySignal: "Enneagram-6",
        antiTieSignal: "Type6-signal",
        scores: { enneagram: { "6": 3, "7": 0 }, bigFive: { neuroticism: 1 }, temperament: { phlegmatic: 1 } }
      }
    ]
  },
  {
    id: "q041",
    target: "Enneagram Tipe 8 vs Tipe 9",
    contextType: "Relasi",
    memoryAnchor: "Mendengar sindiran tajam bos kepada rekan dekat",
    pressureType: "Antara meredam pertikaian versus konfrontasi kekuasaan",
    text: "Jika bos besar menindas habis seorang rekan kerjamu yang malang di tengah rapat terbuka, bagaimana caramu menyikapi tindakan semena-mena bos?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku langsung menggebrak meja atau menyela dengan suara berat menuntut kebenaran argumen bos; menolak tunduk pada tirani kekuasaan kasat mata.",
        primarySignal: "Enneagram-8",
        antiTieSignal: "Type8-signal",
        scores: { enneagram: { "8": 3, "9": -1 }, moral: { chaotic: 2 }, psyche: { volition: 3 } }
      },
      {
        text: "Aku mengepalkan tangan di balik meja tetapi memilih meregangkan otot wajah agar suasanamu tetap tenang, lalu nanti menghibur korban secara sunyi.",
        primarySignal: "Enneagram-9",
        antiTieSignal: "Type9-signal",
        scores: { enneagram: { "9": 3, "8": -1 }, moral: { good: 1 }, temperament: { phlegmatic: 2 } }
      }
    ]
  },
  {
    id: "q042",
    target: "Enneagram Tipe 1 vs Tipe 2",
    contextType: "Relasi",
    memoryAnchor: "Menolong tetangga dekat yang tertimpa musibah",
    text: "Saat menolong tetangga dekat yang rumahnya terendam banjir bandang harian, apa pikiran terdalam yang menuntun tindakan luhurmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku melakukannya karena menolong sesama yang malang adalah kewajiban moral kudus dari sanubari moral manusia yang luhur (Integritas kewajiban).",
        primarySignal: "Enneagram-1",
        antiTieSignal: "Type1-signal",
        scores: { enneagram: { "1": 3, "2": 1 } }
      },
      {
        text: "Aku ingin memastikan mereka merasa dipeluk hangat secara langsung oleh kehadiranku, menghalau rasa dingin jasmani mereka (Kasih sayang kedekatan).",
        primarySignal: "Enneagram-2",
        antiTieSignal: "Type2-signal",
        scores: { enneagram: { "2": 3, "1": 1 } }
      }
    ]
  },
  {
    id: "q043",
    target: "Enneagram Tipe 2 vs Tipe 3",
    contextType: "Pekerjaan",
    memoryAnchor: "Mengatur reputasi kerja di mata atasan",
    text: "Saat bekerja lembur melampaui waktu operasional kantor, manakah apresiasi atasan yang paling membuat hatimu membumbung bahagia?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Ketika direktur mempercayakan sertifikat kerja emas berprestasi terbaik padaku di hadapan jajaran komisaris bisnis.",
        primarySignal: "Enneagram-3",
        antiTieSignal: "Type3-signal",
        scores: { enneagram: { "3": 3, "2": 0 }, bigFive: { conscientiousness: 1 } }
      },
      {
        text: "Ketika seluruh staf mengirimiku sepiring kue dengan pesan tertulis tulus berterima kasih atas kebaikan hatiku menyelesaikan beban mereka.",
        primarySignal: "Enneagram-2",
        antiTieSignal: "Type2-signal",
        scores: { enneagram: { "2": 3, "3": 0 }, bigFive: { agreeableness: 2 } }
      }
    ]
  },
  {
    id: "q044",
    target: "Enneagram Tipe 3 vs Tipe 4",
    contextType: "Sendiri",
    memoryAnchor: "Memperbincangkan kegagalan masa lalu",
    text: "Bagaimana caramu menyembuhkan kembali memori kegagalan telak masa lalu yang pernah melukai reputasimu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku segera menghapus kenangan kelam tersebut secara total; memacu diriku berlari kencang memenangkan target proyek baru yang gemilang demi mengubur ingatan kegagalan.",
        primarySignal: "Enneagram-3",
        antiTieSignal: "Type3-signal",
        scores: { enneagram: { "3": 3, "4": 0 } }
      },
      {
        text: "Aku masuk ke kamarku, memutar lagu pilu bernuansa melankolis, membiarkan dadaku sesak meraba luka kegagalan tersebut agar rasanya tuntas terserap.",
        primarySignal: "Enneagram-4",
        antiTieSignal: "Type4-signal",
        scores: { enneagram: { "4": 3, "3": 0 } }
      }
    ]
  },
  {
    id: "q045",
    target: "Enneagram Tipe 4 vs Tipe 5",
    contextType: "Pikiran",
    memoryAnchor: "Tertarik pada teori psikologi kepribadian mendalam",
    text: "Saat mempelajari seluk beluk ilmu tipologi batin kepribadian manusia yang rumit, apa motif terdalam pencariannya?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku ingin mengumpulkan instrumen peta analisis teoretis yang tajam guna memetakan korelasi struktur dunia tanpa melumpuhkan pikiranku.",
        primarySignal: "Enneagram-5",
        antiTieSignal: "Type5-signal",
        scores: { enneagram: { "5": 3, "4": 1 }, bigFive: { openness: 2 } }
      },
      {
        text: "Aku ingin menyelami siapa sesungguhnya jati diriku yang asing; menemukan kata-kata tersembunyi yang mewakili duka atau keindahan lukaku sendiri.",
        primarySignal: "Enneagram-4",
        antiTieSignal: "Type4-signal",
        scores: { enneagram: { "4": 3, "5": 1 } }
      }
    ]
  },
  {
    id: "q046",
    target: "Enneagram Tipe 5 vs Tipe 6",
    contextType: "Pekerjaan",
    memoryAnchor: "Menghadapi peluncuran produk tim besar",
    text: "Sebelum tombol eksekusi proyek ditekan bersama secara massal, apa aktivitas utama mentalmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku menyusun daftar tiga puluh potensi bahaya kecelakaan operasional, menyiapkan jalur evakuasi hukum darurat, serta memastikan semua kawat pengaman terpasang waspada.",
        primarySignal: "Enneagram-6",
        antiTieSignal: "Type6-signal",
        scores: { enneagram: { "6": 3, "5": 1 } }
      },
      {
        text: "Aku menutup pintu kamarku rapat-rapat; mendalami kembali cetak biru arsitektur mekanismenya di monitor batin terdalam agar logikanya tidak tersumbat cacat data.",
        primarySignal: "Enneagram-5",
        antiTieSignal: "Type5-signal",
        scores: { enneagram: { "5": 3, "6": 1 } }
      }
    ]
  },
  {
    id: "q047",
    target: "Enneagram Tipe 6 vs Tipe 9",
    contextType: "Pekerjaan",
    memoryAnchor: "Menanggapi gosip miring gonjang-ganjing kantor",
    text: "Ketika berembus desas-desus miring bahwa beberapa karyawan terbaik akan dipecat mendadak akhir bulan ini, apa reaksi halus batinmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Tubuhku langsung meremang cemas; aku segera waspada mengumpulkan barisan aliansi loyalitas kawan kantor, mengendus dari mana asal kebocoran gosip.",
        primarySignal: "Enneagram-6",
        antiTieSignal: "Type6-signal",
        scores: { enneagram: { "6": 3, "9": 1 } }
      },
      {
        text: "Aku merilekskan punggungku kembali bersandar; menguap pelan meyakini bahwa segala gosip kantor hanyalah riak-riak musiman yang akan reda dengan sendirinya.",
        primarySignal: "Enneagram-9",
        antiTieSignal: "Type9-signal",
        scores: { enneagram: { "9": 3, "6": 1 } }
      }
    ]
  },
  {
    id: "q048",
    target: "Enneagram Tipe 7 vs Tipe 8",
    contextType: "Kelompok",
    memoryAnchor: "Menjadi koordinator perjalanan liburan liar kawan-kawan",
    text: "Ketika mendadak terjadi perkelahian fisik kecil di depan warung saat kawan-kawanmu melangsungkan liburan liar, bagaimana tindakanmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku berteriak lantang dengan mata menyalang tak gentar; menarik paksa kerah baju pelaku pembuat onar agar mereka mundur sejauh mungkin dari kawanku.",
        primarySignal: "Enneagram-8",
        antiTieSignal: "Type8-signal",
        scores: { enneagram: { "8": 3, "7": 1 }, psyche: { volition: 3 } }
      },
      {
        text: "Aku melontarkan kelakar jenaka bernada tinggi menyindir kelakuan konyol mereka; merayu sekuriti agar segera bernyanyi meredam suasana dengan tawa riang.",
        primarySignal: "Enneagram-7",
        antiTieSignal: "Type7-signal",
        scores: { enneagram: { "7": 3, "8": 1 } }
      }
    ]
  },

  // INSTINCTUAL STACKING (q049 - q056)
  {
    id: "q049",
    target: "Instinctual Stacking: sp vs so",
    contextType: "Relasi",
    memoryAnchor: "Menghadapi arisan lingkungan komplek rumah",
    pressureType: "Pembagian energi harian",
    text: "Jika di akhir pekan yang berhujan lebat ada undangan wajib kerja bakti dan arisan di lingkungan perumahanmu, apa bisikan pertamamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku merasa terbebani secara energi; kesehatanku, tidur siangku, dan kestabilan fisik tempat tinggalku adalah hal mutlak yang tidak boleh dikorbankan demi basa-basi sosial.",
        primarySignal: "sp",
        antiTieSignal: "sp-dominant",
        interpretationTag: "Mendahulukan pemeliharaan energi jasmani, kenyamanan fisik internal, serta batas daya tahan individu.",
        evidenceText: "Mengedepankan insting Self-Preservation (sp) demi kesehatan jasmani.",
        scores: { instincts: { sp: 3, so: 0 } }
      },
      {
        text: "Aku bersiap melangkah memakai sepatu terbaikku; menjaga peranku tetap aktif di mata RT serta memastikan ikatan bertetangga berjalan selaras secara komunitas.",
        primarySignal: "so",
        antiTieSignal: "so-dominant",
        interpretationTag: "Mendahulukan status hubungan peran sosial kolektif, reputasi kelompok, serta kontribusi sipil bersama.",
        evidenceText: "Mengedepankan insting Social (so) demi memelihara jaring kestabilan komunitas.",
        scores: { instincts: { so: 3, sp: 0 } }
      }
    ]
  },
  {
    id: "q050",
    target: "Instinctual Stacking: sx vs so",
    contextType: "Kelompok",
    memoryAnchor: "Menghadapi obrolan sapaan santai ratusan anggota grup pesan singkat",
    text: "Ketika masuk ke dalam grup obrolan besar beranggotakan ratusan orang, gaya interaksi manakah yang menurutmu paling menyenangkan?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku segera mencari satu individu unik yang paling membakar gairah penalaranku; lalu menariknya mengobrol intim berjam-jam bertukar energi batin (sx).",
        primarySignal: "sx",
        antiTieSignal: "sx-dominant",
        scores: { instincts: { sx: 3, so: 0 } }
      },
      {
        text: "Aku menikmati mengamati pertukaran canda tawa massal, pengumuman agenda berkala, serta menyapa semua anggota kelompok secara merata yang adil (so).",
        primarySignal: "so",
        antiTieSignal: "so-dominant",
        scores: { instincts: { so: 3, sx: 0 } }
      }
    ]
  },
  {
    id: "q051",
    target: "Instinctual Stacking: sp vs sx",
    contextType: "Sendiri",
    memoryAnchor: "Mengatur skala prioritas belanja harian",
    text: "Jika memiliki simpanan uang dingin yang terbatas, manakah barang impian yang paling lekas kau beli?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Asuransi kesehatan tepercaya, tabungan cadangan darurat, atau alat penyaring air minum berkualitas tinggi demi kesejahteraan fisik masa depan (sp).",
        primarySignal: "sp",
        antiTieSignal: "sp-dominant",
        scores: { instincts: { sp: 3, sx: 0 } }
      },
      {
        text: "Parfum beraroma menggoda, tiket konser mendalam intim favorit, atau pakaian estetik berdaya tarik tinggi yang membakar gairah asmara (sx).",
        primarySignal: "sx",
        antiTieSignal: "sx-dominant",
        scores: { instincts: { sx: 3, sp: 0 } }
      }
    ]
  },
  {
    id: "q052",
    target: "Instinctual Stacking: sx vs sp",
    contextType: "Relasi",
    memoryAnchor: "Menatap tatap mata kekasih tercinta",
    text: "Ketika sedang menjalin hubungan asmara dengan seseorang, manakah definisi kecocokan terdalam bagi jiwamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Memiliki sirkulasi energi intim bercasing tinggi; ada daya ketertarikan magnetis murni yang intens hingga meluruhkan batas kesadaran ego masing-masing (sx).",
        primarySignal: "sx",
        antiTieSignal: "sx-dominant",
        scores: { instincts: { sx: 3, sp: 1 } }
      },
      {
        text: "Memiliki kestabilan pola makan harian bersama yang sehat, tempat berlindung rumah tangga yang tenang, rajin berinvestasi masa depan tanpa drama cemburu kekanak-kanakan (sp).",
        primarySignal: "sp",
        antiTieSignal: "sp-dominant",
        scores: { instincts: { sp: 3, sx: 1 } }
      }
    ]
  },
  {
    id: "q053",
    target: "Instinctual Stacking: so vs sx",
    contextType: "Relasi",
    memoryAnchor: "Menghadiri jamuan undangan gala ulang tahun besar",
    text: "Ketika melangkah masuk ke tengah pesta koktail besar yang dihadiri banyak tokoh ternama, mana perhatian utamamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Mendominasi panggung obrolan kecil dengan tokoh berpengaruh, mengamati jejaring hierarki kuasa yang berjalan dinamis batiniah (so).",
        primarySignal: "so",
        antiTieSignal: "so-dominant",
        scores: { instincts: { so: 3, sx: 1 } }
      },
      {
        text: "Menemukan satu tatapan mata intens di ujung ruangan; menghabiskan sisa malam membisikkan obsesi intelektual bersamanya tanpa memikirkan gosip pesta (sx).",
        primarySignal: "sx",
        antiTieSignal: "sx-dominant",
        scores: { instincts: { sx: 3, so: 1 } }
      }
    ]
  },
  {
    id: "q054",
    target: "Instinctual Stacking: sp vs so",
    contextType: "Sendiri",
    memoryAnchor: "Mendesain apartemen atau ruang kamar hobi pribadi",
    text: "Saat menata letak lampu dan perabotan kamar hobi kesayanganmu, mana nilai mutlak yang paling diupayakan?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Keandalan sirkulasi oksigen, kedap suara maksimal agar tidak diganggu, kenyamanan kasur busa tebal, cadangan camilan tersembunyi (sp).",
        primarySignal: "sp",
        antiTieSignal: "sp-dominant",
        scores: { instincts: { sp: 3, so: 0 } }
      },
      {
        text: "Kecocokan tata lampu estetika untuk dinilai estetik saat ada tamu bertandang, pajangan piagam pencapaian, kursi sofa melingkar untuk berdiskusi (so).",
        primarySignal: "so",
        antiTieSignal: "so-dominant",
        scores: { instincts: { so: 3, sp: 0 } }
      }
    ]
  },
  {
    id: "q055",
    target: "Instinctual Stacking: sx vs so",
    contextType: "Relasi",
    memoryAnchor: "Ketertarikan awal pada kawan baru",
    text: "Saat hatimu mendadak tertarik ingin mengenal sosok asing yang berpapasan di perpustakaan, apa magnet pesona utamanya?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Adanya pancaran karisma batin yang misterius duka; membuat denyut nadiku berdegup kencang ingin menelanjangi rahasia kepalanya (sx).",
        primarySignal: "sx",
        antiTieSignal: "sx-dominant",
        scores: { instincts: { sx: 3 } }
      },
      {
        text: "Reputasi kepemimpinannya di organisasi kemahasiswaan, cara santunnya menata kata saat memaparkan pendapat bersama kelompok (so).",
        primarySignal: "so",
        antiTieSignal: "so-dominant",
        scores: { instincts: { so: 3 } }
      }
    ]
  },
  {
    id: "q056",
    target: "Instinctual Stacking: sp vs so",
    contextType: "Relasi",
    memoryAnchor: "Menyikapi undangan reuni alumni sekolah",
    text: "Mengapa kau memilih sengaja melonggarkan waktu menghadiri acara reuni emas alumni sekolahmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku ingin merawat kembali posisi jaring persahabatan bisnis, mendengar kabar perkembangan karir kawan lama, serta menjaga ikatan almamater (so).",
        primarySignal: "so",
        antiTieSignal: "so-dominant",
        scores: { instincts: { so: 3 } }
      },
      {
        text: "Aku hanya bersedia datang bila perutku dipastikan disuguhi sajian prasmanan lezat gratis, mendapat bingkisan cenderamata fisik berharga, kawan dekuku ikut serta (sp).",
        primarySignal: "sp",
        antiTieSignal: "sp-dominant",
        scores: { instincts: { sp: 3 } }
      }
    ]
  },

  // BIG FIVE FACTORS (q057 - q064)
  {
    id: "q057",
    target: "Big Five: Extraversion",
    contextType: "Kelompok",
    memoryAnchor: "Mengisi ulang energi setelah rapat maraton delapan jam",
    pressureType: "Kelelahan stimulasi",
    text: "Setelah terperangkap dalam rapat koordinasi tim besar selama delapan jam yang penuh debat basa-basi, bagaimana energimu pulih secara nyata?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku butuh keheningan total; mengunci diri di kamar sepi tanpa suara apa pun untuk mengisi penuh baterai energiku (Extraversion Rendah).",
        primarySignal: "Extraversion-Rendah",
        antiTieSignal: "Introversion-high",
        interpretationTag: "Pemulihan daya batin melalui penarikan diri penuh dari rangsangan luar.",
        evidenceText: "Memiliki sirkulasi energi yang condong Introverted.",
        scores: { bigFive: { extraversion: 1 } } // We'll compute absolute levels on scoring later
      },
      {
        text: "Aku mengajak dua kawan dekat menyeruput kopi hangat di kedai ramai, tertawa nyaring mengobrolkan candaan lepas (Extraversion Tinggi).",
        primarySignal: "Extraversion-Tinggi",
        antiTieSignal: "Extraversion-high",
        interpretationTag: "Pemulihan daya batin melalui stimulasi interaktivitas sosial luar.",
        evidenceText: "Memiliki sirkulasi energi yang condong Extraverted.",
        scores: { bigFive: { extraversion: 4 } }
      }
    ]
  },
  {
    id: "q058",
    target: "Big Five: Conscientiousness",
    contextType: "Pekerjaan",
    memoryAnchor: "Menata arsip tagihan keuangan bulanan",
    text: "Bagaimana cara alamiahmu menyikapi kewajiban mengarsipkan tumpukan kuitansi rincian keuangan harian?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku merapikannya pada tabel dokumen daring ber-folder rapi di akhir pekan harian; tidak menoleransi ada angka selisih sepeser pun.",
        primarySignal: "Conscientiousness-Tinggi",
        antiTieSignal: "Conscientiousness-high",
        scores: { bigFive: { conscientiousness: 4 }, enneagram: { "1": 1 } }
      },
      {
        text: "Aku menjejalkannya begitu saja ke dalam tas ransel; nanti baru kubongkar secara liar jika penuntut pajak mulai meneror gerbang suratku.",
        primarySignal: "Conscientiousness-Rendah",
        antiTieSignal: "Conscientiousness-low",
        scores: { bigFive: { conscientiousness: 1 }, enneagram: { "7": 1 } }
      }
    ]
  },
  {
    id: "q059",
    target: "Big Five: Neuroticism",
    contextType: "Relasi",
    memoryAnchor: "Mendengar nada ketukan pintu yang sangat kencang",
    text: "Saat kaukira rumahmu aman tiba-tiba terdengar ketukan pintu yang sangat keras menuntut jawaban darurat, apa getaran fisik dadamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Dadaku langsung bergemuruh ketakutan; kepalaku berputar mendaftarkan sepuluh malapetaka mengerikan yang akan terjadi padaku (Neuroticism Tinggi).",
        primarySignal: "Neuroticism-Tinggi",
        antiTieSignal: "Neuroticism-high",
        scores: { bigFive: { neuroticism: 4 }, enneagram: { "6": 1 } }
      },
      {
        text: "Aku berjalan santai perlahan melangkah ke gerbang; meyakini itu hanyalah kurir salah alamat yang terburu-buru melempar barang (Neuroticism Rendah).",
        primarySignal: "Neuroticism-Rendah",
        antiTieSignal: "Neuroticism-low",
        scores: { bigFive: { neuroticism: 1 }, enneagram: { "9": 1 } }
      }
    ]
  },
  {
    id: "q060",
    target: "Big Five: Agreeableness",
    contextType: "Kelompok",
    memoryAnchor: "Menyikapi penentuan rumah makan saat rapat besar kawan-kawan",
    text: "Ketika kawan-kawanku bertengkar meributkan porsi pilihan rumah makan malam mingguan, apa peran sosial utama yang kau ambil?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku bersedia melonggarkan seleraku menyantap sup sayur hambar yang kusegani, asalkan pertengkaran di meja makan segera tuntas damai (Agreeableness Tinggi).",
        primarySignal: "Agreeableness-Tinggi",
        antiTieSignal: "Agreeableness-high",
        scores: { bigFive: { agreeableness: 4 }, enneagram: { "9": 1, "2": 1 } }
      },
      {
        text: "Aku bersikeras menyuarakan seleraku memilih daging bakar kesukaanku; karena merelakan kepuasan perut demi basa-basi damai adalah konyol (Agreeableness Rendah).",
        primarySignal: "Agreeableness-Rendah",
        antiTieSignal: "Agreeableness-low",
        scores: { bigFive: { agreeableness: 1 }, enneagram: { "8": 1 } }
      }
    ]
  },
  {
    id: "q061",
    target: "Big Five: Openness",
    contextType: "Seni",
    memoryAnchor: "Mengunjungi pertunjukan teater seni rupa eksperimental",
    text: "Jika diajak menyaksikan penampilan tari kontemporer abstrak tanpa narasi teks tertulis, apa pendapat artistik jiwamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Hatiku bergetar luhur mencoba menguraikan esensi makna filosofis penderitaan penarinya; terserap pesona metaforis visualnya (Openness Tinggi).",
        primarySignal: "Openness-Tinggi",
        antiTieSignal: "Openness-high",
        scores: { bigFive: { openness: 4 }, enneagram: { "4": 1 } }
      },
      {
        text: "Aku merasa pusing menguap lelah; tarian tersebut terasa membuang-buang waktu harian karena tidak memiliki kegunaan praktis logis (Openness Rendah).",
        primarySignal: "Openness-Rendah",
        antiTieSignal: "Openness-low",
        scores: { bigFive: { openness: 1 }, enneagram: { "6": 1 } }
      }
    ]
  },
  {
    id: "q062",
    target: "Big Five: Conscientiousness",
    contextType: "Pekerjaan",
    memoryAnchor: "Menyiapkan penyuntingan naskah menjelang batas waktu kerja",
    text: "Bagaimana caramu memperlakukan batas waktu akhir (deadline) penyerahan naskah laporan tim?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Menyelesaikannya seadanya di menit-menit kritis akhir dengan sisa tenagaku; membiarkan imajinasi kasarku menutupi kerapian data (Conscientiousness Rendah).",
        primarySignal: "Conscientiousness-Rendah",
        scores: { bigFive: { conscientiousness: 1 } }
      },
      {
        text: "Menyelesaikan penyuntingan rapi tiga hari sebelum tenggat; melakukan pengecekan ejaan kata sebanyak tiga kali berulang demi ketertiban (Conscientiousness Tinggi).",
        primarySignal: "Conscientiousness-Tinggi",
        scores: { bigFive: { conscientiousness: 4 } }
      }
    ]
  },
  {
    id: "q063",
    target: "Big Five: Neuroticism",
    contextType: "Relasi",
    memoryAnchor: "Menyikapi penolakan halus dari kawan nongkrong",
    text: "Bila kawan nongkrongmu tiba-tiba membatalkan obrolan makan siang di hari libur secara mendadak, bagaimana jiwamu menyikapinya?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku segera sibuk memeriksa status pertemanan kami; cemas jangan-jangan dia sudah merasa bosan berteman denganku yang tidak asyik (Neuroticism Tinggi).",
        primarySignal: "Neuroticism-Tinggi",
        scores: { bigFive: { neuroticism: 4 } }
      },
      {
        text: "Aku merebahkan diri kembali tidur menyalakan program televisi kegemaranku; bersyukur mendapat waktu tenang privat tambahan cuma-cuma (Neuroticism Rendah).",
        primarySignal: "Neuroticism-Rendah",
        scores: { bigFive: { neuroticism: 1 } }
      }
    ]
  },
  {
    id: "q064",
    target: "Big Five: Extraversion",
    contextType: "Fisik",
    memoryAnchor: "Menjadi sukarelawan penjemput tamu asing di bandar udara",
    text: "Bila kauditunjuk menjadi sukarelawan menyapa dan mengantarkan puluhan delegasi asing di gerbang bandara udara, apa perasaan tubuhmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku berenergi berteriak mengayunkan papan nama, menatap langsung mata mereka sembari melontarkan candaan sapaan ramah pembuka (Extraversion Tinggi).",
        primarySignal: "Extraversion-Tinggi",
        scores: { bigFive: { extraversion: 4 } }
      },
      {
        text: "Aku memilih bertugas menjaga meja administrasi pendaftaran belakang yang sunyi; membiarkan kawan lain menyapa rombongan depan (Extraversion Rendah).",
        primarySignal: "Extraversion-Rendah",
        scores: { bigFive: { extraversion: 1 } }
      }
    ]
  },

  // TEMPERAMENT (q065 - q070)
  {
    id: "q065",
    target: "Temperament: Melancholic vs Sanguine",
    contextType: "Pekerjaan",
    memoryAnchor: "Mulai merencanakan peluncuran hobi baru",
    pressureType: "Analisis risiko",
    text: "Ketika berniat membangun saluran kanal video kreatif barumu, manakah kekhawatiran terbesar yang merasuki pikiranmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Analisis teknis kerjaku harus sempurna; aku menghabiskan waktu berbulan-bulan mencari referensi kamera, menyusun papan cerita mendalam, menolak meluncurkannya jika belum rapi (Melancholice).",
        primarySignal: "melancholic",
        antiTieSignal: "melancholic-high",
        interpretationTag: "Orientasi penuh pada kedalaman, analisis terperinci, perfeksionisme batin, serta kehati-hatian matang.",
        evidenceText: "Kecenderungan temperamen Melankolis yang analitis dan mendalam.",
        scores: { temperament: { melancholic: 3, sanguine: 0 }, bigFive: { conscientiousness: 1 } }
      },
      {
        text: "Aku langsung menyalakan kamera ponselku; berbicara apa saja secara ceria mengalir mengikuti dorongan gairah spontan, mengabaikan mikrofon hambar (Sanguine).",
        primarySignal: "sanguine",
        antiTieSignal: "sanguine-high",
        interpretationTag: "Ekspresif, penuh optimisme spontan, meyakini kelancaran keadaan fisik lapangan.",
        evidenceText: "Kecenderungan temperamen Sanguinis yang lincah dan bersemangat sosial.",
        scores: { temperament: { sanguine: 3, melancholic: 0 }, bigFive: { extraversion: 2 } }
      }
    ]
  },
  {
    id: "q066",
    target: "Temperament: Choleric vs Phlegmatic",
    contextType: "Kelompok",
    memoryAnchor: "Saat ada anggota memotong antrean bus umum",
    text: "Ketika ada orang asing memotong barisan daftar antrean loket stasiun kereta dengan wajah acuh tidak berdosa, apa reaksi instan mulutmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku melangkah menghalanginya dengan ketegasan bahuku, menegurnya dengan suara lantang datar memaksanya segera mundur ke buntut barisan (Choleric).",
        primarySignal: "choleric",
        antiTieSignal: "choleric-high",
        scores: { temperament: { choleric: 3, phlegmatic: 0 }, moral: { lawful: 1 }, psyche: { volition: 2 } }
      },
      {
        text: "Aku menarik nafas mengembuskan kecanggungan pelan; memilih mendiamkannya agar tidak memicu keributan kasar di depan mata publik stasiun (Phlegmatic).",
        primarySignal: "phlegmatic",
        antiTieSignal: "phlegmatic-high",
        scores: { temperament: { phlegmatic: 3, choleric: 0 }, bigFive: { agreeableness: 1 } }
      }
    ]
  },
  {
    id: "q067",
    target: "Temperament: Melancholic vs Phlegmatic",
    contextType: "Pikiran",
    memoryAnchor: "Menatap kembali lembaran rapor kegagalan sekolah masa lalu",
    text: "Bagaimana caramu memproses kesalahan fatal harian yang menyinggung perasaan orang terdekatmu setelah peristiwa tersebut lewat seminggu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku merenungkannya berhari-hari; menganalisis bagian mana dari kata-kataku yang salah, didera rasa bersalah batin yang tidak kunjung padam (Melancholic).",
        primarySignal: "melancholic",
        scores: { temperament: { melancholic: 3, phlegmatic: 1 } }
      },
      {
        text: "Aku melanjutkan rutinitas hariku dengan santai; meyakini bahwa seiring berjalannya hari luka tersebut akan dimaafkan dengan sendirinya tanpa perlu dirisaukan mendalam (Phlegmatic).",
        primarySignal: "phlegmatic",
        scores: { temperament: { phlegmatic: 3, melancholic: 1 } }
      }
    ]
  },
  {
    id: "q068",
    target: "Temperament: Choleric vs Sanguine",
    contextType: "Kelompok",
    memoryAnchor: "Mengatur tempo kerja sebuah proyek berhadapan tenggat waktu kritis",
    text: "Ketika proyek tim terancam terbengkalai, manakah aura kepemimpinan yang paling sering kau pancarkan?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Menghentakkan suara mengarahkan peran kawan kerja secara agresif; memastikan semua orang tunduk melakukan instruksi taktis bisnisku (Choleric).",
        primarySignal: "choleric",
        scores: { temperament: { choleric: 3, sanguine: 0 } }
      },
      {
        text: "Membagi bahan makanan ringan manis, menceritakan lelucon menyemangati, memompa moral batin kawan agar mereka tersenyum kembali bekerja (Sanguine).",
        primarySignal: "sanguine",
        scores: { temperament: { sanguine: 3, choleric: 0 } }
      }
    ]
  },
  {
    id: "q069",
    target: "Temperament: Melancholic vs Choleric",
    contextType: "Pekerjaan",
    memoryAnchor: "Menerima revisi kerja yang sangat tebal",
    text: "Bila lembar kerjamu dikembalikan oleh supervisor dengan coretan revisi tinta merah yang sangat banyak, apa respons utamamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Merasa tersinggung intelektual dan terluka batin secara mendalam; tenggelam menganalisis ketidakadilan penilaian tersebut (Melancholic).",
        primarySignal: "melancholic",
        scores: { temperament: { melancholic: 3 } }
      },
      {
        text: "Menyalakan amarah kerja taktis; segera melibas habis semua revisi saat itu juga demi menaklukkan standardisasi atasan (Choleric).",
        primarySignal: "choleric",
        scores: { temperament: { choleric: 3 } }
      }
    ]
  },
  {
    id: "q070",
    target: "Temperament: Phlegmatic vs Sanguine",
    contextType: "Sendiri",
    memoryAnchor: "Menghabiskan waktu libur di sore hari sunyi",
    text: "Skenario menikmati sore seperti apakah yang paling menggambarkan kesederhanaan jiwamu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Duduk bersandar memandang riak air kolam ikan hias kakek pelan; tenang tanpa hasrat pikiran membayangkan ke mana-mana (Phlegmatic).",
        primarySignal: "phlegmatic",
        scores: { temperament: { phlegmatic: 3 } }
      },
      {
        text: "Mengadakan panggilan video berjam-jam bersama kawan sambil menyantap camilan renyah sembari membagikan cerita konyol bulanan (Sanguine).",
        primarySignal: "sanguine",
        scores: { temperament: { sanguine: 3 } }
      }
    ]
  },

  // ATTITUDINAL PSYCHE / PSYCHOSOPHY (q071 - q076)
  {
    id: "q071",
    target: "Attitudinal Psyche: Volition (Kehendak)",
    contextType: "Pekerjaan",
    memoryAnchor: "Menghadapi perebutan tampuk kekuasaan di tim besar",
    pressureType: "Persaingan kepemimpinan",
    text: "Saat rombongan kelompokmu sedang bertengkar berebut menentukan siapa ketua angkatan baru, bagaimana sikap kehendakmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku melangkah ke depan mengajukan diri secara mantap memegang kendali kepemimpinan; karena aku yakin memiliki kapasitas kemauan penataan visi yang tegar (Volisi Tinggi/1V atau 2V).",
        primarySignal: "volition-tinggi",
        antiTieSignal: "high-volition",
        interpretationTag: "Memiliki kapasitas kehendak, otonomi memimpin diri, serta keberanian mengarahkan kelompok.",
        evidenceText: "Memiliki kehendak (Volition) yang berintegritas dan tangguh.",
        scores: { psyche: { volition: 3, emotion: 0 } }
      },
      {
        text: "Aku mempersilakan siapa pun berkuasa asalkan mereka adil; aku memilih mengikuti keputusan tertulis komite asalkan tidak ditekan kaku (Volisi Rendah/3V atau 4V).",
        primarySignal: "volition-rendah",
        antiTieSignal: "low-volition",
        interpretationTag: "Sifat pasif dalam mengarahkan kepemimpinan, memilih sejalan atau mengikuti struktur luar.",
        evidenceText: "Mengorbankan kehendak otonom demi kenyamanan bersama.",
        scores: { psyche: { volition: 1 } }
      }
    ]
  },
  {
    id: "q072",
    target: "Attitudinal Psyche: Emotion",
    contextType: "Relasi",
    memoryAnchor: "Menanggapi tayangan film duka kemanusiaan",
    text: "Ketika diajak menyaksikan bersama sebuah kisah nestapa penderitaan anak-anak korban perang dunia, bagaimana dadamu bereaksi?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Dada terasa remuk terisak rindu; air mataku mengalir tulus tanpa perlu kucekik kaku demi gengsi reputasi (Emosi Tinggi).",
        primarySignal: "emotion-tinggi",
        scores: { psyche: { emotion: 3 } }
      },
      {
        text: "Aku menganalisis strategi geopolitik di balik pecahnya perang tersebut; menganggap air mata di depan umum adalah canggung (Emosi Rendah).",
        primarySignal: "emotion-rendah",
        scores: { psyche: { emotion: 1, logic: 2 } }
      }
    ]
  },
  {
    id: "q073",
    target: "Attitudinal Psyche: Logic",
    contextType: "Kelompok",
    memoryAnchor: "Menghadapi perdebatan matematis atau teologis",
    text: "Saat berhadapan dengan diskusi yang menguras logika deduktif, manakah kebiasaan analisis intelektual yang kaulakukan harian?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku bersikeras menguji kebenaran argumen lawan; dekonstruksi premis sampai kutemukan cacat penalaran yang paling samar (Logika Tinggi).",
        primarySignal: "logic-tinggi",
        scores: { psyche: { logic: 3 } }
      },
      {
        text: "Aku mengiyakan kesimpulan logis mereka asalkan tujuannya damai; merasa perdebatan konseptual berjam-jam adalah memusingkan (Logika Rendah).",
        primarySignal: "logic-rendah",
        scores: { psyche: { logic: 1 } }
      }
    ]
  },
  {
    id: "q074",
    target: "Attitudinal Psyche: Physics (Fisik)",
    contextType: "Sendiri",
    memoryAnchor: "Memelihara keindahan pakaian harian dan kesehatan tubuh",
    text: "Bagaimana cara batinmu memosisikan kesehatan jasmani bulanan serta kenyamanan busana fisik?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku sangat waswas merawat kulitku, detail serat kain kaosku, serta mengonsumsi asupan makanan bergizi teratur (Fisik Tinggi).",
        primarySignal: "physics-tinggi",
        scores: { psyche: { physics: 3 } }
      },
      {
        text: "Pakaian seadanya asalkan tidak ditangkap polisi, jam makan berantakan acak, sering melupakan kondisi kesehatan jasmani (Fisik Rendah).",
        primarySignal: "physics-rendah",
        scores: { psyche: { physics: 1 } }
      }
    ]
  },
  {
    id: "q075",
    target: "Attitudinal Psyche: Volition vs Emotion",
    contextType: "Relasi",
    memoryAnchor: "Menyikapi tuntutan tangisan kekasih",
    text: "Bila pasanganmu menangis tersedu-sedu menuntutmu merubah cita-cita karir demi tinggal bersamanya, bagaimana sikap aslimu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku merangkulnya erat menghiburnya penuh pengertian emosional, namun keputusanku mencari mimpi karir tetap tegas berjalan tak tergoyang (2V/1V + 2E/3E).",
        primarySignal: "volition-tinggi",
        scores: { psyche: { volition: 3, emotion: 1 } }
      },
      {
        text: "Aku meluluhkan mimpiku demi menghapus air matanya; tidak sanggup menahan beratnya duka emosional yang menerjang batin (Emotion Tinggi / Volisi Rendah).",
        primarySignal: "emotion-tinggi",
        scores: { psyche: { emotion: 3, volition: 1 } }
      }
    ]
  },
  {
    id: "q076",
    target: "Attitudinal Psyche: Logic vs Physics",
    contextType: "Pekerjaan",
    memoryAnchor: "Memilih rute belajar harian",
    text: "Bila diberi waktu luang harian di akhir pekan, manakah wadah kenyamanan batin yang paling kausukai?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Mendalami riset teori filsafat matematika yang rumit lewat artikel digital di layar (Logic Tinggi).",
        primarySignal: "logic-tinggi",
        scores: { psyche: { logic: 3, physics: 0 } }
      },
      {
        text: "Melatih keandalan gerakan jemari bermain piano fisik, memijat tubuh relaksasi, atau memasak resep baru (Physics Tinggi).",
        primarySignal: "physics-tinggi",
        scores: { psyche: { physics: 3, logic: 0 } }
      }
    ]
  },

  // MORAL ALIGNMENT (q077 - q082)
  {
    id: "q077",
    target: "Moral Alignment: Lawful vs Chaotic",
    contextType: "Sistem",
    memoryAnchor: "Menaati larangan mengemudi di jalanan sepi malam hari",
    pressureType: "Kepatuhan aturan formal",
    text: "Saat berkendara di malam hari yang sepi tanpa ada polisi atau kamera pantau, apakah kau bersedia berhenti demi lampu merah yang menyala lama?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku berhenti tertib sampai lampu hijau menyala; menaati aturan hukum formal tertulis adalah bentuk kesadaran luhur warga yang tertib (Lawful).",
        primarySignal: "lawful",
        antiTieSignal: "lawful-high",
        interpretationTag: "Kepatuhan tinggi pada hukum tertulis, janji formal, serta pranata sosial sistemis.",
        evidenceText: "Kepatuhan tegas pada ketertiban hukum dan instrumen sosial formal.",
        scores: { moral: { lawful: 3, chaotic: 0 }, enneagram: { "1": 1 } }
      },
      {
        text: "Aku tancap gas melewatinya secara waspada; bila keadaan fisik sekitar kosong sepi, menaati rambu mati secara kaku adalah konyol membuang waktu (Chaotic).",
        primarySignal: "chaotic",
        antiTieSignal: "chaotic-high",
        interpretationTag: "Mengutamakan fleksibilitas taktis otonom mengesampingkan kekakuan aturan birokrasi batin.",
        evidenceText: "Fleksibilitas moral otonom mengabaikan formalitas birokratis kaku.",
        scores: { moral: { chaotic: 3, lawful: 0 }, enneagram: { "7": 1 } }
      }
    ]
  },
  {
    id: "q078",
    target: "Moral Alignment: Good vs Evil",
    contextType: "Relasi",
    memoryAnchor: "Menemukan dompet berisikan tebal uang di jalanan sepi",
    text: "Saat berjalan kaki menyusuri jalanan malam sepi, kau menemukan dompet tebal terjatuh berisikan jutaan rupiah beserta kartu identitas pemiliknya yang merupakan mahasiswa miskin, apa tindakan aslimu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Segera melacak alamatnya atau menyerahkannya ke kantor polisi terdekat; mengembalikannya kepada pemilik yang bernasib malang adalah mutlak kebaikan (Good).",
        primarySignal: "good",
        antiTieSignal: "good-high",
        scores: { moral: { good: 3, evil: 0 }, enneagram: { "1": 1, "2": 1 } }
      },
      {
        text: "Mengambil uangnya untuk menutupi tagihan kosku harian yang menunggak; jika pemiliknya teledor menjatuhkan dompet, itu adalah kesalahannya sendiri (Evil/Egois).",
        primarySignal: "evil",
        antiTieSignal: "evil-high",
        scores: { moral: { evil: 3, good: 0 }, enneagram: { "8": 1 } }
      }
    ]
  },
  {
    id: "q079",
    target: "Moral Alignment: Lawful Good vs Chaotic Good",
    contextType: "Sistem",
    memoryAnchor: "Menghadapi hukum kaku yang menyiksa tunawisma lapar",
    text: "Jika seorang tunawisma miskin diadili hukuman denda karena mencuri sepotong roti demi menyelamatkan anaknya dari kematian lapar, di mana letak kebenaran bagimu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Roti tersebut tetap milik sah toko tersebut; proses hukum formal denda harus tegak, namun nanti kita patungan membayarnya secara resmi (Lawful Good).",
        primarySignal: "lawful-good",
        scores: { moral: { lawful: 2, good: 2 } }
      },
      {
        text: "Robek aturan formal denda tersebut seketika; menyelamatkan nyawa anak dari kematian lapar melampaui segala birokrasi bodoh pemilik toko (Chaotic Good).",
        primarySignal: "chaotic-good",
        scores: { moral: { chaotic: 2, good: 2 } }
      }
    ]
  },
  {
    id: "q080",
    target: "Moral Alignment: True Neutral",
    contextType: "Kelompok",
    memoryAnchor: "Menyikapi pertikaian politik dua kubu besar di media sosial",
    text: "Saat linimasa media sosial didera pertempuran kampanye politik dua kubu capres yang saling menjatuhkan dengan kebencian, bagaimana caramu bernavigasi?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku mematikan notifikasi aplikasi gawai; memilih mengurusi kebun hias rumahku, menolak berpihak pada intrik politik yang merusak ketenangan batin harian (True Neutral).",
        primarySignal: "true-neutral",
        scores: { moral: { lawful: 1, chaotic: 1, good: 1 }, enneagram: { "9": 3 } }
      },
      {
        text: "Aku ikut membagikan opini tajam demi mematahkan kepalsuan argumen faksi jahat; tidak membiarkan kebohongan melenggang bebas tanpa perlawanan sengit (Active).",
        primarySignal: "active-alignment",
        scores: { moral: { good: 1 } }
      }
    ]
  },
  {
    id: "q081",
    target: "Moral Alignment: Neutral Evil",
    contextType: "Pekerjaan",
    memoryAnchor: "Menghadapi rekan kerja lamban",
    text: "Bila ada rekan kerjamu yang dikeluarkan dari kantor karena tidak mampu mengikuti ritme kerja, bagaimana hatimu merespons kabar duka itu secara jujur?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Itu adalah realitas kompetisi industri; siapa yang lambat tertinggal akan tersingkir sewajarnya, yang penting beban pekerjaanku kini tidak ikut tersumbat (Neutral Evil).",
        primarySignal: "neutral-evil",
        scores: { moral: { evil: 3, lawful: 1 } }
      },
      {
        text: "Aku merasa sedih dan berniat membantunya mencarikan jaringan lowongan kerja baru di luar kantor secara sukarela (Neutral Good).",
        primarySignal: "neutral-good",
        scores: { moral: { good: 3 } }
      }
    ]
  },
  {
    id: "q082",
    target: "Moral Alignment: Lawful Evil",
    contextType: "Pekerjaan",
    memoryAnchor: "Menggunakan cela kelalaian rekan untuk promosi jabatan",
    text: "Jika supervisor menanyakan kesalahan fatal tim bulanan, dan ternyata itu adalah murni kesalahan saingan terberatmu dalam promosi jabatan, apa tindakanmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku memaparkan lampiran kesalahannya secara tertulis, formal, rapi, menyajikannya sesuai peraturan tata tertib kantor agar posisinya segera dicopot resmi (Lawful Evil).",
        primarySignal: "lawful-evil",
        scores: { moral: { evil: 3, lawful: 3 } }
      },
      {
        text: "Aku mengajak sainganku tersebut berdiskusi tertutup, membantunya menambal revisi laporan tersebut sebelum atasan menyadari lubang kegagalan kami (Good).",
        primarySignal: "good",
        scores: { moral: { good: 3 } }
      }
    ]
  },

  // CONTROL QUESTIONS: BIAS & STRESS DETECTORS (q083 - q090)
  {
    id: "q083",
    target: "Control: Ideal-Self Bias Detector",
    contextType: "Sendiri",
    memoryAnchor: "Membaca tingkat kedewasaan diri sendiri",
    pressureType: "Tuntutan kesucian moral",
    text: "Bila kaumerenungkan perilakumu sehari-hari secara khusyuk, kalimat kejujuran batin mana yang paling mewakili kondisi aslimu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku selalu bertindak luhur, dewasa, penuh maaf tulus kepada musuhammad, serta tidak pernah melahirkan dengki batin harian (Bias Tinggi).",
        primarySignal: "bias-tinggi",
        antiTieSignal: "idealized-self-image",
        interpretationTag: "Memilih jawaban yang cenderung mulia dan mendekati kesempurnaan imajiner ideal.",
        evidenceText: "Kecenderungan memproyeksikan citra diri mulia (idealized-self).",
        scores: { bias: 3 }
      },
      {
        text: "Aku terkadang malas bangun pagi, menyembunyikan kekesalan batin dibalik senyum sinis, pernah berbohong kecil demi keselamatan harian (Kejujuran Autentik).",
        primarySignal: "bias-rendah",
        antiTieSignal: "genuine-self",
        interpretationTag: "Berani mengakui kelemahan, kelalaian fisik dasar harian, serta watak manusia sejati.",
        evidenceText: "Menjawab dengan kejujuran autentik mengenali batas kemanusiaan diri.",
        scores: { bias: 0 }
      }
    ]
  },
  {
    id: "q084",
    target: "Control: Stress-Induced Pattern Detector",
    contextType: "Fisik",
    memoryAnchor: "merasakan otot tubuh di malam hari yang sepi",
    pressureType: "Ketegangan urat saraf",
    text: "Bagaimanakah kondisi tegang otot-otot di sekujur tengkuk, bahu, serta derap nafas fisik harianmu akhir-akhir ini?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Tengkukku terasa kaku tegang, sulit memejamkan mata nyenyak di malam hari, derap fasad nafasku terasa buru-buru tertekan (Stres Tinggi).",
        primarySignal: "stress-tinggi",
        interpretationTag: "Adanya akumulasi kecemasan fisik jasmani kronis dalam mengarahkan tindakan.",
        evidenceText: "Detektor mendeteksi tingkat ketegangan kronis yang tinggi.",
        scores: { stress: 3 }
      },
      {
        text: "Tubuhku terasa ringan, sirkulasi pernapasan lambat damai, memejamkan mata tidur dengan kepuasan batin yang tenang (Stres Rendah).",
        primarySignal: "stress-rendah",
        scores: { stress: 0 }
      }
    ]
  },
  {
    id: "q085",
    target: "Control: Ideal-Self Bias Detector",
    contextType: "Relasi",
    memoryAnchor: "Menilai kemarahan batin saat dikecewakan teman",
    text: "Jujurlah dalam batinmu, pernahkah kau diam-diam berharap ada kawan dekatmu tertimpa musibah kecil agar ia sadar pentingnya nasihatmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Rasa jahat seperti itu tidak pernah setitik pun melintas di benakku; doaku selalu bersih murni bagi kesuksesan musuhammadku (Bias Tinggi).",
        primarySignal: "bias-tinggi",
        scores: { bias: 3 }
      },
      {
        text: "Pernah, samar-samar terlintas sekelebat kekesalan batin yang menginginkan dia sadar melalui benturan kepedihan nyata (Kejujuran Autentik).",
        primarySignal: "bias-rendah",
        scores: { bias: 0 }
      }
    ]
  },
  {
    id: "q086",
    target: "Control: Stress Detector",
    contextType: "Kelompok",
    memoryAnchor: "Menghadapi tumpukan notifikasi pesan rombongan",
    text: "Ketika gila-gilaan tumpukan pesan singkat masuk ke dalam gawai pribadimu di sore hari menjelang magrib, apa reaksi spontan tubuhmu?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Aku ingin membanting gawaiku ke lantai; rasanya tumpukan kata tersebut melumat habis sisa energi fungsional kepalaku yang lelah (Stres Tinggi).",
        primarySignal: "stress-tinggi",
        scores: { stress: 3 }
      },
      {
        text: "Aku membukanya pelan satu demi satu sembari memilah mana yang penting tanpa didera gemuruh pusing kepala (Stres Rendah).",
        primarySignal: "stress-rendah",
        scores: { stress: 0 }
      }
    ]
  },
  {
    id: "q087",
    target: "Control: Ideal-Self Bias Detector",
    contextType: "Pekerjaan",
    memoryAnchor: "Menilai ketulusan bekerja sukarela",
    text: "Apakah kau benar-benar ikhlas mengorbankan waktu senggang emas libur mingguanmu demi membantu atasan secara sukarela tanpa menginginkan promosi atau pujian?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Iya, mengabdi tulus kepada kemajuan organisasi secara sukarela tanpa pamrih adalah watak murni hidupku sehari-hari (Bias Tinggi).",
        primarySignal: "bias-tinggi",
        scores: { bias: 3 }
      },
      {
        text: "Tidak, aku melakukannya agar atasan melihat dedikasiku demi jalur aman kelangsungan karir milikku kelak (Kejujuran Autentik).",
        primarySignal: "bias-rendah",
        scores: { bias: 0 }
      }
    ]
  },
  {
    id: "q088",
    target: "Control: Stress Detector",
    contextType: "Pikiran",
    memoryAnchor: "Mengulang-ulang ucapan salah di kamar mandi",
    text: "Seberapa sering kau mengulang kejadian salah bicara atau kesalahan masa lalu di kepalamu saat sedang sendirian mandi?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Sangat sering, kepalaku berputar liar menyesali skenario masa lalu sampai dadaku sesak menahan malu sendirian (Stres Tinggi).",
        primarySignal: "stress-tinggi",
        scores: { stress: 3 }
      },
      {
        text: "Jarang sekali; sebuah kesalahanku yang menguap di hari kemarin tidak memiliki kawat penahan kenyamanan langkahku hari ini (Stres Rendah).",
        primarySignal: "stress-rendah",
        scores: { stress: 0 }
      }
    ]
  },
  {
    id: "q089",
    target: "Control: Ideal-Self Bias Detector",
    contextType: "Relasi",
    memoryAnchor: "Menahan rasa iri atas kesuksesan saudara kandung",
    text: "Pernahkah kau merasakan riak iri hati yang samar saat saudara atau sepupu dekat memamerkan mobil mewah barunya di depan keluarga besar?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Tidak pernah, aku sungguh bersujud syukur merayakan kelimpahan saudara kandungku dengan hati yang lapang penuh kasih (Bias Tinggi).",
        primarySignal: "bias-tinggi",
        scores: { bias: 3 }
      },
      {
        text: "Pernah, terbersit rasa membandingkan kedudukan finansial serta bertanya mengapa jalanku terasa lebih terjal melelahkan (Kejujuran Autentik).",
        primarySignal: "bias-rendah",
        scores: { bias: 0 }
      }
    ]
  },
  {
    id: "q090",
    target: "Control: Stress Detector",
    contextType: "Fisik",
    memoryAnchor: "Menilai daya tahan tubuh menghadapi flu dingin",
    text: "Seberapa cepat tubuhmu mendadak terserang sariawan, radang tenggorokan, atau flu ringan dalam satu bulan terakhir ini?",
    reminder: "Pilih yang paling sering terjadi, bukan yang paling indah.",
    options: [
      {
        text: "Sangat cepat; imunitas tubuh rasanya anjlok total, berulang kali aku meminum obat pereda nyeri fisik akibat lelah (Stres Tinggi).",
        primarySignal: "stress-tinggi",
        scores: { stress: 3 }
      },
      {
        text: "Daya tahan fisikku sangat kokoh bugar; aku berjalan tegak bertenaga penuh tanpa sariawan mengganggu kenyamanan mengunyah (Stres Rendah).",
        primarySignal: "stress-rendah",
        scores: { stress: 0 }
      }
    ]
  }
];
