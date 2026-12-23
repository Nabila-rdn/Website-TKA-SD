/* Materi belajar berbentuk kartu. Ditulis ulang dengan bahasa ramah anak. */
const ic=b=>`<svg viewBox="0 0 48 48" aria-hidden="true">${b}</svg>`;
const ICON={
baca:ic('<path class="i1" d="M24 12c-5-4-12-4-18-2v26c6-2 13-2 18 2z"/><path class="i1" d="M24 12c5-4 12-4 18-2v26c-6-2-13-2-18 2z"/><path class="i3" d="M24 12v26" stroke-width="2"/>'),
kata:ic('<rect class="i1" x="5" y="8" width="38" height="25" rx="8"/><path class="i1" d="M15 33l-4 9 12-9z"/><text class="it" x="24" y="27" text-anchor="middle">Aa</text>'),
cari:ic('<circle class="i1" cx="21" cy="21" r="13"/><path class="i3" d="M31 31l11 11" stroke-width="5"/>'),
bagan:ic('<rect class="i1" x="14" y="4" width="20" height="10" rx="3"/><rect class="i1" x="4" y="33" width="18" height="10" rx="3"/><rect class="i1" x="26" y="33" width="18" height="10" rx="3"/><path class="i3" d="M24 14v8M13 33v-6h22v6" stroke-width="2"/>'),
hati:ic('<path class="i1" d="M24 42C8 30 5 20 11 13c5-5 11-3 13 2 2-5 8-7 13-2 6 7 3 17-13 29z"/>'),
wajah:ic('<circle class="i1" cx="24" cy="24" r="19"/><circle class="i2" cx="17" cy="20" r="2.5"/><circle class="i2" cx="31" cy="20" r="2.5"/><path class="i3" d="M15 29q9 9 18 0" stroke-width="3"/>'),
majas:ic('<path class="i1" d="M6 10h36v24H22l-9 8v-8H6z"/><text class="it" x="24" y="29" text-anchor="middle">" "</text>'),
bumi:ic('<circle class="i1" cx="24" cy="24" r="19"/><path class="i3" d="M5 24h38M24 5c-9 10-9 28 0 38M24 5c9 10 9 28 0 38" stroke-width="2"/>'),
cek:ic('<circle class="i1" cx="24" cy="24" r="19"/><path class="i3" d="M14 25l7 7 14-15" stroke-width="5"/>'),
pensil:ic('<path class="i1" d="M8 40l3-10L32 9l7 7L18 37z"/><path class="i3" d="M28 13l7 7" stroke-width="3"/>'),
angka:ic('<rect class="i1" x="5" y="6" width="38" height="36" rx="8"/><text class="it" x="24" y="31" text-anchor="middle">123</text>'),
kpk:ic('<circle class="i1" cx="24" cy="24" r="19"/><text class="it" x="24" y="30" text-anchor="middle">÷ ×</text>'),
pecah:ic('<circle class="i1" cx="24" cy="24" r="19"/><path class="i2" d="M24 24V5A19 19 0 0 1 43 24z"/>'),
penggaris:ic('<rect class="i1" x="4" y="14" width="40" height="20" rx="3"/><path class="i3" d="M12 14v8M20 14v6M28 14v8M36 14v6" stroke-width="2"/>'),
bangun:ic('<polygon class="i1" points="4,42 24,6 44,42"/><circle class="i2" cx="24" cy="31" r="7"/>'),
kubus:ic('<polygon class="i1" points="6,18 28,18 28,42 6,42"/><polygon class="i1" points="28,18 42,8 42,32 28,42"/><polygon class="i2" points="6,18 20,8 42,8 28,18"/>'),
tabel:ic('<rect class="i1" x="5" y="7" width="38" height="34" rx="4"/><path class="i3" d="M5 19h38M5 30h38M20 7v34" stroke-width="2"/>'),
batang:ic('<rect class="i1" x="6" y="26" width="9" height="16"/><rect class="i2" x="19" y="14" width="9" height="28"/><rect class="i1" x="32" y="22" width="9" height="20"/>'),
jam:ic('<circle class="i1" cx="24" cy="24" r="19"/><path class="i3" d="M24 12v13l9 5" stroke-width="3"/>')};
/* Pembuat kartu. D=penjelasan, E=contoh, S=langkah, T=ingat, C=kartu balik, F=gambar, W=contoh dikerjakan, Q=tebakan.
   Dalam teks: **tebal**, ==stabilo== */
