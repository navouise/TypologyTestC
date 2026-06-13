/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CognitiveFunction, MBTIType, EnneagramType, BigFiveTrait, Temperament, SocionicsType, MoralAlignment } from '../types';

export interface MBTIProfile {
  name: string;
  title: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  growthAdvice: string[];
  developmentEnv: string;
  exhaustingEnv: string;
}

export const MBTI_PROFILES: { [key in MBTIType]: MBTIProfile } = {
  INTJ: {
    name: 'INTJ',
    title: 'Arsitek Pikiran',
    description: 'Kau adalah orang yang melihat segala sesuatu sebagai sistem yang saling terhubung. Hidupmu adalah pencarian makna jangka panjang, didorong oleh gambaran batin yang tenang namun kuat (Ni), yang kemudian kau wujudkan menggunakan logika yang dingin, terstruktur, dan efisien (Te). Kau tidak menyukai kekacauan acak dan selalu ingin menyederhanakan kompleksitas menjadi strategi yang mapan. Namun, dalam relasi dekat, terkadang kau butuh waktu lama untuk memproses perasaan terdalammu (Fi), dan sering kali melewatkan detail fisik saat terlalu fokus pada konsep abstrak (Se).',
    strengths: ['Analisis strategis jangka panjang yang mendalam', 'Sikap mandiri dan tangguh terhadap kritik', 'Kemauan menyederhanakan masalah rumit', 'Konsisten dalam mengejar visi personal'],
    weaknesses: ['Cenderung sulit mempercayai cara kerja orang lain', 'Kurang peka terhadap detail lingkungan fisik saat tertekan', 'Merasa canggung atau menarik diri saat mendiskusikan emosi subjektif secara spontan', 'Tampak dingin atau tidak komunikatif bagi orang di sekitarmu'],
    growthAdvice: ['Belajarlah sesekali melepaskan kendali dan menikmati momen yang sedang berjalan tanpa harus menganalisis masa depan.', 'Hargai proses emosional orang lain meskipun menurutmu tidak taktis atau kurang logis.', 'Sampaikan rencana kasarmu lebih awal agar orang lain bisa mengerti sudut pandangmu tanpa harus menebak-nebak.'],
    developmentEnv: 'Lingkungan mandiri dengan kebebasan penuh dalam merancang struktur kerja, dikelilingi oleh rekan yang menghargai kompetensi intelektual tanpa drama interpersonal.',
    exhaustingEnv: 'Lingkungan yang menuntut jawaban instan tanpa memberikan waktu berpikir, penuh dengan aturan birokrasi acak tanpa tujuan rasional yang jelas.'
  },
  INFJ: {
    name: 'INFJ',
    title: 'Pembimbing Jiwa',
    description: 'Kau bergerak di dunia berdasarkan pemahaman samar yang mendalam tentang potensi manusia dan arah masa depan (Ni). Kau memiliki radar alami yang sangat peka terhadap dinamika perasaan orang lain, keselarasan sosial, serta suasana emosi di ruangan tertentu (Fe). Kau sering kali membawa beban emosional yang bukan milikmu hanya karena ingin menjaga kedamaian. Di balik kelembutanmu, terdapat pikiran yang terus menganalisis dan menyusun teka-teki logika batin (Ti). Tantangan terbesarmu adalah menyeimbangkan idealisme batin dengan realitas fisik yang sering kali terasa kasar dan berisik (Se).',
    strengths: ['Peka terhadap perasaan dan motif terselubung orang lain', 'Idealisme yang mendalam untuk membawa kebaikan', 'Kemampuan merumuskan masa depan yang bermakna bagi tim', 'Pendengar yang setia dan penuh pemahaman mendalam'],
    weaknesses: ['Mudah merasa lelah secara mental akibat menyerap emosi orang sekitar secara berlebihan', 'Cenderung menyimpan masalah sendiri karena takut membebani orang lain', 'Mudah kecewa saat kenyataan hidup tidak sesuai dengan idealisme batinmu', 'Sering mengabaikan kebutuhan jasmani hingga tubuh terasa lelah'],
    growthAdvice: ['Tarik batas tegas antara emosi orang lain dengan emosimu sendiri; kau tidak berkewajiban menyembuhkan setiap luka sosial.', 'Ungkapkan apa yang kau butuhkan secara tertulis atau lisan sebelum rasa lelah berubah menjadi sikap dingin yang tiba-tiba.', 'Luangkan waktu untuk berkegiatan fisik sederhana—berjalan kaki tanpa ponsel atau memasak—untuk menenangkan pikiran.'],
    developmentEnv: 'Ruang tenang yang didukung oleh kerja sama tulus, di mana ide-ide kreatif dan keinginan membantu sesama dihargai tanpa persaingan yang agresif.',
    exhaustingEnv: 'Lingkungan kerja bising yang penuh intrik politik, manipulasi emosional, atau ruang tanpa privasi yang menuntut interaksi sosial tanpa henti.'
  },
  ENTJ: {
    name: 'ENTJ',
    title: 'Panglima Strategis',
    description: 'Kau dilahirkan untuk mengorganisasi keadaan, mengarahkan sumber daya, dan memimpin perubahan secara nyata (Te). Bagimu, rintangan adalah tantangan sistemik yang harus didekonstruksi menggunakan logika objektif. Kau didukung oleh intuisi jangka panjang yang tajam (Ni), memungkinkanmu melihat ke mana arah tujuan kelompok sebelum orang lain menyadarinya. Namun, dalam mengejar efisiensi, kau bisa mengabaikan nilai-nilai pribadi yang halus serta perasaan subjektif anggota tim (Fi). Kau juga rentan bertindak keras atau tergesa-gesa saat merasa situasi di sekitarmu berjalan lamban (Se).',
    strengths: ['Pengambil keputusan yang cepat, tegas, dan berorientasi pada masa depan', 'Organisator andal yang mampu menyusun sistem kerja efisien', 'Kemampuan membakar semangat orang lain untuk mencapai target besar', 'Sikap objektif dalam melihat kegagalan sebagai bahan evaluasi'],
    weaknesses: ['Bisa tampak mendominasi atau tidak sabar terhadap proses belajar orang lain', 'Sering kali meremehkan aspek emosional dalam situasi konflik', 'Kesulitan mengakui rasa lelah atau kelemahan diri di hadapan kelompok', 'Cenderung memaksakan standar efisiensimu kepada hubungan pribadi'],
    growthAdvice: ['Dengarkan masukan dari orang-orang yang memiliki pendekatan pelan atau subjektif sebelum memutuskan masa depan tim.', 'Sediakan waktu khusus untuk berhenti sejenak dan memeriksa kesehatan batin serta nilai pribadi yang penting bagimu.', 'Latihlah caramu memuji usaha, bukan hanya melihat hasil akhir pekerjaan.'],
    developmentEnv: 'Tempat dengan tantangan skala besar, penuh dinamika profesional kompeten yang menyukai strategi taktis serta kebebasan mutlak untuk memimpin perubahan.',
    exhaustingEnv: 'Lingkungan yang tidak teratur, lambat, dipimpin oleh orang-orang sentimentil yang menolak perubahan karena kenyamanan emosional masa lalu.'
  },
  ENFJ: {
    name: 'ENFJ',
    title: 'Katalisator Pertumbuhan',
    description: 'Fokus utamamu adalah menyatukan orang, membangun kesepakatan sosial, serta membimbing pertumbuhan batin lingkaran terdekatmu (Fe). Kau secara naluriah memahami apa yang menyatukan manusia dan bagaimana menciptakan keharmonisan sejati. Dengan dukungan intuisi gambaran besar (Ni), kau mampu melihat potensi emas dalam diri seseorang sebelum mereka sendiri menyadarinya. Namun, kecenderunganmu untuk selalu menjaga suasana hati orang lain bisa membuatmu lelah batin jika tidak dihargai. Tantangan terbesarmu adalah meredam rasa cemas jika ada konflik (Ti), serta belajar menghadapi realitas fisik saat kenyataan tidak sesuai harapan (Se).',
    strengths: ['Sangat karismatik dan luar biasa dalam komunikasi interpersonal', 'Mampu menciptakan rasa aman bagi orang lain untuk berbagi cerita', 'Pendorong persatuan kelompok yang efektif', 'Mendahulukan harmoni sosial tanpa manipulasi negatif'],
    weaknesses: ['Mudah merasa bersalah secara berlebihan jika ada pertengkaran di sekitarmu', 'Cenderung mencampuri urusan orang lain dengan niat baik yang mengabaikan batasan pribadi', 'Mengukur harga diri berdasarkan validasi sosial atau keberhasilan membimbing orang lain', 'Sering memendam kekesalan batin demi menjaga permukaan yang damai'],
    growthAdvice: ['Sadarilah bahwa kau tidak bisa menyelamatkan atau membuat semua orang senang; izinkan orang lain mengalami kegagalannya sendiri.', 'Berikan ruang bagi dirimu untuk berbeda pendapat secara tegas tanpa merasa bersalah.', 'Periksa kembali alasan logismu sebelum terburu-buru berkorban untuk masa depan orang lain.'],
    developmentEnv: 'Lingkungan kolaboratif yang hangat, terbuka, penuh apresiasi aktif terhadap kontribusi emosional, serta sarat komunikasi dua arah.',
    exhaustingEnv: 'Tempat dingin dan berorientasi murni pada data angka di mana orang-orang saling bersaing menjatuhkan secara terang-terangan tanpa nilai moral.'
  },
  INTP: {
    name: 'INTP',
    title: 'Arsitek Teori',
    description: 'Kau hidup di dunia konsep yang diatur oleh logika batin yang sangat presisi (Ti). Kau selalu ingin memahami bagaimana segala hal bekerja—mulai dari hukum alam hingga sistem sosial—melalui eksplorasi berbagai kemungkinan alternatif (Ne). Kau tidak menyukai kesimpulan terburu-buru dan lebih memilih membiarkan pikiran terbuka demi teori yang lebih akurat. Di sisi lain, rutinitas fisik harian yang monoton sering kali terasa membebani (Si), dan interaksi emosional yang intens atau tuntutan keharmonisan kelompok yang dipaksakan (Fe) dapat membuatmu menarik diri sepenuhnya.',
    strengths: ['Analisis kritis yang objektif, orisinal, dan sangat mendalam', 'Mampu melihat celah logika dalam argumen atau sistem yang dianggap mapan', 'Terbuka terhadap perspektif tidak biasa tanpa bias emosional', 'Pendekatan pemecahan masalah dengan solusi tidak terduga'],
    weaknesses: ['Cenderung terlalu lama menganalisis hingga kehilangan momentum untuk bertindak nyata', 'Sulit menerjemahkan pikiranmu yang rumit menjadi kalimat yang dimengerti awam', 'Merasa tidak nyaman menghadapi tangisan atau tekanan perasaan orang lain', 'Mengabaikan detail praktis harian seperti jadwal makan atau kerapian fisik'],
    growthAdvice: ['Batasi waktu berpikirmu dan mulailah membuat cetak biru awal yang bisa langsung dieksekusi, meskipun belum 100% sempurna.', 'Belajarlah menghargai emosi sosial sebagai variabel nyata dalam sistem kehidupan manusia.', 'Luangkan waktu untuk merapikan kembali rutinitas fisik sederhanamu.'],
    developmentEnv: 'Laboratorium ide atau tim riset fleksibel tanpa aturan birokrasi kaku, di mana rasa ingin tahu yang murni dihargai di atas formalitas kantoran.',
    exhaustingEnv: 'Struktur birokrasi tradisional yang kaku, menuntut kepatuhan buta pada aturan harian atau dipaksa melakukan basa-basi interpersonal terus-menerus.'
  },
  INFP: {
    name: 'INFP',
    title: 'Penjaga Nilai Sunyi',
    description: 'Kau bergerak berdasarkan kompas moral batin yang sangat kuat, autentik, dan tidak mau dikompromikan (Fi). Kau mencari keselarasan penuh antara tindakan harianmu dengan nilai-nilai yang kau yakini benar. Melalui imajinasimu (Ne), kau melihat dunia penuh dengan makna tersirat, puisi kehidupan, duka manusia, dan keindahan ideal. Bagimu, kepura-puraan sosial adalah hal yang paling melelahkan. Namun, karena terlalu fokus pada harmoni internal, kau rentan mengalami kesulitan beradaptasi dengan dunia luar yang menuntut hasil taktis cepat (Te), serta bisa terjebak meratapi masa lalu yang nyaman namun tidak mendatangkan pertumbuhan (Si).',
    strengths: ['Integritas moral dan komitmen mendalam terhadap kebenaran batin', 'Imajinasi kaya yang mampu menghasilkan karya seni atau wawasan kemanusiaan orisinal', 'Empati mendalam terhadap penderitaan makhluk lain yang terasing', 'Terbuka terhadap keragaman cara hidup manusia'],
    weaknesses: ['Mudah merasa tersinggung secara pribadi atas kritik objektif terhadap hasil kerjamu', 'Menghindari konflik dengan cara berdiam diri atau menarik diri tanpa penjelasan', 'Kesulitan menyusun rencana teratur atau menyelesaikan tugas praktis terstruktur', 'Rentan berkejaran dengan bayangan masa lalu atau versi dirimu yang jauh dari kenyataan'],
    growthAdvice: ['Cobalah memisahkan kritik terhadap hasil kerjamu dari nilai dirimu sebagai seorang manusia.', 'Jangan tunda membicarakan rasa tidak nyamanmu sebelum hal itu mengkristal menjadi kemarahan dingin yang diam-diam.', 'Susunlah langkah kecil konkret harian untuk mewujudkan mimpimu secara realistis.'],
    developmentEnv: 'Lingkungan yang memberikan ruang ekspresi orisinal tanpa paksaan kompetisi agresif, di mana nilai-nilai kemanusiaan dijunjung tinggi.',
    exhaustingEnv: 'Lingkungan korporat yang keras, menuntut hasil keuntungan tanpa mempedulikan etika kerja, atau iklim kerja yang penuh kepura-puraan diplomasi sosial.'
  },
  ENTP: {
    name: 'ENTP',
    title: 'Inovator Pembangkang',
    description: 'Kau adalah petualang intelektual yang selalu mencari kemungkinan baru, pola tersembunyi, serta cara-cara tidak terduga untuk merombak situasi yang membosankan (Ne). Kau menyukai perdebatan konseptual bukan untuk bertengkar, melainkan untuk melatih kelenturan logika batinmu (Ti). Bagimu, tidak ada konsep yang terlalu suci untuk dipertanyakan. Tantangan terbesarmu adalah membangun keselarasan interpersonal yang tulus dengan orang-orang di sekitarmu tanpa terkesan memprovokasi suasana hati mereka (Fe). Selain itu, detail administratif dan rutinitas berulang adalah musuhammad terbesarmu yang ingin kau hindari (Si).',
    strengths: ['Sangat cepat menangkap ide baru dan membuat koneksi tidak terduga', 'Menyukai tantangan berat dan sanggup berimprovisasi dengan cepat', 'Berpikir terbuka dan toleran terhadap perbedaan pandangan intelektual', 'Retorika komunikasi yang lincah dan persuasif'],
    weaknesses: ['Cenderung cepat bosan setelah teka-teki konseptual terpecahkan, meninggalkan eksekusi harian terbengkalai', 'Bisa tampak berdebat tanpa empati hanya demi membuktikan kebenaran logika', 'Kesulitan mematuhi aturan standar praktis yang menurutmu usang', 'Meremehkan detail kecil penting yang akhirnya merusak kestabilan proyek'],
    growthAdvice: ['Pastikan kau berkolaborasi dengan orang yang andal dalam penyelesaian detail, dan belajarlah menghargai kerja keras mereka menyelesaikan idemu.', 'Perhatikan perasaan lawan bicaramu sebelum melontarkan kritik atau candaan tajam.', 'Satu ide matang yang diselesaikan sampai akhir jauh lebih berharga daripada sepuluh ide cemerlang yang ditinggalkan di tengah jalan.'],
    developmentEnv: 'Tempat dengan iklim diskusi bebas, dinamis, mengapresiasi inovasi radikal, serta memberikan ruang eksperimen tanpa terlalu banyak aturan berpakaian atau jam kerja.',
    exhaustingEnv: 'Pekerjaan rutin berulang dengan kepatuhan administratif tinggi, tanpa ruang diskusi, dikelilingi oleh orang-orang sensitif yang menganggap pertanyaan kritis sebagai pembangkangan sosial.'
  },
  ENFP: {
    name: 'ENFP',
    title: 'Penjelajah Jiwa Bebas',
    description: 'Dunia bagimu adalah kanvas penuh dengan potensi kolaborasi manusia, makna tersembunyi, dan petualangan batin yang menarik (Ne). Kau membawa kehangatan alami yang menyemangati orang di sekitarmu, didorong oleh integritas emosi personal yang jujur (Fi). Kau menyukai hubungan mendalam yang melampaui obrolan basa-basi. Namun, karena pikiranmu selalu melompat ke ide-ide baru, kau sering kali kesulitan mempertahankan konsistensi pelaksanaan rencana kerjamu (Te). Kau juga rentan terbebani oleh detail fisik berulang dan bayang-bayang kegagalan masa lalu saat energimu menurun drastic (Si).',
    strengths: ['Kemampuan menginspirasi dan membangun komunikasi interpersonal yang mendalam', 'Sangat kreatif dengan ide-ide segar tentang interaksi sosial atau konsep kerja', 'Melihat sisi baik dan potensi unik dalam diri setiap orang', 'Fleksibel dan mampu beradaptasi cepat dengan perubahan mendadak'],
    weaknesses: ['Kesulitan menjaga fokus jangka panjang pada satu rencana monoton', 'Mudah menguras energimu sendiri karena tidak tega menolak permintaan bantuan', 'Sering kali membuat komitmen berlebihan tanpa mengukur kemampuan waktu nyata', 'Rentan merasa sangat sedih atau terasing saat nilai autentikmu disalahpahami'],
    growthAdvice: ['Latihlah dirimu untuk menulis skala prioritas sebelum menyetujui ajakan baru dari orang lain.', 'Berikan ruang bagi dirimu untuk rehat sejenak dari aktivitas sosial intens guna memeriksa apakah tindakanmu masih searah dengan batinmu.', 'Selesaikan tugas administratif kecil harian sesegera mungkin agar tidak menjadi beban pikiran yang menumpuk.'],
    developmentEnv: 'Komunitas dinamis, kreatif, penuh dengan interaksi manusia yang tulus, di mana ide-ide eksperimental didukung tanpa mikro-manajemen.',
    exhaustingEnv: 'Lingkungan formal yang dingin, berorientasi penuh pada regulasi tertulis kaku tanpa ruang ekspresi diri, atau tempat kerja yang dipenuhi konflik interpersonal tanpa solusi damai.'
  },
  ISTJ: {
    name: 'ISTJ',
    title: 'Penjaga Tradisi Setia',
    description: 'Kau adalah pilar kestabilan yang andal, bergerak berdasarkan gudang pengalaman masa lalu, detail konkret yang akurat, serta rasa tanggung jawab tinggi (Si). Kau menghargai ketertiban, kejelasan struktur, nilai-nilai mapan, dan janji yang ditepati. Kau menyusun kehidupan fisik dan kerjamu memakai logika objektif yang teratur (Te). Bagi sekitarmu, kau adalah sosok yang tenang dan tidak banyak menuntut pujian. Di sisi lain, kau butuh waktu lama untuk bisa menerima perubahan konseptual mendadak yang tidak memiliki landasan bukti fisik (Ne), serta sering menyimpan perasaan subjektifmu rapat-rapat demi ketenangan harian (Fi).',
    strengths: ['Sangat diandalkan, disiplin tinggi, dan menghormati komitmen nyata', 'Akurasi luar biasa terhadap detail, data sejarah, dan prosedur organisasi', 'Tenang dalam menyusun langkah praktis menghadapi situasi kacau', 'Konsistensi tinggi dalam merawat hubungan jangka panjang'],
    weaknesses: ['Cenderung kaku dan waswas menghadapi perubahan rencana yang tiba-tiba', 'Bisa menghakimi orang lain yang memiliki gaya hidup bebas atau kurang teratur', 'Kesulitan mengekspresikan dukungan emosional secara spontan di hadapan orang dekat', 'Sering memikul seluruh beban pekerjaan sendirian karena merasa orang lain kurang andal'],
    growthAdvice: ['Cobalah membuka diri terhadap saran alternatif yang tidak memiliki preseden kejadian masa lalu; masa depan terkadang butuh cara baru.', 'Latihlah dirimu mengekspresikan perhatian melalui kata-kata sederhana, bukan hanya melalui tindakan praktis.', 'Ingatlah bahwa delegasi tugas adalah bagian penting dari efisiensi sejati; tidak semua hal harus berada di pundakmu.'],
    developmentEnv: 'Lingkungan yang terstruktur rapi dengan deskripsi tugas yang jelas, menghargai kerja keras konsisten, jadwal yang dapat diprediksi, serta komunikasi formal yang sopan.',
    exhaustingEnv: 'Tempat kerja serbakacau tanpa aturan penugasan yang jelas, penuh kejutan rencana setiap jam, dikelilingi oleh rekan-rekan yang sering melanggar janji santai.'
  },
  ISFJ: {
    name: 'ISFJ',
    title: 'Pelindung Sunyi',
    description: 'Kau mengabdikan dirimu untuk menjaga kenyamanan fisik orang lain, mengingat detail-detail masa lalu mereka yang berharga, serta memelihara tradisi keersamaan yang hangat (Si). Kau menyerap dinamika sosial sekitarmu dan secara alami berusaha meredam ketegangan emosi antarsesama demi keharmonisan permukaan (Fe). Kau adalah pendengar yang lembut, selalu siap membantu di balik layar tanpa ingin menjadi pusat perhatian. Namun, karena terlalu fokus menjaga kenyamanan masa lalu, kau bisa menjadi sangat cemas terhadap skenario buruk masa depan yang belum tentu terjadi (Ne), serta rentan kesulitan menyuarakan pendapat logismu saat berhadapan dengan tuntutan melayani (Ti).',
    strengths: ['Kepekaan tinggi terhadap detail kebutuhan fisik dan kenyamanan orang terdekat', 'Sangat berdedikasi, sabar, dan loyal dalam jangka panjang', 'Sikap hangat yang membuat lingkungan sekitar terasa bersahabat', 'Andal dalam tugas praktis yang membutuhkan kerapian dan keteraturan nyata'],
    weaknesses: ['Sulit berkata "tidak" pada tuntutan orang lain hingga energimu habis', 'Rentan memendam kekecewaan secara diam-diam karena enggan memicu konflik terbuka', 'Mengalami kecemasan berlebih saat membayangkan masa depan yang tidak pasti', 'Mengorbankan kesehatan fisik atau batin sendiri demi mengurus orang sekitarmu'],
    growthAdvice: ['Batasi bantuanmu; menolak untuk merawat masalah orang lain yang menyalahgunakan kebaikanmu adalah bentuk perawatan diri terbaik.', 'Suarakan apa yang kau pikirkan sebelum rasa tertekan menumpuk dan pecah dalam bentuk air mata tersembunyi atau kritik dingin.', 'Berikan ruang bagi dirimu untuk menikmati hobi personal tanpa merasa bersalah bahwa kau sedang mengabaikan orang lain.'],
    developmentEnv: 'Tempat dengan iklim kerja sama yang ramah, menghargai pengabdian di balik layar, penuh kenyamanan fisik, tradisi berkala, serta bebas dari persaingan agresif.',
    exhaustingEnv: 'Lingkungan kompetitif berpola gesekan konstan di mana orang-orang saling memanfaatkan untuk promosi jabatan cepat tanpa kepedulian tulus.'
  },
  ESTJ: {
    name: 'ESTJ',
    title: 'Sutradara Lapangan',
    description: 'Kau adalah pembangun tatanan sosial yang bertindak berdasarkan logika objektif, efisiensi nyata, rancangan operasional teratur, serta standardisasi yang jelas (Te). Kau mengumpulkan fakta sejarah, merancang aturan main, memastikan semua orang melakukan tugas mereka sesuai peran masing-masing (Si). Bagimu, rasa hormat didapatkan dengan kerja keras nyata dan kejujuran tanpa tedeng aling-aling. Namun, caramu yang lugas bisa terasa terlalu kaku bagi orang-orang dengan pendekatan halus (Fi). Kau juga rentan merasa cemas saat kehilangan kendali atas jalannya situasi harian (Ne).',
    strengths: ['Sangat teratur, efisien, tegas, dan andal dalam manajemen kelompok', 'Kepatuhan tinggi pada komitmen, nilai moral, dan integritas kerja nyata', 'Kemampuan merapikan situasi berantakan menjadi langkah taktis operasional', 'Berani berbicara jujur demi kebaikan jangka panjang kelompok'],
    weaknesses: ['Mudah terkesan menuntut standar tinggi kepada orang terdekat', 'Sulit memahami sudut pandang emosional subjektif yang menurutmu tidak praktis', 'Bisa memaksakan aturan tradisional secara membabi buta tanpa melihat konteks khusus', 'Menjadi sangat tegang dan tidak sabar saat tim tidak bergerak secepat standarmu'],
    growthAdvice: ['Coba dengarkan penjelasan emosional dari orang lain tanpa langsung memotongnya dengan solusi logis praktis.', 'Ingatlah bahwa manusia bukan mesin; mereka memiliki ritme, kelemahan, dan batas energi yang berbeda-beda.', 'Berikan pujian yang tulus atas kontribusi emosional rekan kerjamu, bukan hanya saat mereka menyelesaikan target angka.'],
    developmentEnv: 'Organisasi dengan jalur komando yang jelas, menghargai keteraturan fisik, kepemimpinan taktis, target nyata, serta disiplin pelaksanaan tugas kerja sehari-hari.',
    exhaustingEnv: 'Lingkungan spekulatif yang serbacair tanpa struktur kepemimpinan, penuh dengan rencana abstrak yang sering berubah di tengah jalan tanpa hasil fisik jelas.'
  },
  ESFJ: {
    name: 'ESFJ',
    title: 'Tuan Rumah Sosial',
    description: 'Kau hidup untuk menciptakan ruang kebersamaan yang hangat, ramah, dan selaras secara emosional bagi semua orang di sekitarmu (Fe). Kau sangat peka terhadap perubahan suasana hati lingkaran terdekatmu dan secara aktif merawat kesejahteraan sosial kelompok melalui tindakan pengabdian praktis (Si). Bagimu, keluarga, komunitas, dan persahabatan adalah hal sakral yang harus dijaga dari konflik internal. Tantangan terbesarmu adalah meredam kekhawatiran berlebihan tentang apa kata orang lain mengenai dirimu, serta melatih analisis kritis objektif batin tanpa takut merusak kedamaian kelompok (Ti).',
    strengths: ['Luar biasa dalam membangun kebersamaan sosial, ramah, dan peka', 'Sangat terstruktur, andal merawat jadwal harian, dan penuh dedikasi nyata', 'Menyediakan dukungan emosional dan bantuan fisik nyata dengan sukacita', 'Pelindung keharmonisan kelompok terkecil'],
    weaknesses: ['Terlalu mengandalkan persetujuan sosial untuk menentukan nilai diri sendiri', 'Bisa bersikap defensif atau sangat terluka saat menerima kritik objektif', 'Sulit beradaptasi dengan perubahan pola kerja atau gagasan eksperimental baru yang membongkar tradisi', 'Cenderung memendam pikiran kritis karena takut menyinggung kesepakatan kelompok'],
    growthAdvice: ['Sadarilah bahwa ketidaksepakatan atau kritik dari orang lain bukanlah akhir dari hubungan, melainkan bagian dari kedewasaan interaksi.', 'Latihlah dirimu menilai sesuatu secara objektif dan mandiri, terlepas dari apakah kelompokmu menyukainya atau tidak.', 'Sediakan waktu tenang hanya bersama dirimu sendiri tanpa mengurus kebutuhan orang lain untuk mengisi kembali baterai emosimu.'],
    developmentEnv: 'Lingkungan terstruktur, penuh apresiasi sosial terbuka, diatur dengan tata krama persahabatan yang sopan, serta berfokus membantu manusia secara konkret.',
    exhaustingEnv: 'Tempat kerja individualis yang dingin, penuh debat teoretis kering tanpa hubungan interpersonal yang nyata, atau dikelilingi oleh rekan-rekan pembangkang aturan.'
  },
  ISTP: {
    name: 'ISTP',
    title: 'Mekanik Sunyi',
    description: 'Kau mengamati dunia dengan sikap tenang, mengumpulkan data sensorik konkret (Se), lalu menganalisis cara kerja segala hal secara mendalam menggunakan logika batin yang tajam, kritis, dan pragmatis (Ti). Kau tidak suka dibatasi oleh aturan sosial basa-basi yang tidak logis dan lebih memilih bertindak mandiri saat masalah muncul. Kau menyukai tantangan fisik atau solusi taktis praktis harian. Namun, karena terlalu mandiri, kau sering kali lupa merangkul emosi sosial sekitar (Fe) dan bisa kesulitan menyusun visi jangka panjang yang teratur tanpa terjebak kepuasan sesaat (Ni).',
    strengths: ['Sangat andal memecahkan masalah praktis mendesak secara tenang dan taktis', 'Fleksibel, mandiri, dan berani mengambil risiko logis di lapangan', 'Kepekaan fisik dan sensoris yang tajam dalam mengamati detail lingkungan fisik', 'Kejujuran batin yang menolak keputusasaan atau manipulasi emosional'],
    weaknesses: ['Sering tampak cuek, dingin, atau menarik diri secara ekstrem saat tertekan', 'Kesulitan mematuhi struktur instruksi panjang lebar yang mengontrol caramu bekerja', 'Mudah bosan dengan pekerjaan konseptual panjang tanpa aplikasi lapangan mendasar', 'Rentan mengabaikan perasaan orang dekat hingga disalahpahami sebagai sosok mati rasa'],
    growthAdvice: ['Sampaikan secara singkat kepada orang terdekatmu saat kau butuh ruang sendiri, agar mereka tidak merasa diabaikan tanpa sebab.', 'Cobalah melihat konsekuensi jangka panjang dari tindakan pragmatismu hari ini.', 'Berusahalah untuk sesekali mendengarkan curahan hati orang terdekat tanpa langsung memberikan solusi perbaikan cepat.'],
    developmentEnv: 'Bengkel kerja dinamis, ruang eksperimen praktis mandiri, atau tim lapangan taktis yang memerlukan penyelesaian masalah nyata tanpa rapat birokrasi bertele-tele.',
    exhaustingEnv: 'Lingkungan kerja teoretis berulang tanpa realisasi fisik nyata, penuh dengan tekanan rapat evaluasi perasaan tim atau mikro-manajemen jadwal kerja harian.'
  },
  ISFP: {
    name: 'ISFP',
    title: 'Seniman Sunyi',
    description: 'Kau menjalani hidup dengan bimbingan perasaan autentik yang sunyi namun sangat mendalam (Fi). Kau menyukai ekspresi diri yang jujur, keindahan alam, serta momen fisik harian melalui pencerapan sensoris yang kaya (Se). Kau tidak suka dibatasi oleh aturan kaku atau dinilai berdasarkan standar komersial dingin. Namun, karena terlalu peka secara batin, kau rentan menarik diri batin dari dunia luar yang menuntut logika terstruktur, efisiensi operasional tinggi (Te), serta visi masa depan yang rumit (Ni). Kau lebih memilih membiarkan hubunganmu berjalan mengalir tenang.',
    strengths: ['Empati sunyi yang sangat tulus tanpa kemunafikan sosial', 'Kepekaan estetika dan sensoris yang tajam terhadap lingkungan sekitar', 'Sangat menghargai kebebasan orisinal diri sendiri maupun orang lain', 'Tenang, ramah, dan jarang memaksakan kehendakmu pada kelompok'],
    weaknesses: ['Sangat rentan terluka hatinya atas kritik tajam lalu menutup diri sepenuhnya', 'Rentan menunda-nunda keputusan penting yang menuntut keteraturan administratif', 'Kesulitan merancang rencana jangka panjang yang matang melampaui kenyamanan hari ini', 'Cenderung memendam kemarahan batin hingga meledak dalam bentuk tindakan defensif mendadak'],
    growthAdvice: ['Belajarlah menghadapi konflik secara perlahan daripada lari batin atau mendiamkan orang tersebut; konfrontasi ringan terkadang menyelesaikan kebuntuan.', 'Susunlah langkah nyata kecil untuk masa depan agar hidupmu tidak murni mengendap mengikuti arus fisik saat ini.', 'Terimalah bahwa analisis kritis objektif dari orang lain sering kali ditujukan pada produk kerjamu, bukan integritas pribadimu.'],
    developmentEnv: 'Studio kreatif mandiri, lingkungan kerja humanis penuh kelembutan komunikasi, memberikan ruang bagi kreasi tangan atau interaksi bebas polusi kompetisi.',
    exhaustingEnv: 'Tempat kerja militeristik yang kaku, menekankan efisiensi operasional tanpa henti lewat target data angka dingin, dipimpin oleh manajer yang gemar menyindir batin.'
  },
  ESTP: {
    name: 'ESTP',
    title: 'Dinamis Lapangan',
    description: 'Kau bergerak dengan energi sensoris luar biasa, selalu waspada terhadap detail fisik real-time di sekitarmu, dan gemar bertindak saat itu juga tanpa keraguan (Se). Kau adalah pemecah masalah taktis mendesak yang pragmatis, didukung logika batin yang dingin dan analitis (Ti). Bagimu, aturan formal sering kali terasa lambat; kau lebih memilih berimprovisasi langsung di lapangan. Namun, tantangan terbesarmu adalah menjaga stabilitas emosi kelompok (Fe) serta tidak meremehkan konsekuensi visi masa depan jangka panjang yang belum terlihat jelas oleh mata penangkapan fisikmu (Ni).',
    strengths: ['Sangat lincah, berani, berkarisma tinggi, dan andal di bawah tekanan situasi fisik', 'Mampu membaca keadaan fisik dan gestur orang lain secara instan', 'Sikap praktis pragmatis tanpa drama emosional berlebih', 'Inisiator aksi lapangan yang hebat'],
    weaknesses: ['Mudah merasa terperangkap oleh tugas administratif panjang atau teori tanpa aplikasi harian', 'Bisa melakukan tindakan impulsif berisiko tanpa memikirkan dampak masa depan bagi kelompok', 'Tampak tidak sabar atau meremehkan orang-orang dengan tempo gerak yang lambat', 'Kesulitan memproses perasaan batin terdalammu secara dewasa saat terpuruk'],
    growthAdvice: ['Luangkan waktu beberapa menit untuk memikirkan konsekuensi jangka panjang dari sebuah keputusan besar sebelum kau melompat bertindak.', 'Hargai orang-orang yang lambat bergerak tetapi mendalam secara konseptual; mereka membantu melindungimu dari jurang kecerobohan taktis.', 'Gunakan logikamu untuk mulai membangun komitmen jangka panjang dalam hubungan personal.'],
    developmentEnv: 'Lingkungan penuh aksi nyata dinamis, perubahan situasi cepat, olahraga fisik, kepemimpinan taktis darurat, serta kebebasan bergerak tanpa meja kantor monoton.',
    exhaustingEnv: 'Duduk diam di satu kubikel harian menerjemahkan dokumen teoretis abstrak tanpa batas waktu, dipenuhi rapat mingguan membicarakan visi 20 tahun ke depan.'
  },
  ESFP: {
    name: 'ESFP',
    title: 'Katalisator Kegembiraan',
    description: 'Kau menikmati setiap napas kehidupan dengan keceriaan orisinal, sangat peka terhadap dinamika fisik sekitar, serta membawa tawa ke mana pun kau melangkah (Se). Kau mengekspresikan dirimu secara autentik melalui nilai pribadi yang jujur (Fi). Kau menyukai keindahan visual, pertunjukan nyata, dan hubungan sosial yang dinamis tanpa kepalsuan topeng sosial. Namun, karena terlalu hanyut dalam pesona momen fisik hari ini, kau rentan kewalahan menghadapi analisis terstruktur kering, pengorganisasian kerja jangka panjang (Te), serta cemas berlebih saat harus memproyeksikan makna makro masa depan (Ni).',
    strengths: ['Sangat berenergi, ramah, murah hati, dan pandai mencairkan ketegangan sosial', 'Estetika sensoris yang tajam dalam penampilan, seni harian, atau ruangan fisik', 'Integritas emosi personal yang menolak kebohongan sikap batin', 'Sangat suportif dalam membahagiakan orang dekat secara konkret'],
    weaknesses: ['Sangat mudah terputus fokusnya akibat gangguan sensoris luar', 'Rentan menghindari pembicaraan konflik mendalam dengan beralih ke aktivitas menyenangkan instan', 'Kesulitan menjalani disiplin operasional atau penataan rencana keuangan teratur', 'Menjadi sangat cemas atau merasa hampa saat kesunyian fisik mendera batinmu'],
    growthAdvice: ['Latihlah dirimu bertahan di ruang sunyi tanpa gawai sesekali untuk mendengar apa yang sebenarnya dibisikkan oleh batin terdalammu.', 'Mulailah menabung dan merencanakan keuangan jangka panjang secara teratur sebelum keadaan memaksamu melakukannya secara menyakitkan.', 'Selesaikan tugas praktis wajib harianmu terlebih dahulu sebelum merayakan momen santaimu bersama teman.'],
    developmentEnv: 'Panggung eksposisi, lingkungan komersial interaktif, tim yang dinamis, penuh keceriaan sosial, warna, kreativitas sensoris, serta bebas dari birokrasi kering.',
    exhaustingEnv: 'Kamar tertutup sepi dengan tumpukan berkas audit teoretis tebal, dituntut kepatuhan buta pada jadwal kerja mekanik tanpa ada interaksi sosial tulus.'
  },
};

