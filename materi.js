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
const MATERI={
indo:[
{t:'Pemahaman Tekstual',ic:'baca',sub:[
{t:'Kata dan Maknanya',ic:'kata',cards:[
{k:'def',p:'Setiap kata punya makna. Ada makna yang **sebenarnya**, ada juga makna **kiasan** yang membawa kesan dan perasaan.'},
{k:'cmp',h:'Panas yang mana? Ketuk kartunya',a:['Denotatif','"Teh ini **panas**." Artinya suhunya tinggi, sesuai kamus.'],b:['Konotatif','"Hatinya **panas** melihat adiknya dimarahi." Artinya kesal, bukan soal suhu.']},
{k:'ex',h:'Sinonim dan antonim',l:['**Sinonim** = kata yang maknanya sama. Contoh: indah = elok.','**Antonim** = kata yang maknanya berlawanan. Contoh: rajin lawan malas.']},
{k:'steps',h:'Membaca imbuhan',l:['**me-** membentuk kata kerja: baca menjadi membaca.','**pe-** menunjukkan pelaku: tulis menjadi penulis.','**ter-** bisa berarti tidak sengaja: jatuh menjadi terjatuh.']},
{k:'tip',p:'Bingung denotatif atau konotatif? Ganti kata itu dengan arti kamusnya. Kalau kalimatnya jadi aneh, berarti konotatif.'},
{k:'quiz',q:'"Kak Rina adalah **kutu buku**." Kutu buku berarti...',o:['serangga di dalam buku','orang yang gemar membaca','buku yang sudah tua'],a:1,e:'Kutu buku adalah ungkapan kiasan untuk orang yang gemar membaca.'}]},
{t:'Objek dalam Teks',ic:'cari',cards:[
{k:'def',p:'Objek adalah hal yang sedang dibahas dalam teks: orang, hewan, benda, tempat, atau peristiwa.'},
{k:'steps',h:'Cara menemukan objek',l:['Baca teks sampai selesai.','Catat ciri-ciri yang disebutkan: warna, bentuk, rasa, atau tempat.','Cocokkan ciri-ciri itu dengan benda yang paling pas.']},
{k:'ex',h:'Tebak objeknya!',l:['"Bulat, merah, menggantung di dahan, rasanya manis dan segar." Objeknya: **apel**.']},
{k:'cmp',h:'Dua jenis teks yang sering muncul',a:['Teks deskripsi','Menggambarkan objek dengan terperinci: warna, bentuk, ukuran.'],b:['Teks laporan','Memuat hasil pengamatan, percobaan, kegiatan, atau perjalanan.']},
{k:'tip',p:'Laporan percobaan selalu punya **alat dan bahan** serta **langkah kerja**.'},
{k:'quiz',q:'Teks menyebut: berbulu lebat, ekornya panjang, suka mengeong. Objeknya adalah...',o:['kelinci','kucing','burung'],a:1,e:'Suka mengeong adalah ciri khas kucing.'}]},
{t:'Menyajikan Kembali Informasi',ic:'bagan',cards:[
{k:'def',p:'Isi teks yang panjang bisa ditulis ulang secara singkat sebagai **bagan** atau **ikhtisar**.'},
{k:'cmp',h:'Bedanya apa? Ketuk kartunya',a:['Bagan','Ide pokok disusun dalam kotak-kotak dengan anak panah.'],b:['Ikhtisar','Ringkasan berbentuk tulisan yang setia pada isi teks.']},
{k:'steps',h:'Langkah membuat ikhtisar',l:['Baca teks dengan teliti.','Temukan ide pokok tiap paragraf.','Tulis ide pokok itu berurutan, singkat, dan tanpa menambah hal baru.']},
{k:'tip',p:'Ide pokok sering ada di kalimat pertama atau kalimat terakhir paragraf.'},
{k:'quiz',q:'Langkah pertama sebelum membuat ikhtisar adalah...',o:['menulis kesimpulan','membaca teks dengan teliti','menambahkan informasi baru'],a:1,e:'Kita harus memahami isi teks dulu sebelum meringkasnya.'}]},
{t:'Informasi Tersurat dan Tersirat',ic:'baca',cards:[
{k:'cmp',h:'Dua jenis informasi. Ketuk kartunya',a:['Tersurat','Tertulis jelas. Kamu bisa menunjuk kalimatnya.'],b:['Tersirat','Tidak tertulis, tetapi bisa disimpulkan dari isi teks.']},
{k:'ex',h:'Coba perhatikan',l:['"Sejak pagi Mira terus melihat jam dan menghela napas."','Tersurat: Mira melihat jam.','Tersirat: Mira sedang gelisah menunggu sesuatu.']},
{k:'steps',h:'Cara menjawab',l:['Cari kalimat yang sama dengan pilihan jawaban (tersurat).','Tanyakan "apa maksud penulis?" untuk informasi tersirat.','Pilih jawaban yang tidak bertentangan dengan teks.']},
{k:'tip',p:'Hati-hati pada pilihan yang memakai kata **semua**, **selalu**, atau **tidak pernah**. Sering kali itu jebakan.'},
{k:'quiz',q:'Teks: "Dodi membawa payung dan jas hujan ke sekolah." Informasi tersirat yang tepat adalah...',o:['Dodi menyukai payung','cuaca hari itu kemungkinan hujan','Dodi tidak suka kepanasan'],a:1,e:'Orang membawa payung dan jas hujan kalau mengira akan hujan.'}]}]},
{t:'Pemahaman Inferensial',ic:'hati',sub:[
{t:'Gagasan, Amanat, Tokoh, dan Nilai',ic:'hati',cards:[
{k:'cmp',h:'Dua jenis gagasan. Ketuk kartunya',a:['Gagasan utama','Inti seluruh paragraf. Semua kalimat berhubungan dengannya.'],b:['Gagasan pendukung','Penjelas: contoh, sebab, atau akibat.']},
{k:'def',p:'**Amanat** adalah pesan moral. **Tokoh** adalah pelaku cerita. **Nilai** adalah pelajaran baik dari perbuatan tokoh.'},
{k:'steps',h:'Menemukan amanat',l:['Lihat bagian akhir cerita.','Perhatikan akibat dari perbuatan tokoh.','Ubah menjadi nasihat: "Sebaiknya ..." atau "Jangan ...".']},
{k:'ex',h:'Contoh',l:['Dini menemukan dompet lalu mengembalikannya kepada pemiliknya.','Nilai: **kejujuran**.','Amanat: jujurlah walaupun tidak ada yang melihat.']},
{k:'quiz',q:'Semut rajin menyimpan makanan, sedangkan belalang hanya bermain. Saat musim dingin, belalang kelaparan. Amanatnya...',o:['bermain itu menyenangkan','rajinlah dan bersiap untuk masa depan','semut lebih besar dari belalang'],a:1,e:'Akibat perbuatan kedua tokoh mengajarkan kita untuk rajin dan bersiap.'}]},
{t:'Objek, Karakter, dan Latar',ic:'wajah',cards:[
{k:'def',p:'**Karakter** adalah sifat tokoh. **Latar** adalah tempat, waktu, dan suasana cerita.'},
{k:'cmp',h:'Perbuatan menunjukkan sifat. Ketuk kartunya',a:['Menolong nenek','Sifatnya: **suka menolong**.'],b:['Belajar setiap malam','Sifatnya: **tekun**.']},
{k:'tip',p:'Latar itu **TWS**: **T**empat, **W**aktu, **S**uasana.'},
{k:'ex',h:'Cari latarnya',l:['"Sore itu, Raka dan ayahnya memancing di tepi danau."','Waktu: sore. Tempat: tepi danau.']},
{k:'quiz',q:'"Malam itu hujan deras. Ani meringkuk di kamarnya." Latar tempatnya adalah...',o:['malam hari','kamar','hujan deras'],a:1,e:'Kamar adalah tempat. Malam hari adalah waktu.'}]},
{t:'Ungkapan, Majas, dan Peribahasa',ic:'majas',cards:[
{k:'def',p:'Kiasan berarti makna yang **tidak sebenarnya**. Kiasan ada pada ungkapan, majas, dan peribahasa.'},
{k:'ex',h:'Empat majas utama',l:['**Simile**: memakai seperti atau bagai. Wajahnya pucat bagai kapas.','**Metafora**: menyamakan langsung. Ibu adalah mentari rumah ini.','**Personifikasi**: benda bertingkah seperti manusia. Angin membelai wajahku.','**Hiperbola**: berlebihan. Suaranya menggelegar membelah langit.']},
{k:'tip',p:'**Simi**le = **simi**lar, memakai kata pembanding. **Person**ifikasi = ada **person** (manusia) yang dipinjamkan ke benda.'},
{k:'cmp',h:'Peribahasa. Ketuk untuk melihat artinya',a:['Padi makin berisi makin merunduk','Makin pandai seseorang, makin rendah hati.'],b:['Berat sama dipikul, ringan sama dijinjing','Suka duka ditanggung bersama.']},
{k:'quiz',q:'"Bulan tersenyum di langit malam." Majas yang dipakai adalah...',o:['hiperbola','personifikasi','simile'],a:1,e:'Bulan diberi sifat manusia, yaitu bisa tersenyum.'}]}]},
{t:'Evaluasi dan Apresiasi',ic:'cek',sub:[
{t:'Kaitan Peristiwa dengan Kehidupan Sehari-hari',ic:'bumi',cards:[
{k:'def',p:'Cerita sering mirip pengalaman kita. Kita bisa mencari contoh kejadian nyata yang **pola perbuatannya sama**.'},
{k:'steps',h:'Caranya',l:['Tulis inti cerita dalam satu kalimat.','Buang nama dan benda, ambil perbuatannya.','Pilih contoh yang perbuatannya sama.']},
{k:'ex',h:'Contoh',l:['Semut menolong merpati yang hampir tenggelam.','Dina menolong temannya yang terjatuh.','Keduanya sama: **menolong**.']},
{k:'tip',p:'Waspadai pilihan yang memakai kata yang sama dengan cerita, tetapi perbuatannya berbeda.'},
{k:'quiz',q:'Petani tekun merawat padi sehingga panennya berlimpah. Contoh yang sesuai adalah...',o:['Tono pergi ke pasar','Sinta rajin berlatih menari lalu juara lomba','Lisa menonton televisi'],a:1,e:'Pola yang sama: tekun berusaha lalu berhasil.'}]},
{t:'Kesesuaian Informasi dalam Teks',ic:'cek',cards:[
{k:'def',p:'Teks yang baik memakai **ejaan yang benar**, **kalimat efektif**, dan isinya **sesuai ide pokok**.'},
{k:'cmp',h:'Boros atau efektif? Ketuk kartunya',a:['Boros','"Para siswa-siswa berbaris di lapangan." Kata para dan siswa-siswa sama-sama jamak.'],b:['Efektif','"Para siswa berbaris di lapangan." Hemat dan jelas.']},
{k:'ex',h:'Ejaan yang sering keluar',l:['Nama tempat dan hari memakai huruf kapital: **Kota Bandung**, hari **Senin**.','Uang ditulis **Rp5.000,00**.']},
{k:'tip',p:'Periksa tiga hal: **E**jaan, **E**fektif, **K**esesuaian dengan ide pokok.'},
{k:'quiz',q:'Penulisan yang benar adalah...',o:['Hari ini hari senin.','Hari ini hari Senin.','hari ini hari Senin.'],a:1,e:'Nama hari dan awal kalimat memakai huruf kapital.'}]},
{t:'Tanggapan terhadap Teks Fiksi',ic:'pensil',cards:[
{k:'def',p:'Teks fiksi adalah cerita rekaan. Tanggapan boleh berbeda-beda, tetapi harus punya **alasan dari isi cerita**.'},
{k:'steps',h:'Pola PAS',l:['**P**endapat: setuju atau tidak?','**A**lasan: karena apa menurut cerita?','**S**aran: apa yang sebaiknya dilakukan?']},
{k:'tip',p:'Tanggapan yang baik menilai **perbuatan tokoh**, bukan menyerang orangnya.'},
{k:'quiz',q:'Anak kambing tidak menuruti ibunya lalu ketakutan di malam hari. Tanggapan yang tepat adalah...',o:['anak kambing sangat hebat','seharusnya ia menuruti nasihat ibunya','ibu kambing yang salah'],a:1,e:'Cerita menunjukkan akibat tidak menuruti nasihat, jadi tanggapannya berdasar isi cerita.'}]}]}],
mtk:[
{t:'Bilangan',ic:'angka',sub:[
{t:'Bilangan Cacah sampai 1.000.000',ic:'angka',cards:[
{k:'def',p:'Bilangan cacah adalah 0, 1, 2, 3, dan seterusnya. Nilai sebuah angka bergantung pada **tempatnya**.'},
{k:'ex',h:'Nilai tempat',l:['Pada **356.248**: angka 3 bernilai **300.000**.','Angka 5 bernilai **50.000**, angka 6 bernilai **6.000**.']},
{k:'steps',h:'Urutan operasi hitung',l:['Kerjakan yang di dalam **kurung** dulu.','Lalu **kali dan bagi** dari kiri.','Terakhir **tambah dan kurang** dari kiri.']},
{k:'tip',p:'Cek hasil pengurangan dengan penjumlahan. Kalau jawabannya benar, hasil ditambah pengurang kembali ke bilangan awal.'},
{k:'quiz',q:'12 + 3 × 5 = ...',o:['75','27','60'],a:1,e:'Kali dulu: 3 × 5 = 15. Lalu 12 + 15 = 27.'}]},
{t:'Faktor, Kelipatan, FPB, dan KPK',ic:'kpk',cards:[
{k:'def',p:'**Faktor** adalah bilangan yang membagi habis. **Kelipatan** adalah hasil kali dengan bilangan asli.'},
{k:'fig',h:'Pohon faktor 30',f:'pohon'},
{k:'cmp',h:'FPB atau KPK? Ketuk kartunya',a:['FPB','Faktor yang sama, pangkat terkecil. Kata kunci: dibagi rata, kelompok terbanyak.'],b:['KPK','Semua faktor, pangkat terbesar. Kata kunci: bersamaan lagi.']},
{k:'ex',h:'Contoh',l:['12 dan 18: FPB = **6**, KPK = **36**.']},
{k:'quiz',q:'Dua lampu menyala setiap 4 dan 6 detik. Keduanya menyala bersama lagi setelah... detik',o:['2','12','24'],a:1,e:'Bersamaan lagi berarti KPK. KPK 4 dan 6 adalah 12.'}]},
{t:'Pecahan',ic:'pecah',cards:[
{k:'def',p:'Pecahan menunjukkan bagian dari keseluruhan. Pecahan yang **senilai** dibuat dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan yang sama.'},
{k:'fig',h:'Pecahan senilai',f:'pecahan'},
{k:'steps',h:'Menjumlahkan pecahan',l:['Samakan penyebutnya dengan KPK.','Jumlahkan atau kurangkan pembilangnya.','Sederhanakan hasilnya.']},
{k:'tip',p:'Membagi pecahan = **kali balik**. Ubah bagi menjadi kali, lalu balik pecahan kedua.'},
{k:'quiz',q:'1/2 + 1/4 = ...',o:['2/6','3/4','1/4'],a:1,e:'1/2 = 2/4, jadi 2/4 + 1/4 = 3/4.'}]}]},
{t:'Geometri dan Pengukuran',ic:'bangun',sub:[
{t:'Pengukuran',ic:'penggaris',cards:[
{k:'fig',h:'Tangga satuan panjang',f:'tangga'},
{k:'ex',h:'Kecepatan, jarak, waktu',l:['Kecepatan = jarak : waktu.','Jarak = kecepatan × waktu.','Waktu = jarak : kecepatan.']},
{k:'fig',h:'Jenis sudut',f:'sudut'},
{k:'tip',p:'Samakan dulu satuannya sebelum menghitung. Ini kesalahan yang paling sering terjadi.'},
{k:'quiz',q:'3 km = ... m',o:['30','300','3.000'],a:2,e:'1 km = 1.000 m, jadi 3 km = 3.000 m.'}]},
{t:'Bangun Datar',ic:'bangun',cards:[
{k:'fig',h:'Bangun datar yang perlu kamu kenal',f:'datar'},
{k:'ex',h:'Rumus keliling dan luas',l:['**Persegi**: K = 4 × sisi, L = sisi × sisi.','**Persegi panjang**: K = 2 × (p + l), L = p × l.','**Segitiga**: L = 1/2 × alas × tinggi.','**Jajargenjang**: L = alas × tinggi.','**Trapesium**: L = 1/2 × (jumlah sisi sejajar) × tinggi.','**Lingkaran**: K = 2 × pi × r, L = pi × r × r.']},
{k:'tip',p:'Segitiga, trapesium, layang-layang, dan belah ketupat semuanya punya **1/2** di rumus luasnya.'},
{k:'quiz',q:'Luas segitiga beralas 10 cm dan tinggi 6 cm adalah... cm persegi',o:['60','30','16'],a:1,e:'1/2 × 10 × 6 = 30.'}]},
{t:'Bangun Ruang',ic:'kubus',cards:[
{k:'fig',h:'Bangun ruang',f:'ruang'},
{k:'ex',h:'Volume',l:['**Kubus**: V = rusuk × rusuk × rusuk.','**Balok**: V = p × l × t.','1 liter = 1.000 cm kubik.']},
{k:'tip',p:'Kubus dan balok sama-sama punya **6 sisi, 8 titik sudut, 12 rusuk**.'},
{k:'quiz',q:'Volume kubus dengan rusuk 4 cm adalah... cm kubik',o:['16','64','12'],a:1,e:'4 × 4 × 4 = 64.'}]}]},
{t:'Data',ic:'batang',sub:[
{t:'Mengumpulkan dan Membaca Data dalam Tabel',ic:'tabel',cards:[
{k:'def',p:'Data adalah kumpulan informasi. Kita kelompokkan, hitung, lalu tulis dalam **tabel** supaya mudah dibaca.'},
{k:'fig',h:'Tabel dengan turus',f:'tabel'},
{k:'steps',h:'Membaca tabel',l:['Terbanyak = angka paling besar.','Tersedikit = angka paling kecil.','Selisih = dikurangi. Seluruhnya = dijumlah.']},
{k:'tip',p:'Cek totalnya. Jumlah angka di tabel harus sama dengan banyak data awal.'},
{k:'quiz',q:'Tabel: apel 8, jeruk 5. Selisih apel dan jeruk adalah...',o:['3','13','5'],a:0,e:'8 - 5 = 3.'}]},
{t:'Membaca dan Menyajikan Data dalam Diagram',ic:'batang',cards:[
{k:'fig',h:'Diagram gambar',f:'dgambar'},
{k:'fig',h:'Diagram batang',f:'dbatang'},
{k:'tip',p:'Diagram gambar: banyak gambar dikali nilai satu gambar. Diagram batang: baca angka di ujung batang dan perhatikan skalanya.'},
{k:'quiz',q:'Satu gambar mewakili 5 siswa. Ada 4 gambar. Banyak siswa adalah...',o:['9','20','45'],a:1,e:'4 × 5 = 20 siswa.'}]}]}]};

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