const MATERI=(()=>{
const D=(h,p)=>({k:'def',h,p}),E=(h,...l)=>({k:'ex',h,l}),S=(h,...l)=>({k:'steps',h,l}),T=p=>({k:'tip',p}),C=(h,a,b)=>({k:'cmp',h,a,b}),F=(h,f)=>({k:'fig',h,f}),W=(h,soal,s,hasil)=>({k:'work',h,soal,s,hasil}),Q=(q,o,a,e)=>({k:'quiz',q,o,a,e});
return{
indo:[
{t:'Pemahaman Tekstual',ic:'baca',sub:[
{t:'Kata dan Maknanya',ic:'kata',cards:[
D('Kenalan dulu','Setiap kata punya makna. Ada makna yang **sebenarnya**, ada juga makna **kiasan** yang membawa kesan dan perasaan.'),
C('Panas yang mana? Ketuk kartunya',['Denotatif','"Teh ini **panas**." Artinya suhunya tinggi, sesuai kamus.'],['Konotatif','"Hatinya **panas** melihat adiknya dimarahi." Artinya kesal, bukan soal suhu.']),
E('Contoh pasangan lain','**Kursi**: "Adi duduk di kursi" (tempat duduk). "Mereka berebut kursi ketua" (jabatan).','**Tangan kanan**: "Tangan kananku pegal" (anggota tubuh). "Ia tangan kanan pak lurah" (orang kepercayaan).','**Meja hijau**: "Meja hijau itu baru dicat" (meja). "Kasusnya dibawa ke meja hijau" (pengadilan).'),
E('Sinonim (maknanya sama)','indah = elok','pintar = pandai','gembira = senang','bohong = dusta'),
E('Antonim (maknanya berlawanan)','rajin >< malas','tinggi >< rendah','terang >< gelap','maju >< mundur'),
S('Imbuhan mengubah makna','**me-** membentuk kata kerja: baca → membaca.','**pe-** menunjukkan pelaku: tulis → penulis.','**ter-** bisa berarti tidak sengaja: jatuh → terjatuh.','**ber-** bisa berarti memakai atau memiliki: sepeda → bersepeda.','**-an** bisa berarti hasil atau benda: tulis → tulisan.'),
W('Menebak arti kata dari konteks','"Ladang itu ==gersang==. Tanahnya retak dan tidak ada tanaman yang tumbuh." Apa arti gersang?',[
['Jangan panik','Baca kalimat di sekitarnya.'],
['Cari petunjuk','Petunjuknya: "tanahnya retak" dan "tidak ada tanaman".'],
['Simpulkan','Keadaan seperti itu artinya kering dan tandus.'],
['Uji','Ganti: "Ladang itu kering dan tandus." Masih masuk akal.']],'**Gersang** = kering dan tidak subur.'),
T('Bingung denotatif atau konotatif? Ganti kata itu dengan arti kamusnya. Kalau kalimatnya jadi aneh, berarti konotatif.'),
Q('"Kak Rina adalah **kutu buku**." Kutu buku berarti...',['serangga di dalam buku','orang yang gemar membaca','buku yang sudah tua'],1,'Kutu buku adalah ungkapan kiasan untuk orang yang gemar membaca.'),
Q('Lawan kata "hemat" adalah...',['boros','irit','cermat'],0,'Boros berarti memakai secara berlebihan.')]},
{t:'Objek dalam Teks',ic:'cari',cards:[
D('Kenalan dulu','**Objek** adalah hal yang sedang dibahas dalam teks: orang, hewan, benda, tempat, atau peristiwa.'),
S('Cara menemukan objek','Baca teks sampai selesai.','Garis bawahi ciri-cirinya: warna, bentuk, rasa, suara, atau tempat.','Cocokkan **semua** ciri dengan jawaban, jangan hanya satu.'),
W('Tebak objeknya','"Buahnya ==bulat== dan ==merah==. Ia ==menggantung di dahan==. Rasanya ==manis dan segar==."',[
['Kumpulkan ciri','Bulat, merah, tumbuh di pohon, manis dan segar.'],
['Coret yang tidak cocok','Tomat merah, tetapi tidak manis seperti buah. Pisang tidak bulat.']],'Objeknya **apel**.'),
W('Objek dalam paragraf','"==Perpustakaan sekolah== kami ada di samping aula. ==Perpustakaan== itu punya ribuan buku. Setiap istirahat, banyak siswa datang ke ==sana==."',[
['Cari kata yang sering diulang','"Perpustakaan" muncul berkali-kali.'],
['Perhatikan kata ganti','"itu" dan "sana" juga menunjuk perpustakaan.']],'Objek yang dibahas: **perpustakaan sekolah**.'),
C('Dua jenis teks. Ketuk kartunya',['Teks deskripsi','Menggambarkan objek dengan terperinci: warna, bentuk, ukuran.'],['Teks laporan','Memuat hasil pengamatan, percobaan, kegiatan, atau perjalanan.']),
E('Contoh deskripsi dan laporan','Deskripsi: "Kucingku berbulu putih lembut, matanya biru, ekornya panjang."','Laporan: "Kacang hijau yang kami amati tumbuh 3 cm pada hari ketiga."'),
T('Laporan percobaan biasanya punya **alat dan bahan** serta **langkah kerja**.'),
Q('Teks menyebut: berbulu lebat, ekornya panjang, suka mengeong. Objeknya adalah...',['kelinci','kucing','burung'],1,'Suka mengeong adalah ciri khas kucing.'),
Q('"Hutan bakau melindungi pantai. Akarnya menahan ombak." Objek teks itu adalah...',['hutan bakau','ombak','nelayan'],0,'Seluruh kalimat membahas hutan bakau.')]},
{t:'Menyajikan Kembali Informasi',ic:'bagan',cards:[
D('Kenalan dulu','Isi teks yang panjang bisa ditulis ulang secara singkat sebagai **bagan** atau **ikhtisar**.'),
C('Bedanya apa? Ketuk kartunya',['Bagan','Ide pokok disusun dalam kotak-kotak dengan anak panah.'],['Ikhtisar','Ringkasan berbentuk tulisan yang setia pada isi teks.']),
S('Langkah membuat ikhtisar','Baca teks dengan teliti.','Temukan ide pokok tiap paragraf.','Tulis ide pokok itu berurutan, singkat, dan tanpa menambah hal baru.'),
E('Teks latihan','**Paragraf 1:** ==Lebah sangat berguna bagi tumbuhan.== Saat mencari nektar, serbuk sari menempel di tubuhnya lalu terbawa ke bunga lain.','**Paragraf 2:** ==Lebah juga berguna bagi manusia.== Lebah menghasilkan madu dan lilin.'),
W('Membuat ikhtisar','Ringkas teks tentang lebah di atas.',[
['Ide pokok paragraf 1','Lebah membantu penyerbukan tumbuhan.'],
['Ide pokok paragraf 2','Lebah menghasilkan madu dan lilin bagi manusia.'],
['Gabungkan','Contoh rincian seperti cara serbuk sari menempel tidak perlu ditulis semua.']],'"Lebah membantu penyerbukan tumbuhan dan menghasilkan madu serta lilin bagi manusia."'),
F('Teks yang sama dalam bentuk bagan','baganLebah'),
T('Ide pokok sering ada di kalimat pertama atau kalimat terakhir paragraf, tetapi tetap periksa seluruh isinya.'),
Q('Langkah pertama sebelum membuat ikhtisar adalah...',['menulis kesimpulan','membaca teks dengan teliti','menambahkan informasi baru'],1,'Kita harus memahami isi teks dulu sebelum meringkasnya.'),
Q('Yang TIDAK boleh ada dalam ikhtisar adalah...',['ide pokok','pendapat tambahan buatan sendiri','urutan isi teks'],1,'Ikhtisar harus setia pada isi teks.')]},
{t:'Informasi Tersurat dan Tersirat',ic:'baca',cards:[
C('Dua jenis informasi. Ketuk kartunya',['Tersurat','Tertulis jelas. Kamu bisa menunjuk kalimatnya.'],['Tersirat','Tidak tertulis, tetapi bisa disimpulkan dari petunjuk di teks.']),
E('Teks latihan','"==Sejak pagi== Mira ==terus melihat jam== dan ==menghela napas==. Hari ini ayahnya pulang dari luar kota."'),
W('Menjawab pertanyaan tersurat','Siapa yang pulang dari luar kota?',[
['Cari kata kunci','Kata kuncinya "pulang dari luar kota".'],
['Baca kalimatnya','"Hari ini ayahnya pulang dari luar kota."']],'**Ayah Mira**. Jawabannya tertulis langsung.'),
W('Menjawab pertanyaan tersirat','Bagaimana perasaan Mira?',[
['Kumpulkan petunjuk','Sejak pagi, terus melihat jam, menghela napas.'],
['Hubungkan dengan pengalaman','Orang yang begitu biasanya sedang menunggu dan tidak sabar.'],
['Cek dengan teks','Ayahnya akan pulang, jadi Mira menunggu ayah.']],'Mira **tidak sabar menunggu** ayahnya. Kata "tidak sabar" tidak ada di teks.'),
E('Contoh lain','Teks: "Jalanan basah dan orang-orang melipat payung."','Tersurat: jalanan basah.','Tersirat: hujan baru saja berhenti.'),
T('Hati-hati pada pilihan yang memakai kata **semua**, **selalu**, atau **tidak pernah**. Sering kali itu jebakan.'),
Q('Teks: "Dodi membawa payung dan jas hujan ke sekolah." Informasi tersirat yang tepat adalah...',['Dodi menyukai payung','cuaca hari itu kemungkinan hujan','Dodi tidak suka kepanasan'],1,'Payung dan jas hujan dibawa kalau mengira akan hujan.'),
Q('Teks: "Lampu kamar Sari masih menyala pukul 11 malam, bukunya terbuka." Kemungkinan Sari...',['sedang belajar','sedang berenang','sedang memasak'],0,'Lampu menyala dan buku terbuka menjadi petunjuk.')]}]},
{t:'Pemahaman Inferensial',ic:'hati',sub:[
{t:'Gagasan, Amanat, Tokoh, dan Nilai',ic:'hati',cards:[
C('Dua jenis gagasan. Ketuk kartunya',['Gagasan utama','Inti seluruh paragraf. Semua kalimat berhubungan dengannya.'],['Gagasan pendukung','Penjelas: contoh, sebab, atau akibat.']),
W('Mencari gagasan utama','"==Olahraga membuat tubuh sehat.== Jantung menjadi kuat. Tidur lebih nyenyak. Badan tidak mudah sakit."',[
['Tanya: paragraf ini membahas apa?','Manfaat olahraga.'],
['Cari kalimat paling umum','Kalimat pertama memayungi kalimat lain.'],
['Sisanya pendukung','Jantung kuat, tidur nyenyak, tidak mudah sakit adalah contoh manfaatnya.']],'Gagasan utama: **olahraga membuat tubuh sehat**.'),
D('Amanat, tokoh, dan nilai','**Amanat** = pesan moral. **Tokoh** = pelaku cerita. **Nilai** = pelajaran baik dari perbuatan tokoh.'),
E('Jenis tokoh','**Protagonis**: tokoh utama yang biasanya baik.','**Antagonis**: tokoh yang menentang atau berbuat buruk.'),
S('Cara menemukan amanat','Lihat bagian akhir cerita.','Perhatikan akibat dari perbuatan tokoh.','Ubah menjadi nasihat: "Sebaiknya ..." atau "Jangan ...".'),
W('Membedah sebuah cerita','"Dini menemukan dompet di jalan. Ia mengembalikannya kepada Bu Ani. Bu Ani sangat bersyukur."',[
['Tokoh','Dini dan Bu Ani.'],
['Perbuatan','Dini ==mengembalikan dompet==.'],
['Nilai','Kejujuran.'],
['Amanat','Kembalikan barang yang bukan milik kita.']]),
Q('Semut rajin menyimpan makanan, sedangkan belalang hanya bermain. Saat musim dingin, belalang kelaparan. Amanatnya...',['bermain itu menyenangkan','rajinlah dan bersiap untuk masa depan','semut lebih besar dari belalang'],1,'Akibat perbuatan kedua tokoh mengajarkan kita untuk rajin dan bersiap.'),
Q('Raja yang serakah akhirnya ditinggalkan rakyatnya. Amanatnya...',['jangan serakah','jadilah raja','tinggallah di istana'],0,'Akibat buruk keserakahan menjadi nasihat.')]},
{t:'Objek, Karakter, dan Latar',ic:'wajah',cards:[
D('Kenalan dulu','**Karakter** adalah sifat tokoh. **Latar** adalah tempat, waktu, dan suasana cerita.'),
S('Tiga cara mengetahui sifat tokoh','Dari **perbuatannya**.','Dari **ucapannya**.','Dari **penjelasan penulis** atau tokoh lain.'),
E('Perbuatan dan ucapan menunjukkan sifat','Menolong nenek menyeberang → **suka menolong**.','Belajar setiap malam → **tekun**.','"Biar aku saja yang minta maaf dulu." → **rendah hati**.','Tidak mau berbagi bekal → **pelit**.'),
T('Latar itu **TWS**: **T**empat, **W**aktu, **S**uasana.'),
W('Mencari ketiga latar','"==Sore itu==, Raka dan ayahnya memancing di ==tepi danau==. Angin sejuk dan mereka ==tertawa bersama==."',[
['Tempat (di mana?)','Tepi danau.'],
['Waktu (kapan?)','Sore hari.'],
['Suasana (bagaimana rasanya?)','Menyenangkan, karena mereka tertawa bersama.']]),
E('Kata petunjuk suasana','Gembira: tertawa, bersorak.','Sedih: menangis, tertunduk.','Tegang: gemetar, jantung berdebar.'),
Q('"Malam itu hujan deras. Ani meringkuk di kamarnya." Latar tempatnya adalah...',['malam hari','kamar','hujan deras'],1,'Kamar adalah tempat. Malam hari adalah waktu.'),
Q('Budi membagi payungnya dengan teman yang kehujanan. Sifat Budi...',['peduli','sombong','penakut'],0,'Perbuatannya menunjukkan kepedulian.')]},
{t:'Ungkapan, Majas, dan Peribahasa',ic:'majas',cards:[
D('Kenalan dulu','Kiasan berarti makna yang **tidak sebenarnya**. Kiasan ada pada ungkapan, majas, dan peribahasa.'),
E('Ungkapan yang sering muncul','**Buah tangan** = oleh-oleh','**Besar kepala** = sombong','**Ringan tangan** = suka membantu (bisa juga suka memukul, lihat konteksnya)','**Kambing hitam** = orang yang disalahkan','**Buah bibir** = bahan pembicaraan'),
E('Empat majas utama','**Simile**: memakai seperti atau bagai. "Wajahnya pucat bagai kapas."','**Metafora**: menyamakan langsung. "Ibu adalah mentari rumah ini."','**Personifikasi**: benda bertingkah seperti manusia. "Angin membelai wajahku."','**Hiperbola**: berlebihan. "Suaranya menggelegar membelah langit."'),
W('Menentukan majas','"==Daun-daun menari== ditiup angin."',[
['Ada kata seperti atau bagai?','Tidak, jadi bukan simile.'],
['Benda melakukan perbuatan manusia?','Ya, daun "menari".']],'Majasnya **personifikasi**.'),
T('**Simi**le = **simi**lar, memakai kata pembanding. **Person**ifikasi = ada sifat **person** (manusia) yang dipinjamkan ke benda.'),
C('Peribahasa. Ketuk untuk melihat artinya',['Padi makin berisi makin merunduk','Makin pandai seseorang, makin rendah hati.'],['Berat sama dipikul, ringan sama dijinjing','Suka duka ditanggung bersama.']),
E('Peribahasa lain','**Sedikit demi sedikit, lama-lama menjadi bukit**: menabung sedikit akan menjadi banyak.','**Air beriak tanda tak dalam**: orang yang banyak bicara biasanya kurang ilmunya.','**Bagai pungguk merindukan bulan**: mengharapkan sesuatu yang sulit dicapai.'),
Q('"Bulan tersenyum di langit malam." Majas yang dipakai adalah...',['hiperbola','personifikasi','simile'],1,'Bulan diberi sifat manusia, yaitu tersenyum.'),
Q('"Andi besar kepala setelah menang lomba." Artinya Andi...',['sombong','sakit kepala','pintar'],0,'Besar kepala berarti sombong.')]}]},
{t:'Evaluasi dan Apresiasi',ic:'cek',sub:[
{t:'Kaitan Peristiwa dengan Kehidupan Sehari-hari',ic:'bumi',cards:[
D('Kenalan dulu','Cerita sering mirip pengalaman kita. Kita bisa mencari kejadian nyata yang **pola perbuatannya sama**.'),
S('Caranya','Tulis inti cerita dalam satu kalimat.','Abaikan nama dan benda, ambil perbuatan dan akibatnya.','Pilih contoh yang polanya sama.'),
W('Semut dan merpati','"Semut hampir tenggelam. Merpati menjatuhkan daun untuk menolongnya." Kejadian nyata apa yang mirip?',[
['Inti cerita','Ada yang kesulitan, lalu ditolong.'],
['Ambil polanya','==menolong yang kesusahan=='],
['Cari yang sama','Dina membantu temannya yang jatuh dari sepeda.']],'Keduanya sama-sama **menolong**.'),
W('Hati-hati jebakan','Cerita: "Tono jujur mengaku memecahkan vas." Mana yang sesuai? (a) Rani membeli vas baru. (b) Edo mengaku lupa mengerjakan PR.',[
['Cek pilihan a','Ada kata "vas", tetapi perbuatannya membeli. Tidak sama.'],
['Cek pilihan b','Tidak ada vas, tetapi perbuatannya mengaku jujur. Sama!']],'Jawabannya **b**.'),
T('Yang dicocokkan adalah **perbuatannya**, bukan kata bendanya.'),
Q('Petani tekun merawat padi sehingga panennya berlimpah. Contoh yang sesuai adalah...',['Tono pergi ke pasar','Sinta rajin berlatih menari lalu juara lomba','Lisa menonton televisi'],1,'Pola yang sama: tekun berusaha lalu berhasil.'),
Q('Cerita tentang anak yang menabung untuk membeli sepeda mirip dengan...',['Ayu menyisihkan uang jajan untuk membeli kamus','Ayu meminta sepeda sambil menangis','Ayu meminjam sepeda teman'],0,'Polanya sama: menyisihkan uang untuk tujuan.')]},
{t:'Kesesuaian Informasi dalam Teks',ic:'cek',cards:[
D('Kenalan dulu','Teks yang baik memakai **ejaan yang benar**, **kalimat efektif**, dan isinya **sesuai ide pokok**.'),
C('Boros atau efektif? Ketuk kartunya',['Boros','"Para siswa-siswa berbaris." Kata para dan siswa-siswa sama-sama jamak.'],['Efektif','"Para siswa berbaris." Hemat dan jelas.']),
E('Kalimat boros lainnya','"agar supaya" → cukup **agar** atau **supaya**.','"naik ke atas" → cukup **naik**.','"sangat indah sekali" → **sangat indah** atau **indah sekali**.'),
E('Ejaan yang sering keluar','Nama orang, tempat, hari, bulan memakai huruf kapital: **Siti**, **Kota Bandung**, hari **Senin**, bulan **Mei**.','**di** sebagai kata depan dipisah: **di rumah**. Sebagai imbuhan digabung: **dibaca**.','Uang ditulis **Rp5.000,00**.'),
W('Memperbaiki kalimat','"pada hari senin kami pergi ke pada kebun binatang di kota bandung"',[
['Huruf awal kalimat','pada → **Pada**.'],
['Nama hari dan kota','**Senin**, **Kota Bandung**.'],
['Kata yang tidak tepat','"ke pada kebun binatang" menjadi "ke kebun binatang".'],
['Tanda baca','Tambahkan titik di akhir.']],'"Pada hari Senin kami pergi ke kebun binatang di Kota Bandung."'),
W('Mencari kalimat yang tidak sesuai','(1) Sampah plastik sulit terurai. (2) Plastik dapat mencemari tanah. (3) Ayam berkokok setiap pagi. (4) Kita perlu mengurangi plastik.',[
['Tentukan ide pokok','Bahaya sampah plastik.'],
['Cek tiap kalimat','Kalimat ==(3)== membahas ayam, tidak berhubungan.']],'Yang tidak sesuai: **kalimat (3)**.'),
T('Periksa tiga hal: **E**jaan, **E**fektif, **K**esesuaian dengan ide pokok.'),
Q('Penulisan yang benar adalah...',['Hari ini hari senin.','Hari ini hari Senin.','hari ini hari Senin.'],1,'Nama hari dan awal kalimat memakai huruf kapital.'),
Q('Penulisan yang benar adalah...',['Buku itu dibaca di perpustakaan.','Buku itu di baca diperpustakaan.','Buku itu di baca di perpustakaan.'],0,'"dibaca" imbuhan (digabung), "di perpustakaan" kata depan (dipisah).')]},
{t:'Tanggapan terhadap Teks Fiksi',ic:'pensil',cards:[
D('Kenalan dulu','Teks fiksi adalah cerita rekaan. Tanggapan boleh berbeda-beda, tetapi harus punya **alasan dari isi cerita**.'),
S('Pola PAS','**P**endapat: setuju atau tidak?','**A**lasan: karena apa menurut cerita?','**S**aran: apa yang sebaiknya dilakukan?'),
E('Cerita latihan','"Anak kambing bermain sampai malam walaupun sudah dilarang ibunya. Ia tersesat dan ketakutan."'),
W('Menyusun tanggapan','Apa tanggapanmu terhadap perbuatan anak kambing?',[
['Pendapat','Aku tidak setuju dengan perbuatan anak kambing.'],
['Alasan','Karena ia tidak menuruti ibunya sehingga tersesat.'],
['Saran','Sebaiknya ia pulang sebelum malam.']],'Gabungan ketiganya menjadi tanggapan yang lengkap.'),
C('Tanggapan mana yang lebih baik? Ketuk kartunya',['"Anak kambingnya jelek!"','**Kurang baik**: tanpa alasan dan menghina tokoh.'],['"Ia seharusnya patuh agar tidak tersesat."','**Baik**: ada alasan dari cerita dan saran.']),
T('Tanggapan yang baik menilai **perbuatan tokoh**, bukan menyerang orangnya.'),
Q('Anak kambing tidak menuruti ibunya lalu ketakutan di malam hari. Tanggapan yang tepat adalah...',['anak kambing sangat hebat','seharusnya ia menuruti nasihat ibunya','ibu kambing yang salah'],1,'Cerita menunjukkan akibat tidak menuruti nasihat.'),
Q('Yang harus ada dalam tanggapan adalah...',['alasan','gambar','nama penulis'],0,'Pendapat perlu didukung alasan.')]}]}],
mtk:[
{t:'Bilangan',ic:'angka',sub:[
{t:'Bilangan Cacah sampai 1.000.000',ic:'angka',cards:[
D('Kenalan dulu','Bilangan cacah adalah 0, 1, 2, 3, dan seterusnya. Kita menulisnya dengan **angka** 0 sampai 9. Nilai sebuah angka bergantung pada **tempatnya**.'),
F('Tabel nilai tempat','nilaiTempat'),
W('Membaca bilangan 356.248','Berapa nilai setiap angka pada 356.248, dan bagaimana membacanya?',[
['Pisahkan tiap angka dari kiri','3 ada di ratus ribuan, 5 di puluh ribuan, 6 di ribuan, 2 di ratusan, 4 di puluhan, 8 di satuan.'],
['Hitung nilainya',['3 → 300.000','5 → 50.000','6 → 6.000','2 → 200','4 → 40','8 → 8']],
['Cek dengan menjumlahkan','300.000 + 50.000 + 6.000 + 200 + 40 + 8 = **356.248**. Cocok!'],
['Baca per kelompok tiga angka','356 | 248 dibaca: **tiga ratus lima puluh enam ribu dua ratus empat puluh delapan**.']]),
W('Membandingkan dua bilangan','Mana yang lebih besar, 482.150 atau 482.510?',[
['Hitung banyak angkanya','Sama-sama 6 angka, jadi bandingkan dari kiri.'],
['Bandingkan satu per satu','4 = 4, 8 = 8, 2 = 2. Masih sama.'],
['Berhenti di angka yang berbeda','Ratusannya: ==1== dan ==5==. Karena 1 < 5, maka 482.150 < 482.510.']],'**482.510** lebih besar.'),
W('Pembulatan','Bulatkan 47.682 ke ribuan terdekat.',[
['Cari angka ribuan','Angka ribuannya **7**.'],
['Lihat angka di sebelah kanannya','Yaitu ==6== (ratusan).'],
['Pakai aturannya','Kalau 5 atau lebih, naikkan 1. Kalau 4 atau kurang, tetap. Karena 6 ≥ 5, angka 7 menjadi 8.']],'47.682 ≈ **48.000**.'),
S('Urutan operasi hitung','Kerjakan yang di dalam **kurung** dulu.','Lalu **kali dan bagi**, urut dari kiri.','Terakhir **tambah dan kurang**, urut dari kiri.'),
W('Operasi hitung campuran','Hitung 250 + (40 − 15) × 8 : 4',[
['Kurung dulu','40 − 15 = ==25==. Soalnya menjadi 250 + 25 × 8 : 4.'],
['Kali (paling kiri)','25 × 8 = ==200==. Menjadi 250 + 200 : 4.'],
['Lalu bagi','200 : 4 = ==50==. Menjadi 250 + 50.'],
['Terakhir tambah','250 + 50 = 300.']],'Hasilnya **300**.'),
T('Cek pengurangan dengan penjumlahan. Contoh: 900 − 275 = 625, dicek 625 + 275 = 900.'),
Q('12 + 3 × 5 = ...',['75','27','60'],1,'Kali dulu: 3 × 5 = 15. Lalu 12 + 15 = 27.'),
Q('Nilai angka 7 pada 172.405 adalah...',['7.000','700','70.000'],2,'Angka 7 ada di tempat puluh ribuan.')]},
{t:'Faktor, Kelipatan, FPB, dan KPK',ic:'kpk',cards:[
D('Apa itu faktor?','**Faktor** adalah bilangan yang membagi habis (tidak bersisa). Cara mencarinya: cari pasangan perkalian.'),
E('Faktor dari 12','1 × 12 = 12','2 × 6 = 12','3 × 4 = 12','Jadi faktor 12 adalah **1, 2, 3, 4, 6, 12**.'),
D('Apa itu kelipatan?','**Kelipatan** adalah hasil perkalian dengan 1, 2, 3, dan seterusnya. Seperti melompat dengan jarak yang sama. Kelipatan 4: **4, 8, 12, 16, 20, ...**'),
D('Bilangan prima','**Bilangan prima** hanya punya 2 faktor, yaitu 1 dan dirinya sendiri: **2, 3, 5, 7, 11, 13, ...** Angka 1 bukan bilangan prima.'),
S('Cara membuat pohon faktor','Tulis bilangannya di paling atas.','Bagi dengan bilangan prima terkecil yang bisa (coba 2 dulu, lalu 3, lalu 5).','Kalau hasil baginya belum prima, bagi lagi.','Berhenti kalau semua ujung cabang sudah bilangan prima.'),
W('Membuat pohon faktor 12 dan 18','Cari faktor prima dari 12 dan 18.',[
['Gambar pohonnya','Perhatikan ujung-ujung cabang yang berwarna kuning. Itulah faktor primanya.','pohon1218'],
['Tulis faktor prima 12','12 : 2 = 6, lalu 6 : 2 = 3. Jadi 12 = **2 × 2 × 3** = 2² × 3.'],
['Tulis faktor prima 18','18 : 2 = 9, lalu 9 : 3 = 3. Jadi 18 = **2 × 3 × 3** = 2 × 3².']]),
W('Mencari FPB 12 dan 18','FPB = Faktor Persekutuan Terbesar. Ambil yang **dimiliki keduanya**.',[
['Pasangkan angka yang sama','Angka **hijau** diambil, angka abu-abu tidak diambil.','fpb1218'],
['Angka 2','12 punya dua buah angka 2, tetapi 18 hanya punya satu. Yang sama cuma ==satu angka 2==.'],
['Angka 3','12 punya satu angka 3, 18 punya dua. Yang sama cuma ==satu angka 3==.'],
['Kalikan yang hijau','FPB = 2 × 3 = 6.']],'FPB 12 dan 18 = **6**.'),
W('Mencari KPK 12 dan 18','KPK = Kelipatan Persekutuan Terkecil. Ambil **semua jenis angka**, masing-masing yang **jumlahnya paling banyak**.',[
['Pilih yang paling banyak','Angka **hijau** diambil.','kpk1218'],
['Angka 2','Paling banyak ada di 12, yaitu ==2 × 2==.'],
['Angka 3','Paling banyak ada di 18, yaitu ==3 × 3==.'],
['Kalikan','KPK = 2 × 2 × 3 × 3 = 36.']],'KPK 12 dan 18 = **36**.'),
W('Cek dengan cara mendaftar','Apakah benar FPB = 6 dan KPK = 36?',[
['Daftar faktornya',['Faktor 12: 1, 2, 3, 4, ==6==, 12','Faktor 18: 1, 2, 3, ==6==, 9, 18','Yang sama: 1, 2, 3, 6. Yang **terbesar** = 6.']],
['Daftar kelipatannya',['Kelipatan 12: 12, 24, ==36==, 48, ...','Kelipatan 18: 18, ==36==, 54, ...','Yang sama dan **terkecil** = 36.']]],'Cocok dengan cara pohon faktor.'),
C('FPB atau KPK? Ketuk kartunya',['FPB','Dipakai untuk **membagi rata**. Kata kunci: kelompok terbanyak, sama banyak.'],['KPK','Dipakai untuk **bertemu lagi**. Kata kunci: bersamaan lagi, setiap ... hari.']),
W('Soal cerita FPB','Ibu punya 24 apel dan 36 jeruk. Semua dibagi sama rata ke dalam kantong. Berapa kantong paling banyak?',[
['Tentukan FPB atau KPK','Ada kata "dibagi sama rata" dan "paling banyak", jadi pakai **FPB**.'],
['Faktorkan',['24 = 2 × 2 × 2 × 3','36 = 2 × 2 × 3 × 3']],
['Ambil yang sama','==2 × 2 × 3== = 12.'],
['Isi tiap kantong','Apel 24 : 12 = 2 buah. Jeruk 36 : 12 = 3 buah.']],'Paling banyak **12 kantong**, tiap kantong 2 apel dan 3 jeruk.'),
W('Soal cerita KPK','Lampu merah menyala setiap 4 detik, lampu hijau setiap 6 detik. Sekarang menyala bersama. Kapan bersama lagi?',[
['Daftar waktu lampu menyala',['Merah: 4, 8, ==12==, 16, 20','Hijau: 6, ==12==, 18, 24']],
['Cari yang pertama sama','Angka 12 muncul di keduanya.']],'Menyala bersama lagi setelah **12 detik**.'),
Q('FPB dari 20 dan 30 adalah...',['60','5','10'],2,'20 = 2 × 2 × 5 dan 30 = 2 × 3 × 5. Yang sama: 2 × 5 = 10.'),
Q('KPK dari 8 dan 12 adalah...',['24','4','96'],0,'8 = 2 × 2 × 2 dan 12 = 2 × 2 × 3. Ambil 2 × 2 × 2 × 3 = 24.')]},
{t:'Pecahan',ic:'pecah',cards:[
D('Kenalan dulu','Pecahan menunjukkan bagian dari keseluruhan yang dibagi **sama besar**. Pada 3/4: angka 4 (**penyebut**) = dibagi menjadi 4 bagian, angka 3 (**pembilang**) = yang diambil 3 bagian.'),
F('Pecahan senilai','pecahan'),
W('Membuat dan menyederhanakan pecahan','Sederhanakan 12/18.',[
['Cari FPB pembilang dan penyebut','FPB 12 dan 18 = ==6==.'],
['Bagi atas dan bawah dengan 6','12 : 6 = 2 dan 18 : 6 = 3.']],'12/18 = **2/3**.'),
W('Menjumlahkan beda penyebut','Berapa 1/2 + 1/3?',[
['Cari KPK penyebut','KPK 2 dan 3 = ==6==.'],
['Ubah jadi berpenyebut 6',['1/2 = 3/6 (atas dan bawah dikali 3)','1/3 = 2/6 (atas dan bawah dikali 2)'],'jumlahPecahan'],
['Jumlahkan pembilangnya saja','3/6 + 2/6 = 5/6. Penyebut tetap 6.']],'1/2 + 1/3 = **5/6**.'),
W('Mengurangkan pecahan','Berapa 3/4 − 1/8?',[
['Samakan penyebut','KPK 4 dan 8 = 8. Jadi 3/4 = 6/8.'],
['Kurangkan pembilang','6/8 − 1/8 = 5/8.']],'Hasilnya **5/8**.'),
W('Mengalikan pecahan','Berapa 2/3 × 4/5?',[
['Kalikan atas dengan atas','2 × 4 = 8.'],
['Kalikan bawah dengan bawah','3 × 5 = 15.']],'Hasilnya **8/15**.'),
W('Membagi pecahan','Berapa 3/4 : 1/8?',[
['Ubah bagi jadi kali, balik pecahan kedua','3/4 × ==8/1==.'],
['Kalikan','(3 × 8) / (4 × 1) = 24/4 = 6.']],'Hasilnya **6**. Artinya, dalam 3/4 ada 6 potong seperdelapan.'),
W('Pecahan, desimal, dan persen','Ubah 3/4 menjadi desimal dan persen.',[
['Jadikan penyebut 100','3/4 = 75/100 (atas bawah dikali 25).'],
['Tulis hasilnya','75/100 = **0,75** = **75%**.']]),
T('Saat menjumlah atau mengurang, **penyebut tidak ikut dijumlah**. 1/2 + 1/3 bukan 2/5.'),
Q('1/2 + 1/4 = ...',['2/6','3/4','1/4'],1,'1/2 = 2/4, jadi 2/4 + 1/4 = 3/4.'),
Q('25% dari 80 adalah...',['20','25','55'],0,'25% = 1/4, dan 80 : 4 = 20.')]}]},
{t:'Geometri dan Pengukuran',ic:'bangun',sub:[
{t:'Pengukuran',ic:'penggaris',cards:[
D('Kenalan dulu','Mengukur artinya membandingkan sesuatu dengan **satuan**: meter untuk panjang, gram untuk berat, liter untuk isi, detik untuk waktu.'),
F('Tangga satuan panjang','tangga'),
W('Mengubah satuan panjang','2,5 km = ... m',[
['Hitung anak tangga','Dari km ke m turun ==3 tangga== (km → hm → dam → m).'],
['Turun berarti dikali','10 × 10 × 10 = 1.000.'],
['Hitung','2,5 × 1.000 = 2.500.']],'2,5 km = **2.500 m**.'),
W('Naik tangga','450 cm = ... m',[
['Hitung anak tangga','Dari cm ke m naik 2 tangga.'],
['Naik berarti dibagi','450 : 100 = 4,5.']],'450 cm = **4,5 m**.'),
E('Satuan berat','1 ton = 1.000 kg','1 kuintal = 100 kg','1 kg = 1.000 gram','1 ons = 100 gram'),
E('Satuan waktu','1 menit = 60 detik','1 jam = 60 menit','1 hari = 24 jam','1 minggu = 7 hari, 1 tahun = 12 bulan'),
W('Menghitung lama waktu','Dina belajar dari pukul 07.45 sampai 09.20. Berapa lama?',[
['Lompat ke jam bulat','07.45 → 08.00 = 15 menit.'],
['Lompat lagi','08.00 → 09.00 = 60 menit, lalu 09.00 → 09.20 = 20 menit.'],
['Jumlahkan','15 + 60 + 20 = 95 menit.']],'Lamanya **1 jam 35 menit**.'),
E('Rumus kecepatan, jarak, waktu','Kecepatan = jarak : waktu','Jarak = kecepatan × waktu','Waktu = jarak : kecepatan'),
W('Menghitung kecepatan','Ayah menempuh 120 km dalam 2 jam. Berapa kecepatannya?',[
['Tulis yang diketahui','Jarak = 120 km, waktu = 2 jam.'],
['Pilih rumus','Kecepatan = jarak : waktu.'],
['Hitung','120 : 2 = 60.']],'Kecepatannya **60 km/jam**.'),
F('Jenis sudut','sudut'),
T('Samakan dulu satuannya sebelum menghitung. Ini kesalahan yang paling sering terjadi.'),
Q('3 km = ... m',['30','300','3.000'],2,'1 km = 1.000 m, jadi 3 km = 3.000 m.'),
Q('2 jam 15 menit = ... menit',['135','215','75'],0,'2 × 60 = 120, ditambah 15 = 135.')]},
{t:'Bangun Datar',ic:'bangun',cards:[
D('Keliling dan luas','**Keliling** = panjang garis mengitari bangun (seperti memagari kebun). **Luas** = besar daerah di dalamnya (seperti memasang ubin).'),
F('Bangun datar yang perlu kamu kenal','datar'),
W('Persegi panjang','Panjangnya 6 cm dan lebarnya 4 cm. Cari keliling dan luasnya.',[
['Lihat gambarnya','Setiap kotak kecil berukuran 1 cm × 1 cm.','petak'],
['Keliling','Jumlahkan semua sisi: 6 + 4 + 6 + 4 = 20 cm. Rumusnya K = 2 × (p + l).'],
['Luas','Ada 4 baris, tiap baris 6 kotak: 6 × 4 = 24 kotak. Rumusnya L = p × l.']],'K = **20 cm**, L = **24 cm²**.'),
W('Persegi','Sisinya 5 cm.',[
['Keliling','4 × sisi = 4 × 5 = 20 cm.'],
['Luas','sisi × sisi = 5 × 5 = 25 cm².']]),
W('Segitiga','Alasnya 10 cm dan tingginya 6 cm. Berapa luasnya?',[
['Kenapa dikali 1/2?','Segitiga adalah setengah dari persegi panjang.','setengah'],
['Hitung','1/2 × 10 × 6 = 30.']],'Luasnya **30 cm²**.'),
E('Rumus bangun lain','**Jajargenjang**: L = alas × tinggi. Contoh: 8 × 5 = 40 cm².','**Trapesium**: L = 1/2 × (jumlah sisi sejajar) × tinggi. Contoh: 1/2 × (6 + 10) × 4 = 32 cm².','**Layang-layang dan belah ketupat**: L = 1/2 × diagonal 1 × diagonal 2. Contoh: 1/2 × 8 × 6 = 24 cm².'),
W('Lingkaran','Jari-jarinya 7 cm. Cari keliling dan luas (pi = 22/7).',[
['Keliling','2 × 22/7 × 7 = 44 cm.'],
['Luas','22/7 × 7 × 7 = 154 cm².']],'K = **44 cm**, L = **154 cm²**.'),
T('Keliling satuannya cm atau m. Luas satuannya **cm²** atau **m²**.'),
Q('Luas segitiga beralas 10 cm dan tinggi 6 cm adalah... cm²',['60','30','16'],1,'1/2 × 10 × 6 = 30.'),
Q('Keliling persegi bersisi 9 cm adalah... cm',['36','81','18'],0,'4 × 9 = 36.')]},
{t:'Bangun Ruang',ic:'kubus',cards:[
D('Sisi, rusuk, titik sudut','**Sisi** = bidang permukaannya. **Rusuk** = garis pertemuan dua sisi. **Titik sudut** = ujung tempat rusuk bertemu. **Volume** = isi bangun.'),
F('Bangun ruang','ruang'),
W('Volume balok','Balok dengan panjang 5 cm, lebar 3 cm, tinggi 4 cm.',[
['Hitung kubus kecil di lapisan bawah','5 × 3 = 15 kubus kecil.'],
['Hitung banyak lapisan','Tingginya 4 cm, jadi ada 4 lapisan.'],
['Kalikan','15 × 4 = 60.']],'Volume = p × l × t = **60 cm³**.'),
W('Volume kubus','Rusuknya 4 cm.',[
['Pakai rumus','V = rusuk × rusuk × rusuk.'],
['Hitung','4 × 4 = 16, lalu 16 × 4 = 64.']],'Volume = **64 cm³**.'),
W('Volume dalam liter','Akuarium berukuran 50 cm × 20 cm × 30 cm. Berapa liter airnya kalau penuh?',[
['Hitung volume','50 × 20 × 30 = 30.000 cm³.'],
['Ubah ke liter','1 liter = 1.000 cm³, jadi 30.000 : 1.000 = 30.']],'Isinya **30 liter**.'),
W('Luas permukaan kubus','Rusuknya 5 cm.',[
['Luas satu sisi','5 × 5 = 25 cm².'],
['Kubus punya 6 sisi','6 × 25 = 150 cm².']],'Luas permukaan = **150 cm²**.'),
T('Kubus dan balok sama-sama punya **6 sisi, 8 titik sudut, 12 rusuk**.'),
Q('Volume kubus dengan rusuk 4 cm adalah... cm³',['16','64','12'],1,'4 × 4 × 4 = 64.'),
Q('Balok 10 × 4 × 2 cm volumenya... cm³',['80','16','40'],0,'10 × 4 × 2 = 80.')]}]},
{t:'Data',ic:'batang',sub:[
{t:'Mengumpulkan dan Membaca Data dalam Tabel',ic:'tabel',cards:[
D('Kenalan dulu','**Data** adalah kumpulan informasi. Data bisa dikumpulkan dengan **bertanya (wawancara)**, **mengamati**, atau **mengisi angket**.'),
W('Dari data acak menjadi tabel','Warna kesukaan 10 siswa: merah, biru, biru, hijau, merah, biru, hijau, biru, merah, biru.',[
['Tulis jenisnya','Ada 3 jenis: merah, biru, hijau.'],
['Hitung satu per satu','Coret data yang sudah dihitung supaya tidak terhitung dua kali.'],
['Hasilnya',['Merah = 3','Biru = 5','Hijau = 2']],
['Cek total','3 + 5 + 2 = 10. Sesuai banyak siswa.']]),
F('Tabel dengan turus','tabel'),
W('Membaca tabel','Gunakan tabel ekstrakurikuler di atas.',[
['Terbanyak','Cari angka terbesar: ==Basket, 8 siswa==.'],
['Tersedikit','Cari angka terkecil: ==Tari, 2 siswa==.'],
['Selisih','8 − 2 = 6 siswa.'],
['Seluruhnya','7 + 5 + 2 + 8 + 3 = 25 siswa.']]),
W('Rata-rata, modus, median','Nilai ulangan: 7, 8, 6, 8, 9, 8, 10.',[
['Rata-rata (dibagi rata)','Jumlah = 56. Banyak data = 7. 56 : 7 = **8**.'],
['Modus (paling sering muncul)','Angka 8 muncul 3 kali, jadi modusnya **8**.'],
['Median (nilai tengah)','Urutkan: 6, 7, 8, ==8==, 8, 9, 10. Yang di tengah **8**.']]),
T('Cek totalnya. Jumlah angka di tabel harus sama dengan banyak data awal.'),
Q('Tabel: apel 8, jeruk 5. Selisih apel dan jeruk adalah...',['3','13','5'],0,'8 − 5 = 3.'),
Q('Modus dari 4, 5, 5, 6, 7 adalah...',['4','7','5'],2,'Angka 5 paling sering muncul.')]},
{t:'Membaca dan Menyajikan Data dalam Diagram',ic:'batang',cards:[
D('Kenapa pakai diagram?','Diagram membuat data **lebih cepat dibandingkan** karena berupa gambar.'),
F('Diagram gambar','dgambar'),
W('Membaca diagram gambar','Satu 🥤 = 5 gelas. Berapa jus mangga yang terjual?',[
['Hitung gambarnya','Jus mangga ada 5 gambar.'],
['Kalikan dengan keterangan','5 × 5 = 25.']],'Terjual **25 gelas**.'),
F('Diagram batang','dbatang'),
W('Membaca diagram batang','Berapa selisih air mineral dan kopi?',[
['Lihat ujung batang',['Air mineral = 40','Kopi = 15']],
['Kurangkan','40 − 15 = 25.']],'Selisihnya **25 gelas**.'),
S('Cara membuat diagram batang','Buat garis mendatar (jenis data) dan garis tegak (jumlah).','Tentukan skala yang jaraknya sama, misalnya 0, 10, 20, 30.','Gambar batang dengan lebar sama setinggi jumlahnya.','Beri judul dan keterangan.'),
W('Diagram lingkaran','Dari 40 siswa, 25% suka renang. Berapa siswa?',[
['Seluruh lingkaran = 100%','25% sama dengan seperempat lingkaran.','lingkaran'],
['Hitung','25/100 × 40 = 10.']],'**10 siswa** suka renang.'),
T('Selalu baca **judul**, **keterangan**, dan **skala** sebelum menjawab.'),
Q('Satu gambar mewakili 5 siswa. Ada 4 gambar. Banyak siswa adalah...',['9','20','45'],1,'4 × 5 = 20 siswa.'),
Q('Setengah diagram lingkaran dari 60 siswa sama dengan... siswa',['30','50','15'],0,'Setengah dari 60 adalah 30.')]}]}]};})();