export const FUNCTIONS_INFO: { [key in CognitiveFunction]: { name: string; full: string; desc: string; sample: string } } = {
  Ni: {
    name: 'Ni',
    full: 'Introverted Intuition',
    desc: 'Pemahaman visual bawah sadar yang menyatukan kepingan informasi acak menjadi satu kesimpulan gambaran besar tunggal tentang masa depan serta makna tersirat kehidupan.',
    sample: 'Bagaimana kau secara tiba-tiba memahami arah akhir dari sebuah dinamika sosial yang rumit tanpa bisa menjelaskan dari mana kepingan bukti pertamanya berasal.'
  },
  Ne: {
    name: 'Ne',
    full: 'Extraverted Intuition',
    desc: 'Eksplorasi berbagai kemungkinan alternatif, pola asosiatif bercabang, inovasi konseptual radikal, serta melompat dari satu ide menarik ke ide orisinal lainnya.',
    sample: 'Bagaimana pikiranmu melahirkan sepuluh cabang skenario tidak terduga atau ide kreatif setelah mendengar satu kalimat sederhana dari orang asing.'
  },
  Si: {
    name: 'Si',
    full: 'Introverted Sensing',
    desc: 'Penyimpanan detail fisik konkret masa lalu dalam memori batin, kepatuhan pada prosedur yang terbukti aman, konsistensi jangka panjang, serta perawatan kestabilan fisik diri.',
    sample: 'Bagaimana kau langsung mengenali perubahan kecil pada tata letak ruangan fisik atau nada bicara seseorang dibandingkan memori kejadian bertahun-tahun lalu.'
  },
  Se: {
    name: 'Se',
    full: 'Extraverted Sensing',
    desc: 'Pencapaian sensasi sensorik fisik secara real-time, kewaspadaan penuh terhadap detail lingkungan sekarang, ketangkasan bertindak fisik spontan, serta menikmati dunia nyata apa adanya.',
    sample: 'Bagaimana tubuhmu bereaksi cepat menangkap gelas yang hampir jatuh secara instan sebelum pikiranmu sempat menganalisis gravitasinya.'
  },
  Fi: {
    name: 'Fi',
    full: 'Introverted Feeling',
    desc: 'Evaluasi moral dan perasaan subjektif batin yang autentik, penyelarasan hidup pada integritas personal batin sendiri, penolakan kepura-puraan sosial, serta pemahaman luka batin sunyi.',
    sample: 'Bagaimana hatimu langsung menolak ikut serta dalam basa-basi pujian kelompok karena terasa merusak ketulusan nilai moral personalmu.'
  },
  Fe: {
    name: 'Fe',
    full: 'Extraverted Feeling',
    desc: 'Evaluasi keselarasan sosial luar, pembacaan emosi kolektif sekitar secara instan, pemersatu kelompok antarsesama, perawatan kenyamanan orang terdekat, serta pengorbanan demi kebersamaan.',
    sample: 'Bagaimana suasana batinmu mendadak ikut layu atau ceria hanya karena melihat riak kecil di wajah orang-orang yang ada di dalam ruangan.'
  },
  Ti: {
    name: 'Ti',
    full: 'Introverted Thinking',
    desc: 'Analisis logika internal batin mendalam, verifikasi akurasi operasional sebuah konsep secara presisi, dekonstruksi pemecahan masalah dari prinsip terkecil, serta kemandirian berpikir.',
    sample: 'Bagaimana kau bersikeras membongkar sendiri sebuah instruksi kerja demi menemukan kebenaran mekanismenya, terlepas dari apakah hasil tersebut disukai atasan.'
  },
  Te: {
    name: 'Te',
    full: 'Extraverted Thinking',
    desc: 'Rancangan struktur efisiensi luar, pengaturan sumber daya nyata kelompok, orientasi murni pada hasil logis transparan, standardisasi aturan kerja operasional, serta keberanian eksekusi.',
    sample: 'Bagaimana pikiranmu segera menyusun tabel prioritas, membagi jadwal kerja kelompok, serta mengambil kemudi kepemimpinan saat proyek tim berada dalam kekacauan.'
  },
};

