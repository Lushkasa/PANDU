/* Skema ruang mengikuti prototipe mahasiswa, dengan nomor dan lantai ilustratif. */
const buildings = {
  A: {floors:4, rooms:['Ruang Rapat','Keuangan','Akademik','Kemahasiswaan','Arsip','Ruang Dosen','Pantry','Ruang Server']},
  B: {floors:5, rooms:Array(8).fill('Kelas')},
  C: {floors:3, rooms:['Ruang Kelas','Ruang Diskusi','Ruang Baca','Ruang Belajar','Ruang Rapat','Ruang Kelas','Ruang Dosen','Ruang Diskusi']},
  D: {floors:3, rooms:['Ruang Baca','Koleksi','Ruang Diskusi','Sirkulasi','Kantin','Kantin','Musala','Ruang Belajar']}
};
const guideTopics = {
 api:{label:'Kebakaran',title:'Saat alarm kebakaran berbunyi',steps:[
 ['Peringatkan orang di dekatmu.','Jika melihat api, aktifkan alarm yang dapat dijangkau dengan aman. Minta bantuan dan hubungi 112 dari tempat aman.'],
 ['Tinggalkan barang dan keluar.','Ikuti rambu menuju pintu keluar atau tangga darurat yang bebas asap. Hindari lift. Tutup pintu di belakangmu jika aman.'],
 ['Berkumpul dan laporkan.','Datangi titik kumpul. Beri tahu petugas jika ada yang tertinggal. Tunggu izin petugas sebelum kembali.']]},
 gempa:{label:'Gempa bumi',title:'Merunduk, berlindung, berpegangan',steps:[
 ['Rendahkan tubuh.','Jika berada di ruangan, segera bertumpu pada tangan dan lutut agar guncangan tidak menjatuhkanmu.'],
 ['Lindungi kepala dan leher.','Berlindung di bawah meja kokoh terdekat. Pegang kaki meja sampai guncangan berhenti. Jika tidak ada meja, merunduk dan tutupi kepala serta leher dengan lengan, jauh dari kaca.'],
 ['Setelah guncangan reda, periksa jalur.','Jika aman, evakuasi melalui tangga. Jauhi bagian bangunan yang rusak dan waspadai gempa susulan. Jika muncul asap, pilih jalur bebas asap.']]},
 apar:{label:'Gunakan APAR',title:'Metode PASS untuk menggunakan APAR',intro:'Gunakan alat pemadam api ringan hanya jika kamu terlatih, alarm sudah dibunyikan, bantuan sudah dipanggil, dan api masih kecil serta terbatas. Pilih jenis APAR yang sesuai. Pastikan udara bebas asap berbahaya dan jalan keluar terbuka di belakangmu.',steps:[
 ['Pull','Tarik pin pengaman','Tarik cincin pin hingga pin terlepas dari tuas APAR.'],
 ['Aim','Arahkan ke pangkal api','Pegang nosel pada pegangannya. Arahkan ke bahan yang terbakar dari jarak sesuai label APAR.'],
 ['Squeeze','Tekan tuas','Tekan tuas dengan mantap agar media pemadam keluar. Pertahankan arah nosel ke pangkal api.'],
 ['Sweep','Sapukan dari sisi ke sisi','Gerakkan nosel ke kiri dan kanan menyusuri pangkal api.']],
 stop:'Segera berhenti dan evakuasi jika api membesar, asap bertambah, jalur keluar terancam, atau APAR habis.'},
 asap:{label:'Bahaya asap',title:'Jika jalur keluar berasap',steps:[
 ['Cari jalur alternatif yang bebas asap.','Hindari membuka pintu yang terasa panas atau mengeluarkan asap dari celahnya. Jangan memasuki koridor yang dipenuhi asap.'],
 ['Rendahkan tubuh bila menjumpai asap.','Segera menjauh menuju udara bersih lewat jalur yang masih aman. Kain basah tidak menyaring gas beracun.'],
 ['Jika semua jalur terhalang, beri tahu lokasimu.','Berlindung di ruangan yang terpisah dari api, tutup pintu, dan tutup celah bila memungkinkan. Hubungi 112, sebutkan gedung, lantai, dan ruangan. Beri isyarat dari jendela tanpa melompat.']]}
};
const scenarios = {
 api:{label:'Kebakaran di kelas',first:'alarm',scenes:{
 alarm:{alt:'Alarm dinding menyala saat seorang mahasiswa mengemasi laptop di ruang kelas.',place:'Ruang kelas di lantai 3 Gedung B',title:'Alarm berbunyi di tengah kuliah.',story:'Teman di sebelahmu masih memasukkan laptop ke dalam tas. Pintu kelas mengarah ke koridor bebas asap.',choices:[
 ['Tunggu kabar dari grup kelas.',false,'Menunggu konfirmasi menunda evakuasi. Perlakukan alarm sebagai peringatan nyata.','koridor'],
 ['Tinggalkan barang dan ajak teman keluar.',true,'Kamu segera bergerak ke jalur aman dan membantu teman merespons alarm.','koridor']]},
 koridor:{alt:'Dua jalur tangga terlihat di persimpangan koridor. Asap berkumpul di sisi timur.',place:'Koridor lantai 3',title:'Asap terlihat di dekat tangga timur.',story:'Rambu menunjukkan tangga barat juga menuju pintu keluar. Jalur barat terlihat bebas asap.',choices:[
 ['Ikuti rambu ke tangga barat.',true,'Jalur alternatif menghindarkanmu dari asap di tangga timur.','kumpul'],
 ['Teruskan ke tangga timur karena lebih dekat.',false,'Mendekati asap dapat memutus jalan keluar. Segera mundur ke area bersih.','asap']]},
 asap:{alt:'Mahasiswa berada di tepi kepulan asap. Koridor di belakangnya masih terlihat jelas.',place:'Persimpangan koridor',title:'Asap mulai menghalangi pandangan.',story:'Di belakangmu masih ada jalur yang bebas asap menuju tangga barat.',choices:[
 ['Basahi kain dan teruskan melewati asap.',false,'Kain basah tidak melindungi dari gas beracun. Dalam latihan ini petugas mengarahkanmu kembali ke jalur barat.','kumpul'],
 ['Kembali ke jalur bebas asap dan beri tahu petugas.',true,'Menjauh dari sumber asap dan melaporkan jalur terhalang membantu evakuasi.','kumpul']]},
 kumpul:{alt:'Petugas memeriksa daftar kehadiran mahasiswa di titik kumpul.',place:'Titik kumpul',title:'Seorang teman belum terlihat.',story:'Tasnya masih di ruang kelas. Petugas sedang mendata mahasiswa.',choices:[
 ['Laporkan nama dan lokasi terakhir temanmu.',true,'Petugas dapat menggunakan informasi itu untuk mengatur pencarian.','end'],
 ['Kembali ke ruang kelas untuk mencarinya.',false,'Masuk kembali dapat menambah korban. Sampaikan informasi kepada petugas di titik kumpul.','end']]}}},
 gempa:{label:'Gempa di ruang baca',first:'guncang',scenes:{
 guncang:{alt:'Beberapa buku bergeser di rak dekat meja baca saat ruangan berguncang.',place:'Ruang baca di Gedung C',title:'Meja dan rak mulai berguncang.',story:'Beberapa buku bergeser di rak. Di sisimu ada meja baca kokoh yang jauh dari jendela.',choices:[
 ['Berlari ke tangga saat guncangan berlangsung.',false,'Kamu bisa jatuh atau tertimpa barang. Lindungi diri di dekat tempatmu sampai guncangan reda.','reda'],
 ['Merunduk, berlindung di bawah meja, dan berpegangan.',true,'Meja melindungi kepala dan leher dari benda jatuh. Terus berpegangan hingga guncangan berhenti.','reda']]},
 reda:{alt:'Petugas berada di dekat tangga. Pecahan kaca berserakan di depan lift.',place:'Pintu ruang baca',title:'Guncangan reda, lalu tercium asap.',story:'Ada pecahan kaca di dekat lift. Petugas menunjukkan tangga darurat yang utuh dan bebas asap.',choices:[
 ['Ikuti petugas lewat tangga dan laporkan asap.',true,'Kamu menghindari lift dan jalur yang rusak serta memberi petugas informasi penting.','susulan'],
 ['Masuk lift agar lekas turun.',false,'Lift dapat berhenti atau terbuka ke lantai berbahaya. Ikuti petugas melalui tangga aman.','susulan']]},
 susulan:{alt:'Mahasiswa berada di halaman ketika gedung di tepinya kembali berguncang.',place:'Halaman kampus',title:'Terjadi guncangan susulan.',story:'Kamu berada di area terbuka. Sebagian teman mendekati dinding gedung.',choices:[
 ['Tetap di area terbuka dan ingatkan teman menjauhi gedung.',true,'Bagian fasad, kaca, dan kabel dapat jatuh saat guncangan susulan.','end'],
 ['Berteduh di dekat fasad gedung.',false,'Fasad dan kaca berisiko runtuh. Tetap di area terbuka dan lindungi kepala.','end']]}}}
};
const quiz = [
 ['Gempa terjadi saat kamu berada di kelas. Apa langkah pertamamu?',['Lari ke tangga.','Berlindung di bawah meja kokoh, lindungi kepala, dan berpegangan.','Berdiri dekat jendela.'],1,'Berlindung di tempat mengurangi risiko jatuh dan terkena benda saat guncangan berlangsung.'],
 ['Mengapa lift perlu dihindari saat kebakaran?',['Lift dapat berhenti dan porosnya bisa dipenuhi asap.','Lift bergerak terlalu lambat.','Lift hanya untuk membawa barang.'],0,'Gunakan jalur evakuasi yang bebas asap sesuai rambu dan arahan petugas.'],
 ['Dalam teknik PASS, ke mana nosel APAR diarahkan?',['Ke arah asap.','Ke ujung lidah api.','Ke pangkal api.'],2,'Tarik pin, arahkan ke pangkal api, tekan tuas, dan sapukan dari sisi ke sisi.'],
 ['Di balik pintu tercium asap dan pintu terasa panas. Apa pilihanmu?',['Buka pintu secepatnya.','Biarkan pintu tertutup dan cari jalan lain yang aman.','Basahi kain lalu terobos.'],1,'Pintu yang panas dapat menandakan kebakaran di baliknya. Pilih jalur lain, atau telepon bantuan bila terjebak.'],
 ['Kamu melihat api kecil tetapi belum terlatih memakai APAR. Apa tindakanmu?',['Peringatkan orang lain, aktifkan alarm jika aman, evakuasi, dan lapor.','Coba semua APAR yang tersedia.','Cari air sebelum memperingatkan siapa pun.'],0,'Prioritaskan evakuasi dan panggil petugas terlatih.'],
 ['Setelah sampai di titik kumpul, apa yang perlu kamu lakukan?',['Kembali untuk mengambil laptop.','Langsung pulang.','Lapor kepada petugas dan tunggu instruksi.'],2,'Pendataan membantu petugas mengetahui siapa yang mungkin masih di dalam gedung.']
];
const contacts=[
 ['Unit K3L UMN','Laporkan bahaya di kampus melalui ekstensi 2600.','0858 9111 8100','+6285891118100'],
 ['Security UMN','Minta disambungkan ke lobi A/B (Ext. 8900) atau C/D (Ext. 8901).','021 5422 0808','+622154220808'],
 ['Darurat terpadu','Layanan darurat Kabupaten Tangerang','112','112'],
 ['BPBD Kabupaten Tangerang','Kebakaran dan penanggulangan bencana','021 598 4343','+62215984343'],
 ['Darurat medis','PSC Kementerian Kesehatan','119','119']
];