/* Gambar untuk materi */
const FIG={
datar:`<svg viewBox='0 0 640 262' style='width:100%;max-width:640px'><rect class='fg' x='45' y='22' width='70' height='70'/><text class='ft' x='80' y='115'>Persegi</text><rect class='fg' x='190' y='32' width='100' height='55'/><text class='ft' x='240' y='115'>Persegi panjang</text><polygon class='fg' points='360,92 440,92 400,28'/><path class='fd' d='M400 28V92'/><text class='fs' x='410' y='66'>t</text><text class='ft' x='400' y='115'>Segitiga</text><polygon class='fg' points='510,92 590,92 610,30 530,30'/><text class='ft' x='560' y='115'>Jajargenjang</text><polygon class='fg' points='35,215 125,215 105,162 55,162'/><text class='ft' x='80' y='250'>Trapesium</text><polygon class='fg' points='240,148 272,185 240,230 208,185'/><path class='fd' d='M240 148V230M208 185H272'/><text class='ft' x='240' y='250'>Layang-layang</text><polygon class='fg' points='400,150 440,190 400,230 360,190'/><path class='fd' d='M400 150V230M360 190H440'/><text class='ft' x='400' y='250'>Belah ketupat</text><circle class='fg' cx='560' cy='190' r='40'/><path class='fd' d='M560 190H600'/><text class='fs' x='580' y='184'>r</text><text class='ft' x='560' y='250'>Lingkaran</text></svg>`,
ruang:`<svg viewBox='0 0 480 285' style='width:100%;max-width:480px'><polygon class='fg' points='40,45 100,45 120,25 60,25'/><polygon class='fg' points='100,45 120,25 120,85 100,105'/><rect class='fg' x='40' y='45' width='60' height='60'/><text class='ft' x='80' y='128'>Kubus</text><text class='fs' x='80' y='142'>6 sisi, 8 titik, 12 rusuk</text><polygon class='fg' points='195,55 285,55 310,35 220,35'/><polygon class='fg' points='285,55 310,35 310,85 285,105'/><rect class='fg' x='195' y='55' width='90' height='50'/><text class='ft' x='245' y='128'>Balok</text><text class='fs' x='245' y='142'>6 sisi, 8 titik, 12 rusuk</text><polygon class='fg' points='435,105 460,85 400,85 375,105'/><polygon class='fg' points='405,60 435,105 460,85 430,40'/><polygon class='fg' points='375,105 435,105 405,60'/><text class='ft' x='417' y='128'>Prisma segitiga</text><text class='fs' x='417' y='142'>5 sisi, 6 titik, 9 rusuk</text><path class='fg' d='M45 165v70a35 10 0 0 0 70 0v-70'/><ellipse class='fg' cx='80' cy='165' rx='35' ry='10'/><text class='ft' x='80' y='263'>Tabung</text><text class='fs' x='80' y='277'>2 rusuk lengkung</text><ellipse class='fd' cx='240' cy='235' rx='35' ry='10'/><path class='fg' d='M205 235a35 10 0 0 0 70 0L240 155Z'/><text class='ft' x='240' y='263'>Kerucut</text><text class='fs' x='240' y='277'>1 titik puncak</text><polygon class='fg' points='350,235 420,235 440,215 370,215'/><path class='fd' d='M370 215L395 155'/><polygon class='fg' points='420,235 440,215 395,155'/><polygon class='fg' points='350,235 420,235 395,155'/><text class='ft' x='395' y='263'>Limas segi empat</text><text class='fs' x='395' y='277'>5 sisi, 5 titik, 8 rusuk</text></svg>`,
tangga:`<svg viewBox='0 0 640 215' style='width:100%;max-width:640px'>${['km','hm','dam','m','dm','cm','mm'].map((u,i)=>`<rect class='fa' x='${8+88*i}' y='${14+18*i}' width='84' height='44' rx='6'/><text class='ft' x='${50+88*i}' y='${41+18*i}'>${u}</text>`).join('')}<text class='ft' x='320' y='170'>Turun 1 tangga (ke kanan): dikali 10</text><text class='ft' x='320' y='192'>Naik 1 tangga (ke kiri): dibagi 10</text><text class='fs' x='320' y='210'>Untuk luas: setiap tangga dikali atau dibagi 100</text></svg>`};
const tl=n=>'<s>||||</s> '.repeat(Math.floor(n/5))+'|'.repeat(n%5),tdx="style='border:2px solid var(--bd);padding:6px'";
const EK=[['Futsal',7],['Taekwondo',5],['Tari',2],['Basket',8],['Musik',3]],MN=[['Kopi',15],['Es teh manis',30],['Jus mangga',25],['Jus jeruk',20],['Air mineral',40]];
Object.assign(FIG,{
tabel:`<table style='width:100%;border-collapse:collapse;text-align:center'><tr><th ${tdx}>Ekstrakurikuler</th><th ${tdx}>Turus</th><th ${tdx}>Banyak siswa</th></tr>${EK.map(r=>`<tr><td ${tdx}>${r[0]}</td><td ${tdx}>${tl(r[1])}</td><td ${tdx}>${r[1]}</td></tr>`).join('')}<tr><td ${tdx} colspan='2'><b>Jumlah</b></td><td ${tdx}><b>25</b></td></tr></table><p class='mu' style='margin:6px 0 0'>Satu garis = 1 data. Garis yang dicoret = 5 data.</p>`,
dgambar:`${MN.map(r=>`<div style='display:flex;gap:8px;align-items:center;padding:3px 0'><span style='width:110px'>${r[0]}</span><span>${'🥤'.repeat(r[1]/5)}</span></div>`).join('')}<p class='mu' style='margin:6px 0 0'>Keterangan: 🥤 = 5 gelas</p>`,
dbatang:`<svg viewBox='0 0 400 232' style='width:100%;max-width:420px'>${[0,10,20,30,40].map(v=>`<path class='fd' d='M40 ${180-v*3.5}H390'/><text class='fs' x='30' y='${184-v*3.5}'>${v}</text>`).join('')}${MN.map((r,i)=>`<rect class='fa' x='${55+i*68}' y='${180-r[1]*3.5}' width='46' height='${r[1]*3.5}'/><text class='ft' x='${78+i*68}' y='${174-r[1]*3.5}'>${r[1]}</text><text class='fs' x='${78+i*68}' y='197'>${r[0].split(' ')[0]}</text><text class='fs' x='${78+i*68}' y='209'>${r[0].split(' ')[1]||''}</text>`).join('')}<text class='fs' x='215' y='227'>Jenis minuman (jumlah gelas terjual)</text></svg>`,
sudut:`<svg viewBox='0 0 640 135' style='width:100%;max-width:640px'>${[[45,'Lancip','&lt; 90°'],[90,'Siku-siku','90°'],[135,'Tumpul','90° - 180°'],[180,'Lurus','180°']].map((s,i)=>{const cx=(s[0]==180?80:50)+i*160,cy=88,a=s[0]*Math.PI/180,x=cx+60*Math.cos(a),y=cy-60*Math.sin(a),r=22;return `<path class='fg' style='fill:none' d='M${cx+(s[0]==180?-60:0)} ${cy}H${cx+60}M${cx} ${cy}L${x} ${y}'/>${s[0]==90?`<path class='fd' d='M${cx+14} ${cy}V${cy-14}H${cx}'/>`:`<path class='fd' d='M${cx+r} ${cy}A${r} ${r} 0 0 0 ${cx+r*Math.cos(a)} ${cy-r*Math.sin(a)}'/>`}<text class='ft' x='${cx+20}' y='112'>${s[1]}</text><text class='fs' x='${cx+20}' y='127'>${s[2]}</text>`}).join('')}</svg>`,
pecahan:`<svg viewBox='0 0 400 172' style='width:100%;max-width:420px'>${[[1,2],[2,4],[4,8]].map((f,i)=>{const n=f[1],w=300/n;return Array.from({length:n},(_,j)=>`<rect class='${j<f[0]?'fa':'fg'}' style='${j<f[0]?'':'fill:var(--sf)'}' x='${10+j*w}' y='${12+i*52}' width='${w}' height='34'/>`).join('')+`<text class='ft' x='360' y='${35+i*52}'>${f[0]}/${f[1]}</text>`}).join('')}<text class='fs' x='200' y='168'>1/2 = 2/4 = 4/8 (bagian yang diwarnai sama luas)</text></svg>`,
pohon:`<svg viewBox='0 0 320 150' style='width:100%;max-width:340px'><path class='fd' d='M120 38L92 64M120 38L148 64M150 92L132 108M150 92L168 108'/>${[[120,28,'30'],[90,82,'2'],[150,82,'15'],[130,126,'3'],[170,126,'5']].map(p=>`<circle class='fa' cx='${p[0]}' cy='${p[1]-5}' r='15'/><text class='ft' x='${p[0]}' y='${p[1]}'>${p[2]}</text>`).join('')}<text class='fs' x='255' y='70'>30 = 2 x 3 x 5</text><text class='fs' x='255' y='86'>(faktor prima)</text></svg>`});