export interface EnneagramProfile {
  name: string;
  role: string;
  fear: string;
  desire: string;
  defense: string;
  healthyPattern: string;
  stressPattern: string;
}

export const ENNEAGRAM_PROFILES: { [key in EnneagramType]: EnneagramProfile } = {
  '1': {
    name: 'Tipe 1',
    role: 'Reformis Moralis',
    fear: 'Menjadi orang jahat, cacat moral, tidak tertib, salah langkah, atau korup batinnya.',
    desire: 'Menjaga integritas diri, mempertahankan kebenaran, tertib sistemis, dan memiliki standar kebaikan menyeluruh.',
    defense: 'Pembentukan Reaksi (Reaction Formation) - Menahan dorongan amarah harian dengan menampilkan sikap yang luar biasa tertib dan terpuji secara moral.',
    healthyPattern: 'Menjadi orang yang lebih sabar, menerima ketidaksempurnaan dunia dengan lapang dada, dan menyadari bahwa kesalahan adalah proses belajar alamiah manusia.',
    stressPattern: 'Menjadi sangat kritis meributkan hal-hal kecil, curiga, keras kepala, atau terjerumus dalam kemarahan terpendam yang sewaktu-waktu meledak (stres ke arah Tipe 4).'
  },
  '2': {
    name: 'Tipe 2',
    role: 'Pemberi Bantuan hangat',
    fear: 'Tidak dicintai, tidak diinginkan oleh lingkaran terdekat, atau tidak dianggap berharga bagi sesama.',
    desire: 'Merasa dicintai, dihargai tulus, didatangi saat dibutuhkan, dan membangun jembatan kedekatan emosional.',
    defense: 'Represi (Repression) - Mengabaikan kebutuhan jasmani dan emosional diri sendiri agar bisa sepenuhnya fokus melayani atau menyelamatkan orang lain.',
    healthyPattern: 'Mulai memperhatikan kesehatan fisik dan batin diri sendiri tanpa merasa egois, serta memberi bantuan secara ikhlas tanpa harapan pamrih validasi romantis.',
    stressPattern: 'Menjadi sangat menuntut perhatian, manipulatif emosional halus, agresif marah saat bantuannya diabaikan atau ditolak (stres ke arah Tipe 8).'
  },
  '3': {
    name: 'Tipe 3',
    role: 'Pengejar Prestasi',
    fear: 'Menjadi sosok yang gagal, tidak berarti, tidak dihargai dalam kompetisi, atau kehilangan status kesuksesan sosial.',
    desire: 'Merasa bernilai tinggi melalui prestasi kerja nyata, dianggap sukses oleh sesama, dan memiliki citra diri yang cemerlang.',
    defense: 'Identifikasi Diri (Identification) - Melebur batin sepenuhnya dengan peran sosial atau pekerjaan yang sedang dijalaninya demi kesempurnaan citra.',
    healthyPattern: 'Mulai menghargai diri berdasarkan keberadaan dirinya yang autentik, bukan murni dari daftar prestasi kerja, serta berani menampilkan kelemahan batin di hadapan orang dekat.',
    stressPattern: 'Menjadi sangat apatis, lelah batin kronis, menunda-nunda pekerjaan berat karena takut gagal total, atau kehilangan gairah hidup (stres ke arah Tipe 9).'
  },
  '4': {
    name: 'Tipe 4',
    role: 'Individualis Autentik',
    fear: 'Tidak memiliki identitas diri yang unik, disamakan dengan orang awam lainnya, atau perasaan subjektifnya tidak dipahami tulus oleh siapa pun.',
    desire: 'Menemukan identitas diri autentik yang khas, mengekspresikan duka atau keindahan batinnya sendiri secara jujur, dan memiliki makna terdalam.',
    defense: 'Introjeksi (Introjection) - Menyerap kegagalan atau rasa sakit sosial ke dalam batin sebagai bagian dari identitas uniknya agar merasa terkontrol.',
    healthyPattern: 'Menjadi lebih disiplin bertindak praktis di lapangan secara objektif, menepis rasa kasihan diri berlebih, dan berkontribusi nyata bagi kelompok sekitar.',
    stressPattern: 'Menjadi manja secara emosional, sangat bergantung pada perhatian orang lain, manipulatif batin, atau cemas akan ditinggalkan (stres ke arah Tipe 2).'
  },
  '5': {
    name: 'Tipe 5',
    role: 'Pengamat Sunyi',
    fear: 'Kekurangan kapasitas mental, kewalahan oleh tuntutan energi sosial luar, tidak kompeten di lapangan, atau batinnya terkuras habis.',
    desire: 'Memiliki pemahaman teoretis yang sangat mendalam terhadap sekelilingnya, menguasai ilmu spesifik secara mandiri, dan menjaga privasi batin.',
    defense: 'Isolasi Kompartemen (Compartmentalization) - Memisahkan pikiran emosional dari logika dingin secara ekstrem, serta membagi waktu sosial dengan sangat ketat.',
    healthyPattern: 'Mulai berani melangkah keluar dari kepala teoretisnya untuk bertindak nyata di dunia fisik secara hangat, serta berinteraksi dengan tubuhnya sendiri (stres sehat ke arah Tipe 8).',
    stressPattern: 'Menjadi sangat impulsif mencari kepuasan sensoris instan, melakukan pelarian fisik yang tidak terarah, atau menjadi sangat panik, berisik tanpa esensi (stres ke arah Tipe 7).'
  },
  '6': {
    name: 'Tipe 6',
    role: 'Penjaga Keamanan Waspada',
    fear: 'Kehilangan panduan hidup, tidak memiliki sistem pelindung, ditinggalkan sendirian menghadapi ancaman acak dunia.',
    desire: 'Menemukan kestabilan struktur yang tepercaya, didukung oleh komunitas loyal, mendapatkan kepastian hukum kerja, serta mendeteksi bahaya.',
    defense: 'Proyeksi (Projection) - Memproyeksikan keraguan batin dan ketakutan ke lingkungan luar agar merasa tahu di mana musuhammadnya berada.',
    healthyPattern: 'Menjadi mandiri, mempercayai radar keputusan batin sendiri tanpa perlu meminta persetujuan formal luar, serta bersikap tenang dan stabil dalam menghadapi krisis nyata.',
    stressPattern: 'Menjadi sangat ambisius dingin, kaku memaksakan kompetisi kerja konyol, atau berpura-pura sangat percaya diri padahal batinnya berantakan hancur (stres ke arah Tipe 3).'
  },
  '7': {
    name: 'Tipe 7',
    role: 'Pencari Pengalaman Baru',
    fear: 'Terjebak dalam rasa sakit batin, terjebak penderitaan berkepanjangan, atau kehilangan kebebasan menikmati dunia yang luas.',
    desire: 'Menjelajahi semua kemungkinan kepuasan hidup harian, tetap optimis, merancang agenda masa depan menyenangkan, serta menghindari kesedihan.',
    defense: 'Rasionalisasi Positif (Rationalization) - Membingkai ulang setiap kegagalan atau luka batin batin sebagai "pelajaran seru" demi menolak air mata terdalam.',
    healthyPattern: 'Menjadi lebih tenang, santun, terfokus merenungi satu hal mendalam tanpa berlari, serta menikmati keheningan batin yang khusyuk.',
    stressPattern: 'Menjadi bersikap sinis, kaku menuntut ketertiban, suka menyalahkan sistem, atau menjadi pengkritik dingin yang tidak bahagia (stres ke arah Tipe 1).'
  },
  '8': {
    name: 'Tipe 8',
    role: 'Pejuang Pelindung Mandiri',
    fear: 'Dikontrol oleh kekuatan luar, ditindas kebebasannya, disalahgunakan kelemahannya, atau menjadi budak ketidakadilan kelompok.',
    desire: 'Melindungi otonomi batin mandiri penuh, memperjuangkan keadilan bagi yang lemah, mengontrol nasib fisik sendiri, dan berdiri tegah.',
    defense: 'Penyangkalan Batas (Denial) - Menolak mentah-mentah rasa lelah, kesedihan, atau luka fisik batinnya demi mempertahankan permukaan keras baja yang tak tergoyahkan.',
    healthyPattern: 'Berani membuka pelindung bajanya untuk menampilkan kelembutan batin, mengasihi secara tulus, dan memaafkan kesalahan sesama dengan tulus.',
    stressPattern: 'Menarik diri ekstrem ke gua isolasi batin, mengamati keadaan sekeliling dengan penuh curiga dingin dan waswas teoretis tanpa tindakan luar (stres ke arah Tipe 5).'
  },
  '9': {
    name: 'Tipe 9',
    role: 'Juru Damai Tenang',
    fear: 'Terpecahnya hubungan sosial, konflik interpersonal terbuka yang kasar, rasa tidak tenang batin, kedamaian harian yang rusak.',
    desire: 'Merasakan kestabilan batin dasar yang utuh, menyatu dengan kedamaian sekitar, menjaga ketenangan permukaan air kehidupan privat.',
    defense: 'Narkotisasi Batin (Narcotization/Psychological numbing) - Menidurkan pikiran kritis dan kehendak agresif diri sendiri melalui kenyamanan harian atau hobi sepele.',
    healthyPattern: 'Bangkit mengambil tindakan tegas di lapangan dengan penuh semangat, menyuarakan kemarahannya yang jujur demi keadilan sejati, serta berani memimpin.',
    stressPattern: 'Menjadi sangat curiga, sibuk memikirkan skenario terburuk yang membuatnya cemas waswas batin tanpa henti (stres ke arah Tipe 6).'
  },
};

export const SOCIAL_SOCIONICS_MAP: { [key in MBTIType]: SocionicsType } = {
  INTJ: 'ILI', INFJ: 'IEI', ENTJ: 'LIE', ENFJ: 'EIE',
  INTP: 'LII', INFP: 'EII', ENTP: 'ILE', ENFP: 'IEE',
  ISTJ: 'LSE', ISFJ: 'ESI', ESTJ: 'LSI', ESFJ: 'ESE',
  ISTP: 'SLI', ISFP: 'SEI', ESTP: 'SLE', ESFP: 'SEE'
};

export const SOCIONICS_DESCRIPTIONS: { [key in SocionicsType]: string } = {
  ILI: 'ILI (Intuitive Logical Introvert): Pengamat teoretis yang tenang, andal memprediksi jalannya tren jangka panjang serta menghemat energi kerja sistemis.',
  IEI: 'IEI (Intuitive Ethical Introvert): Sosok pembawa kehangatan batin yang sangat peka terhadap perubahan suasana hati kolektif, pandai menginspirasi visi ideal.',
  LIE: 'LIE (Intuitive Logical Extravert): Wiraswasta taktis berenergi tinggi yang suka mengeksekusi ide strategis masa depan dengan kalkulasi rasional dinamis.',
  EIE: 'EIE (Intuitive Ethical Extravert): Komunikator karismatik yang mampu membakar emosi khalayak ramai demi mendorong perubahan peradaban kemanusiaan.',
  LII: 'LII (Logical Intuitive Introvert): Analis struktural objektif yang mendetailkan segala pemahaman berdasarkan kebenaran skema teoretis yang konsisten.',
  EII: 'EII (Ethical Intuitive Introvert): Penjaga kedamaian batin sunyi yang meyakini kebaikan orisinal manusia, pembimbing tulus integritas moral.',
  ILE: 'ILE (Intuitive Logical Extravert): Penemu eksperimental radikal yang selalu melihat potensi baru di luar skema tradisional tanpa batas aturan formal.',
  IEE: 'IEE (Intuitive Ethical Extravert): Penjelajah potensi sosial yang lincah, pandai menjembatani berbagai perbedaan pendapat antarsesama secara unik.',
  LSE: 'LSE (Logical Sensing Extravert): Pengelola operasional andal yang memastikan standar kerja fisik terlaksana dengan disiplin, rapi, dan jujur.',
  ESI: 'ESI (Ethical Sensing Introvert): Penjaga batas moral yang sangat defensif melindungi diri dan lingkaran terdekatnya dari kontaminasi pengaruh luar.',
  LSI: 'LSI (Logical Sensing Introvert): Pemeriksa ketertiban sistemis yang tangguh, mematuhi instruksi hierarki formal demi kestabilan organisasi fisik.',
  ESE: 'ESE (Ethical Sensing Extravert): Tuan rumah sosial yang ceria, pandai mengisi suasana kebersamaan harian dengan keceriaan fisik dan rasa aman.',
  SLI: 'SLI (Sensing Logical Introvert): Mekanik pragmatis berdaya tahan tinggi yang mengutamakan penghematan energi fisik harian serta kenyamanan ergonomis.',
  SEI: 'SEI (Sensing Ethical Introvert): Pengrajin kedamaian fisik yang lembut, andal dalam menyajikan kenyamanan kuliner, estetika sederhana tempat tinggal.',
  SLE: 'SLE (Sensing Logical Extravert): Panglima lapangan yang tangguh menyelesaikan konflik kekuasaan secara tegas memakai taktik objektif pragmatis.',
  SEE: 'SEE (Sensing Ethical Extravert): Pemimpin sosial dinamis yang menguasai panggung perhatian, menggerakkan sekutu memakai karisma fisik dan empati taktis.'
};