/* Gambar tambahan: nilai tempat, pohon faktor berwarna, dan lain-lain */
const svg=(w,h,b)=>`<svg viewBox='0 0 ${w} ${h}' style='width:100%;max-width:${w+40}px;display:block'>${b}</svg>`;
const tx=(x,y,t,c='ft')=>`<text class='${c}' x='${x}' y='${y}'>${t}</text>`;
/* warna simpul: fa = faktor prima (kuning), pick = diambil (hijau), skip = tidak diambil, fg = belum prima */
const simpul=(x,y,v,c)=>`<circle class='${c}' cx='${x}' cy='${y}' r='15'/>`+tx(x,y+5,v);
const pohon=(x,n,a,m,b,c,w)=>`<path class='fd' d='M${x} 45L${x-35} 80M${x} 45L${x+25} 80M${x+25} 100L${x} 140M${x+25} 100L${x+55} 140'/>`+simpul(x,38,n,'fg')+simpul(x-40,90,a,w[0])+simpul(x+28,90,m,'fg')+simpul(x-2,148,b,w[1])+simpul(x+58,148,c,w[2]);
const duaPohon=(w12,w18,ket)=>svg(360,200,pohon(80,12,2,6,2,3,w12)+pohon(255,18,2,9,3,3,w18)+tx(180,190,ket,'fs'));
Object.assign(FIG,{
pohon1218:duaPohon(['fa','fa','fa'],['fa','fa','fa'],'Kuning = bilangan prima (ujung cabang)'),
fpb1218:duaPohon(['pick','skip','pick'],['pick','pick','skip'],'Hijau = sama-sama dimiliki → 2 × 3 = 6'),
kpk1218:duaPohon(['pick','pick','skip'],['skip','pick','pick'],'Hijau = paling banyak → 2 × 2 × 3 × 3 = 36'),
nilaiTempat:`<table class='qtab' style='width:100%;font-size:.8rem'><tr>${['Ratus ribuan','Puluh ribuan','Ribuan','Ratusan','Puluhan','Satuan'].map(x=>`<th style='padding:4px'>${x}</th>`).join('')}</tr><tr>${[3,5,6,2,4,8].map(x=>`<td style='padding:4px'><b>${x}</b></td>`).join('')}</tr></table>`,
jumlahPecahan:svg(340,150,[[3,'3/6','fa'],[2,'2/6','pick'],[5,'5/6','']].map((r,i)=>Array.from({length:6},(_,j)=>`<rect class='${i<2?(j<r[0]?r[2]:'skip'):(j<3?'fa':j<5?'pick':'skip')}' x='${10+j*45}' y='${8+i*47}' width='45' height='34'/>`).join('')+tx(310,30+i*47,r[1])).join('')),
petak:svg(300,200,Array.from({length:24},(_,i)=>`<rect class='fg' x='${30+(i%6)*40}' y='${10+Math.floor(i/6)*40}' width='40' height='40'/>`).join('')+tx(150,190,'panjang 6 cm')+tx(15,95,'4')),
setengah:svg(300,170,`<rect class='skip' x='40' y='10' width='220' height='130'/><polygon class='pick' points='40,140 260,140 150,10'/><path class='fd' d='M150 10V140'/>`+tx(150,162,'alas 10 cm')+tx(176,90,'6 cm')),
lingkaran:svg(260,140,`<circle class='fg' cx='70' cy='70' r='55'/><path class='pick' d='M70 70V15A55 55 0 0 1 125 70Z'/>`+tx(190,65,'Hijau = 25%')+tx(190,85,'(seperempat)','fs')),
baganLebah:svg(340,170,`<rect class='fa' x='110' y='10' width='120' height='38' rx='8'/>${tx(170,34,'Kegunaan lebah')}<path class='fd' d='M170 48L85 100M170 48L255 100'/><rect class='fg' x='10' y='100' width='150' height='55' rx='8'/>${tx(85,123,'Bagi tumbuhan:')+tx(85,142,'penyerbukan')}<rect class='fg' x='180' y='100' width='150' height='55' rx='8'/>${tx(255,123,'Bagi manusia:')+tx(255,142,'madu dan lilin')}`)});