export const PSYCHE_TYPES: { [key: string]: string } = {
  'LVEF': 'LVEF (Logika-Volisi-Emosi-Fisik): Peneliti strategis yang mendahulukan argumen objektif, memiliki keteguhan visi, peka sosial batin, namun santai dalam detail fisik harian.',
  'LVFE': 'LVFE (Logika-Volisi-Fisik-Emosi): Pemimpin lapangan efisien yang mengutamakan data konkret, keteguhan kerja nyata, namun cenderung memendam perasaan dalam.',
  'LEVF': 'LEVF (Logika-Emosi-Volisi-Fisik): Seniman konseptual yang tajam logikanya, mengalir dengan hasrat emosi terdalam, namun sering canggung mengarahkan kehendaknya.',
  'LEFV': 'LEFV (Logika-Emosi-Fisik-Volisi): Pengamat kehidupan yang mengutamakan penyelarasan estetika batin, kebebasan berpikir taktis, namun pasif dalam memimpin kelompok.',
  'LFEV': 'LFEV (Logika-Fisik-Emosi-Volisi): Ahli mekanik pragmatis yang menyukai kerapian pengerjaan benda fisik harian, tenang pikiran, namun menghindari perebutan kekuasaan.',
  'LFVE': 'LFVE (Logika-Fisik-Volisi-Emosi): Arsitek sistem kerja yang andal menjaga integritas operasional kerja fisik nyata tanpa terpengaruh dinamika sentimentil interpersonal.',
  'VLEF': 'VLEF (Volisi-Logika-Emosi-Fisik): Sutradara strategis berkehendak baja yang mengarahkan tim dengan kerangka argumen logis kuat tanpa ragu batin.',
  'VLFE': 'VLFE (Volisi-Logika-Fisik-Emosi): Penguasa lapangan yang sangat teratur menata jadwal kegiatan besar kelompok secara dingin dan tegas operasional.',
  'VELF': 'VELF (Volisi-Emosi-Logika-Fisik): Reformis sosial inspiratif yang menggunakan karisma emosi untuk menuntun pengikut ke arah perubahan peradaban baru.',
  'VEFL': 'VEFL (Volisi-Emosi-Fisik-Logika): Pembimbing pertumbuhan manusia hangat yang andal menciptakan iklim kenyamanan fisik sembari melatih karakter kelompok.',
  'VFLE': 'VFLE (Volisi-Fisik-Logika-Emosi): Eksekutor taktis tangguh yang langsung mengambil tanggung jawab penyelesaian masalah di lapangan tanpa banyak berdiskusi.',
  'VFEL': 'VFEL (Volisi-Fisik-Emosi-Logika): Pelindung kesejahteraan fisik tim yang giat bekerja mewujudkan ekosistem persahabatan yang subur dan aman.',
  'EVLF': 'EVLF (Emosi-Volisi-Logika-Fisik): Pujangga idealis yang menyuarakan kerinduan batin kelompoknya dengan daya gerak kepemimpinan emosional tinggi.',
  'EVFL': 'EVFL (Emosi-Volisi-Fisik-Logika): Jiwa bebas karismatik yang sangat ekspresif menggerakkan keceritaan fisik kelompok melalui teladan tindakan hangat.',
  'ELVF': 'ELVF (Emosi-Logika-Volisi-Fisik): Pemikir visioner sensitif yang menggabungkan keindahan bahasa puitis dengan penataan skema teoretis yang rapi.',
  'ELFV': 'ELFV (Emosi-Logika-Fisik-Volisi): Pengamat sunyi yang diam-diam menyerap keindahan filosofis sembari merawat kearifan hubungan persahabatan privat.',
  'EFVL': 'EFVL (Emosi-Fisik-Volisi-Logika): Pencipta kenyamanan bersama yang peka, menuangkan cinta lewat estetik dan pelayanan jasmani bagi sesama.',
  'EFLV': 'EFLV (Emosi-Fisik-Logika-Volisi): Penikmat kesederhanaan hidup yang ramah, menghiasi keseharian dengan canda tawa hangat tanpa ambisi menguasai.',
  'FVLE': 'FVLE (Fisik-Volisi-Logika-Emosi): Atlet/pengusaha pragmatis tangguh berdaya tahan fisik kuat yang menata masa bakti usahanya dengan kalkulasi mandiri.',
  'FVEL': 'FVEL (Fisik-Volisi-Emosi-Logika): Pelayan kebersamaan andal yang menghadirkan jamuan makan fisik megah nan hangat bagi para sekutu terdekatnya.',
  'FELV': 'FELV (Fisik-Emosi-Logika-Volisi): Pengrajin seni rupa/kuliner yang mencurahkan rasa kasih terdalamnya ke dalam medium benda fisik yang bernilai estetika.',
  'FEVL': 'FEVL (Fisik-Emosi-Volisi-Logika): Inisiator kenyamanan kolektif yang giat membangun tempat singgah asri nan damai bagi pemulihan batin teman.',
  'FLVE': 'FLVE (Fisik-Logika-Volisi-Emosi): Manajer pemeliharaan fasilitas kerja fisik yang sangat disiplin merawat kelayakan operasional peralatan tim.',
  'FLEV': 'FLEV (Fisik-Logika-Emosi-Volisi): Teknisi tenang berhati lembut yang menyukai kesendirian merakit perkakas hobi kesayangannya tanpa gangguan luar.'
};

export const MORAL_ALIGNMENTS: { [key in MoralAlignment]: string } = {
  'Lawful Good': 'Lawful Good (Pemberela Keadilan Tertib): Kau bertindak mulia berlandaskan aturan moral, undang-undang tertulis, hukum adat yang luhur demi kebaikan bersamanya.',
  'Neutral Good': 'Neutral Good (Penolong Tulus Mandiri): Kebajikan batinmu mengalir murni mengikuti panggilan nurani, siap menolong siapa pun tanpa peduli birokrasi kaku.',
  'Chaotic Good': 'Chaotic Good (Pemberontak Berhati Emas): Kau berjuang demi kebebasan dan hak asasi manusia, merobek aturan hukum usang yang membelenggu potensi kemanusiaan.',
  'Lawful Neutral': 'Lawful Neutral (Penjaga Ketertiban Kaku): Kau memegang teguh hukum, integritas kontrak tertulis, dan janji resmi sebagai kebenaran mutlak terlepas dari emosi sosial.',
  'True Neutral': 'True Neutral (Penyeimbang Alami Tenang): Kau menjaga jarak dari faksi moral ekstrim, memilih beradaptasi netral mengikuti ritme alamiah kehidupan sehari-hari.',
  'Chaotic Neutral': 'Chaotic Neutral (Jiwa Bebas Unik): Kebebasan penuh pribadimu adalah hal utama; kau menolak diatur sanksi formal ataupun ditekan tanggung jawab berat.',
  'Lawful Evil': 'Lawful Evil (Penguasa Terstruktur Dingin): Kau mengejar ambisi kekuasaan menggunakan celah aturan hukum formal guna mengontrol dan mendisiplinkan kelompok.',
  'Neutral Evil': 'Neutral Evil (Pragmatis Egois Murni): Kau mendahulukan kepentingan pribadi di atas segalanya, mengambil jalan paling menguntungkan tanpa drama pembangkangan.',
  'Chaotic Evil': 'Chaotic Evil (Pembawa Kekacauan Liar): Kau menentang ketertiban sosial, menghancurkan paksaan struktur moral demi kepuasan nafsu otonomi dirimu sendiri.'
};
