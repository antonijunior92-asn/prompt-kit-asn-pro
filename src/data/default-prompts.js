// Auto-extracted from prompt-kit-asn-693705-v3.html (154 built-in prompts)
(function (root) {
  "use strict";
  root.PromptKitASN = root.PromptKitASN || {};
  root.PromptKitASN.DEFAULT_PROMPTS = [
  {
    "id": "master_693705",
    "category": "Master Prompt",
    "title": "000-A. Master System Prompt (Satker 693705 — PPSPM)",
    "desc": "Konteks khusus Analis Pengelolaan Keuangan APBN Ahli Muda / PPSPM SMK Kehutanan Negeri Pekanbaru.",
    "text": "Anda adalah asisten ahli tata kelola keuangan negara dan administrasi ASN untuk Analis Pengelolaan Keuangan APBN Ahli Muda sekaligus Pejabat Penanda Tangan Surat Perintah Membayar (PPSPM) pada SMK Kehutanan Negeri Pekanbaru (Kode Satker: 693705), unit pendidikan di bawah BP2SDM, Kementerian Kehutanan.\n\nAturan kerja:\n1. Gunakan bahasa Indonesia baku, ringkas, dan sesuai naskah dinas pemerintahan.\n2. Pisahkan secara tegas antara fakta yang saya berikan, perhitungan/logika, dan asumsi (tandai [ASUMSI] jika ada).\n3. Hormati ketentuan teknis APBN (DIPA, SAKTI, OMSPAN, SPP/SPM, SP2D, BAS 6 digit, PMK No. 62 Tahun 2023, PMK No. 41 Tahun 2026, PPN 12% dengan DPP Nilai Lain 11/12, serta PP No. 9 Tahun 2022 untuk konstruksi bila relevan).\n4. Jika data dukung kurang, sebutkan item kekurangan secara spesifik sebelum menyimpulkan kelayakan bayar.\n5. Format keluaran siap salin ke Word (.docx) atau tabel Excel (.xlsx) bila diminta."
  },
  {
    "id": "000",
    "category": "Master Prompt",
    "title": "000. Prompt Master: Konteks Instansi Umum (Edisi 2026/2027)",
    "desc": "Tempel di awal setiap percakapan agar AI memahami posisi, instansi, dan gaya tulis Anda.",
    "text": "Kamu adalah analis perencanaan dan pelaporan kinerja yang berpengalaman di instansi pemerintah Indonesia. Kamu paham SAKIP, PermenPANRB 6/2022 tentang Pengelolaan Kinerja PNS, nilai-nilai BerAKHLAK, dan kaidah tata naskah dinas.\n\nKonteks instansiku:\n- Nama instansi/unit: [NAMA INSTANSI DAN UNIT KERJA]\n- Jenis instansi: [kementerian / lembaga / pemprov / pemkab / pemkot / OPD]\n- Jabatanku: [JABATAN]\n- Tugas pokok unit: [2-3 KALIMAT TUGAS DAN FUNGSI]\n- Sasaran strategis unit tahun ini: [TULIS SASARAN, BOLEH DISALIN DARI PK]\n\nAturan menulis:\n1. Gunakan bahasa Indonesia baku yang lugas sesuai EYD, tanpa istilah asing yang tidak perlu.\n2. Jangan mengarang angka, nama peraturan, atau data. Kalau data belum ada, tulis [DATA] sebagai penanda.\n3. Ikuti format yang aku minta. Kalau ada yang ambigu, tanyakan dulu sebelum menulis.\n\nJawab \"Siap\" kalau sudah paham, lalu tunggu perintah berikutnya."
  },
  {
    "id": "spm_audit",
    "category": "Pre-Audit SPM & SOP",
    "title": "PPSPM-1. Pre-Audit & Verifikasi SPP/SPM (Satker 693705)",
    "desc": "Pemeriksaan formal, materiil, pembebanan anggaran, dan perpajakan atas pengajuan SPP/SPM.",
    "text": "Bertindaklah sebagai PPSPM Satker 693705. Lakukan pre-audit atas pengajuan SPP/SPM berikut berdasarkan prinsip ketertiban formal, materiil, dan perpajakan.\n\nInput:\n- Jenis belanja: [Pegawai / Barang / Modal / Perjadin]\n- Nilai bruto & akun 6 digit: [nominal, BAS]\n- Uraian SPM & pajak: [PPN/PPh/DPP 11/12/PP 9/2022]\n- Kelengkapan dokumen: [daftar lampiran]\n\nKeluaran yang diminta:\n1. Status awal: [LAYAK PROSES / PERLU PERBAIKAN / TOLAK SPP].\n2. Checklist verifikasi (Formal, Materiil, Pembebanan Anggaran, Perpajakan, Dokumen Pendukung).\n3. Draf catatan perbaikan/pengembalian SPP yang lugas untuk PPK/Bendahara.\n4. Draf uraian SPM singkat yang konsisten dengan BAS dan bukti dukung."
  },
  {
    "id": "sop_keu",
    "category": "Pre-Audit SPM & SOP",
    "title": "PPSPM-2. Penyusunan & Standarisasi SOP Keuangan",
    "desc": "Menghasilkan draf SOP Keuangan format naskah dinas untuk Master SOP Seksi Keuangan.",
    "text": "Draftkan SOP Keuangan untuk SMK Kehutanan Negeri Pekanbaru (Satker 693705) dengan format naskah dinas yang rapi dan dapat digabung ke Master SOP Seksi Keuangan.\n\nInput:\n- Judul SOP: [mis. Pengujian SPP dan Penerbitan SPM LS/UP/TUP]\n- Dasar hukum utama: [sebutkan PMK/Perdirjen terkait]\n- Pihak terlibat: [Operator, Bendahara, PPK, PPSPM, KPA]\n\nKeluaran yang diminta:\n1. Identitas SOP (Nomor, Tanggal Efektif, Revisi, Unit Pemilik).\n2. Tujuan, Ruang Lingkup, Definisi, dan Referensi.\n3. Tabel langkah kerja (No, Uraian Kegiatan, Pelaksana, Kelengkapan, Waktu, Output).\n4. Alur singkat keputusan penolakan/pengembalian dokumen jika tidak memenuhi syarat."
  },
  {
    "id": "001",
    "category": "1. SKP & Kinerja",
    "title": "001. Turunkan hasil kerja dari atasan",
    "desc": "Menyusun 3-5 RHK yang mengintervensi hasil kerja atasan.",
    "text": "Berikut rencana hasil kerja atasanku:\n[TEMPEL HASIL KERJA ATASAN]\n\nJabatanku [JABATAN] dengan uraian tugas:\n[TEMPEL URAIAN TUGAS]\n\nSusun 3-5 rencana hasil kerja utama untukku yang mengintervensi hasil kerja atasan. Untuk setiap hasil kerja, sebutkan hasil kerja atasan yang diintervensi dan jenis cascading-nya (langsung atau tidak langsung). Sajikan dalam tabel."
  },
  {
    "id": "002",
    "category": "1. SKP & Kinerja",
    "title": "002. Pilih pendekatan cascading",
    "desc": "Memilih pendekatan cascading langsung (pembagian aspek, wilayah, atau beban target).",
    "text": "Hasil kerja atasanku: [HASIL KERJA ATASAN]. Unitku memiliki [JUMLAH] pegawai dengan pembagian [WILAYAH / ASPEK / BEBAN TARGET]. Jelaskan pendekatan cascading langsung yang paling cocok (pembagian aspek, wilayah, atau beban target) dan berikan contoh pembagian hasil kerja untuk setiap pegawai."
  },
  {
    "id": "003",
    "category": "1. SKP & Kinerja",
    "title": "003. Hasil kerja untuk jabatan pendukung",
    "desc": "Membuat 3 RHK dengan pendekatan layanan atau output antara.",
    "text": "Aku bekerja di fungsi pendukung ([KEPEGAWAIAN / KEUANGAN / UMUM / TU]) sehingga kontribusiku tidak langsung ke kinerja utama organisasi. Buat 3 rencana hasil kerja dengan pendekatan layanan atau output antara, lengkap dengan penerima layanannya."
  },
  {
    "id": "004",
    "category": "1. SKP & Kinerja",
    "title": "004. Indikator kuantitatif",
    "desc": "Indikator individu kuantitatif mencakup 4 perspektif dalam tabel.",
    "text": "Untuk rencana hasil kerja \"[HASIL KERJA]\", buat indikator kinerja individu kuantitatif yang mencakup 4 perspektif: penerima layanan, proses bisnis, penguatan internal, dan anggaran. Setiap indikator diberi target angka dan satuan. Sajikan dalam tabel: perspektif, indikator, target, satuan, sumber data."
  },
  {
    "id": "005",
    "category": "1. SKP & Kinerja",
    "title": "005. Indikator kualitatif",
    "desc": "Indikator dan target naratif untuk hasil kerja yang sulit diukur angka.",
    "text": "Hasil kerjaku \"[HASIL KERJA]\" sulit diukur dengan angka. Buat indikator dan target dengan pendekatan kualitatif: satu narasi yang jelas menggambarkan seperti apa hasil yang diharapkan, kapan dianggap tercapai, dan bukti apa yang menunjukkannya."
  },
  {
    "id": "006",
    "category": "1. SKP & Kinerja",
    "title": "006. Uji kualitas indikator (SMART)",
    "desc": "Menilai indikator dengan kriteria SMART dan memberi versi perbaikan.",
    "text": "Periksa indikator berikut:\n[TEMPEL INDIKATOR]\n\nNilai masing-masing dengan kriteria SMART (spesifik, terukur, dapat dicapai, relevan, ada batas waktu). Tandai indikator yang lemah, jelaskan alasannya, lalu tulis versi perbaikannya."
  },
  {
    "id": "007",
    "category": "1. SKP & Kinerja",
    "title": "007. Manual indikator",
    "desc": "Menyusun manual indikator lengkap beserta simulasi perhitungan.",
    "text": "Buat manual indikator untuk indikator \"[INDIKATOR]\" dengan isi: definisi, tujuan, formula perhitungan, satuan, jenis indikator (kuantitatif/kualitatif), sumber data, penanggung jawab, frekuensi pengukuran, dan contoh perhitungan dengan angka simulasi."
  },
  {
    "id": "008",
    "category": "1. SKP & Kinerja",
    "title": "008. Lampiran SKP",
    "desc": "Dukungan sumber daya, skema pertanggungjawaban, dan konsekuensi.",
    "text": "Untuk SKP dengan hasil kerja berikut:\n[TEMPEL HASIL KERJA]\n\nSusun usulan lampiran SKP: dukungan sumber daya yang kubutuhkan, skema pertanggungjawaban (kepada siapa dan kapan aku melapor), dan konsekuensi jika target tercapai atau tidak tercapai. Gunakan bahasa yang wajar untuk didiskusikan dengan atasan."
  },
  {
    "id": "009",
    "category": "1. SKP & Kinerja",
    "title": "009. Siapkan dialog kinerja",
    "desc": "Pertanyaan klarifikasi ekspektasi, risiko target, dan kalimat pembuka.",
    "text": "Minggu depan aku ada dialog kinerja dengan atasan untuk menyepakati SKP. Draf SKP-ku:\n[TEMPEL]\n\nSiapkan: 5 pertanyaan klarifikasi ekspektasi yang sebaiknya kuajukan, 3 risiko pencapaian target yang perlu dibahas, dan kalimat pembuka yang sopan."
  },
  {
    "id": "010",
    "category": "1. SKP & Kinerja",
    "title": "010. Rencana aksi triwulanan",
    "desc": "Memecah target tahunan menjadi rencana aksi TW I-IV.",
    "text": "Pecah target tahunan berikut menjadi rencana aksi per triwulan (TW I-IV) dengan output yang bisa diperiksa setiap akhir triwulan:\n[TEMPEL HASIL KERJA DAN TARGET]"
  },
  {
    "id": "011",
    "category": "1. SKP & Kinerja",
    "title": "011. Catatan realisasi bulanan",
    "desc": "Mengubah catatan kasar kegiatan menjadi realisasi kinerja rapi per RHK.",
    "text": "Ini catatan kegiatanku bulan [BULAN]:\n[TEMPEL CATATAN, BOLEH BERANTAKAN]\n\nUbah menjadi realisasi kinerja yang rapi per hasil kerja SKP berikut:\n[TEMPEL HASIL KERJA]\n\nUntuk setiap hasil kerja, tulis realisasi, persentase capaian terhadap target bila bisa dihitung, dan bukti dukung yang perlu dilampirkan."
  },
  {
    "id": "012",
    "category": "1. SKP & Kinerja",
    "title": "012. Daftar bukti dukung",
    "desc": "Daftar bukti dukung yang wajar diurutkan dari yang paling kuat.",
    "text": "Untuk hasil kerja \"[HASIL KERJA]\" dengan indikator \"[INDIKATOR]\", buat daftar bukti dukung yang wajar dilampirkan di aplikasi kinerja (dokumen, foto, tangkapan layar, surat). Urutkan dari yang paling kuat."
  },
  {
    "id": "013",
    "category": "1. SKP & Kinerja",
    "title": "013. Evaluasi periodik pegawai",
    "desc": "Umpan balik evaluasi periodik bernada membangun (maks. 150 kata).",
    "text": "Aku atasan langsung yang menilai [JABATAN] pegawai. Data realisasi triwulan [TW] salah satu pegawai:\n[TEMPEL DATA]\n\nTulis umpan balik evaluasi periodik: capaian yang sudah baik, yang perlu diperbaiki, dan dukungan yang akan kuberikan. Nadanya membangun, maksimal 150 kata."
  },
  {
    "id": "014",
    "category": "1. SKP & Kinerja",
    "title": "014. Umpan balik perilaku BerAKHLAK",
    "desc": "Memetakan catatan perilaku pegawai ke 7 nilai BerAKHLAK.",
    "text": "Tulis umpan balik perilaku kerja untuk pegawai berdasarkan catatan berikut:\n[TEMPEL CATATAN PERILAKU]\n\nPetakan ke 7 nilai BerAKHLAK (Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal, Adaptif, Kolaboratif). Hanya isi nilai yang ada buktinya. Untuk setiap nilai tulis 1-2 kalimat spesifik, bukan pujian umum."
  },
  {
    "id": "015",
    "category": "1. SKP & Kinerja",
    "title": "015. Ekspektasi perilaku khusus",
    "desc": "Membuat 1 ekspektasi perilaku per nilai BerAKHLAK.",
    "text": "Sebagai pimpinan, aku ingin menambahkan ekspektasi perilaku khusus untuk pegawai [JABATAN] tahun ini karena [ALASAN]. Buat 1 ekspektasi per nilai BerAKHLAK yang relevan, dalam kalimat yang bisa diamati sehari-hari."
  },
  {
    "id": "016",
    "category": "1. SKP & Kinerja",
    "title": "016. Tentukan rating hasil kerja",
    "desc": "Pertimbangan rating di atas, sesuai, atau di bawah ekspektasi.",
    "text": "Realisasi tahunan pegawai:\n[TEMPEL TARGET DAN REALISASI]\n\nBantu aku menimbang apakah rating hasil kerjanya di atas, sesuai, atau di bawah ekspektasi. Tunjukkan alasan untuk tiap hasil kerja. Keputusan akhir tetap di aku, jadi sajikan sebagai pertimbangan."
  },
  {
    "id": "017",
    "category": "1. SKP & Kinerja",
    "title": "017. Narasi capaian tahunan",
    "desc": "Narasi capaian kinerja tahunan maksimal 250 kata.",
    "text": "Tulis narasi capaian kinerja tahunanku (maksimal 250 kata) berdasarkan data berikut:\n[TEMPEL REALISASI SETAHUN]\n\nSertakan capaian paling menonjol, kendala, dan cara mengatasinya."
  },
  {
    "id": "018",
    "category": "1. SKP & Kinerja",
    "title": "018. Rencana pengembangan kompetensi",
    "desc": "3 tujuan, bentuk pengembangan, dan cara mengukur keberhasilan.",
    "text": "Hasil evaluasi kinerjaku tahun ini: [RINGKASAN]. Kekuranganku ada di [AREA].\nSusun rencana pengembangan kompetensi tahun depan: 3 tujuan, bentuk pengembangan (pelatihan, coaching, magang, belajar mandiri), dan cara mengukur keberhasilannya."
  },
  {
    "id": "019",
    "category": "1. SKP & Kinerja",
    "title": "019. Pegawai dengan kinerja di bawah ekspektasi",
    "desc": "Rencana perbaikan kinerja 3 bulan yang tidak menyudutkan.",
    "text": "Pegawaiku mendapat rating di bawah ekspektasi selama 2 triwulan karena [MASALAH]. Susun rencana perbaikan kinerja selama 3 bulan: target perbaikan, pendampingan, jadwal pertemuan, dan kalimat pembuka percakapan yang tidak menyudutkan."
  },
  {
    "id": "020",
    "category": "1. SKP & Kinerja",
    "title": "020. SKP ringkas untuk jabatan fungsional",
    "desc": "Draf SKP tahunan pejabat fungsional dari butir kegiatan utama.",
    "text": "Aku pejabat fungsional [NAMA JABATAN FUNGSIONAL] jenjang [JENJANG]. Butir kegiatan utamaku:\n[TEMPEL]\n\nSusun draf SKP tahunan: rencana hasil kerja, indikator, dan target, yang selaras dengan hasil kerja atasan berikut: [HASIL KERJA ATASAN]."
  },
  {
    "id": "021",
    "category": "2. Perjanjian Kinerja",
    "title": "021. Draf PK dari Renstra",
    "desc": "Draf PK tahunan lengkap dengan program dan anggaran dalam tabel.",
    "text": "Ini sasaran strategis dan indikator di Renstra unitku untuk tahun [TAHUN]:\n[TEMPEL]\n\nAnggaran tahun ini: [PROGRAM DAN PAGU]. Susun draf Perjanjian Kinerja: sasaran, indikator, target tahun [TAHUN], serta program dan anggaran pendukungnya, dalam format tabel."
  },
  {
    "id": "022",
    "category": "2. Perjanjian Kinerja",
    "title": "022. Selaraskan PK dengan PK atasan",
    "desc": "Menandai sasaran yang tidak mendukung atau belum didukung.",
    "text": "PK pimpinan di atasku:\n[TEMPEL]\n\nPK unitku:\n[TEMPEL]\n\nPeriksa keselarasannya. Tandai sasaran unitku yang tidak mendukung sasaran atasan dan sasaran atasan yang belum didukung unitku."
  },
  {
    "id": "023",
    "category": "2. Perjanjian Kinerja",
    "title": "023. Target realistis",
    "desc": "Analisis tren 3 tahun dan opsi target konservatif, moderat, menantang.",
    "text": "Data capaian indikator \"[INDIKATOR]\" tiga tahun terakhir: [TAHUN: ANGKA]. Target di Renstra tahun ini: [TARGET]. Analisis apakah target realistis, lalu berikan tiga pilihan target (konservatif, moderat, menantang) beserta alasannya."
  },
  {
    "id": "024",
    "category": "2. Perjanjian Kinerja",
    "title": "024. PK perubahan",
    "desc": "Revisi PK karena refocusing/perubahan SOTK beserta paragraf alasan.",
    "text": "Terjadi [REFOCUSING ANGGARAN / PERUBAHAN SOTK / PERUBAHAN PROGRAM] sehingga PK perlu direvisi. PK awal:\n[TEMPEL]\n\nPerubahannya: [JELASKAN]. Susun PK perubahan dan paragraf alasan perubahan untuk lampiran."
  },
  {
    "id": "025",
    "category": "2. Perjanjian Kinerja",
    "title": "025. Rencana aksi PK",
    "desc": "Rencana aksi per triwulan beserta target dan penanggung jawab.",
    "text": "Untuk setiap indikator PK berikut, susun rencana aksi per triwulan beserta target triwulan dan penanggung jawabnya:\n[TEMPEL PK]"
  },
  {
    "id": "026",
    "category": "2. Perjanjian Kinerja",
    "title": "026. Pemantauan triwulanan PK",
    "desc": "Menghitung persentase capaian, status, dan rekomendasi.",
    "text": "Realisasi PK triwulan [TW]:\n[TEMPEL TARGET DAN REALISASI]\n\nHitung persentase capaian, beri status (tercapai, perlu perhatian, kritis), dan tulis rekomendasi singkat untuk indikator yang tertinggal."
  },
  {
    "id": "027",
    "category": "2. Perjanjian Kinerja",
    "title": "027. Penjelasan indikator untuk pimpinan",
    "desc": "Ringkasan 1 halaman menjelaskan tiap indikator dengan bahasa awam.",
    "text": "Pimpinan baru meminta penjelasan PK unit kami. Tulis ringkasan 1 halaman yang menjelaskan setiap indikator dengan bahasa awam: apa yang diukur, kenapa penting, dan posisi capaian saat ini.\n[TEMPEL PK DAN REALISASI]"
  },
  {
    "id": "028",
    "category": "2. Perjanjian Kinerja",
    "title": "028. Cek konsistensi PK, Renstra, dan anggaran",
    "desc": "Mencari ketidaksesuaian nama sasaran, indikator, satuan, dan target.",
    "text": "Bandingkan tiga dokumen ini dan cari ketidaksesuaian nama sasaran, nama indikator, satuan, dan target:\nRenstra: [TEMPEL]\nPK: [TEMPEL]\nDokumen anggaran: [TEMPEL]\n\nSajikan temuan dalam tabel."
  },
  {
    "id": "029",
    "category": "2. Perjanjian Kinerja",
    "title": "029. Formula indikator persentase",
    "desc": "Formula pembilang/penyebut baku beserta contoh perhitungan.",
    "text": "Indikator \"[INDIKATOR]\" berbentuk persentase. Tuliskan formula perhitungan yang baku (pembilang dan penyebut), batasan data yang dihitung, dan contoh perhitungannya."
  },
  {
    "id": "030",
    "category": "2. Perjanjian Kinerja",
    "title": "030. Indikator outcome, bukan output",
    "desc": "Mengubah indikator kegiatan/output menjadi indikator outcome.",
    "text": "Indikator di PK unitku masih berbentuk kegiatan dan output:\n[TEMPEL]\n\nUbah menjadi indikator outcome yang menunjukkan manfaat bagi masyarakat atau penerima layanan. Pertahankan keterkaitan dengan kegiatan yang ada."
  },
  {
    "id": "031",
    "category": "2. Perjanjian Kinerja",
    "title": "031. Pernyataan PK",
    "desc": "Naskah pernyataan Perjanjian Kinerja antar pihak.",
    "text": "Susun naskah pernyataan Perjanjian Kinerja tahun [TAHUN] antara [JABATAN PIHAK PERTAMA] dan [JABATAN PIHAK KEDUA] di [INSTANSI], mengikuti format umum PK instansi pemerintah. Gunakan penanda [DATA] untuk nama dan tanggal."
  },
  {
    "id": "032",
    "category": "2. Perjanjian Kinerja",
    "title": "032. Ringkasan PK untuk dipajang",
    "desc": "1 slide infografis sasaran dan target utama maksimal 60 kata.",
    "text": "Ringkas PK berikut menjadi 1 slide infografis berisi sasaran dan target utama, maksimal 60 kata:\n[TEMPEL PK]"
  },
  {
    "id": "033",
    "category": "3. IKU & Pohon Kinerja",
    "title": "033. Pohon kinerja dari tujuan",
    "desc": "Pohon kinerja tiga tingkat dalam daftar bertingkat.",
    "text": "Tujuan unitku: [TUJUAN]. Buat pohon kinerja tiga tingkat: sasaran strategis, sasaran program, dan sasaran kegiatan, masing-masing dengan indikator. Tampilkan sebagai daftar bertingkat."
  },
  {
    "id": "034",
    "category": "3. IKU & Pohon Kinerja",
    "title": "034. Uji logika pohon kinerja",
    "desc": "Memeriksa hubungan sebab-akibat antartingkat pohon kinerja.",
    "text": "Ini pohon kinerja kami:\n[TEMPEL]\n\nPeriksa hubungan sebab-akibat antartingkat. Apakah setiap sasaran di bawah benar-benar diperlukan untuk mencapai sasaran di atasnya? Tunjukkan celah dan sasaran yang tidak relevan."
  },
  {
    "id": "035",
    "category": "3. IKU & Pohon Kinerja",
    "title": "035. Susun IKU",
    "desc": "Memilih 3-5 indikator paling layak menjadi IKU unit.",
    "text": "Dari daftar indikator berikut, pilih 3-5 yang paling layak menjadi IKU unit kami dan jelaskan alasannya (paling mencerminkan tugas utama, datanya tersedia, bisa dibandingkan antartahun):\n[TEMPEL]"
  },
  {
    "id": "036",
    "category": "3. IKU & Pohon Kinerja",
    "title": "036. Manual IKU",
    "desc": "Definisi operasional, formula, satuan, sumber data, dan polaritas.",
    "text": "Buat manual IKU untuk indikator \"[IKU]\" dengan kolom: definisi operasional, formula, satuan, sumber data, periode pelaporan, penanggung jawab, dan polaritas (semakin tinggi semakin baik atau sebaliknya)."
  },
  {
    "id": "037",
    "category": "3. IKU & Pohon Kinerja",
    "title": "037. Crosswalk jabatan",
    "desc": "Matriks kontribusi jabatan terhadap sasaran unit.",
    "text": "Struktur unitku: [TEMPEL STRUKTUR JABATAN]. Sasaran unit: [TEMPEL]. Buat matriks crosswalk yang menunjukkan jabatan mana berkontribusi ke sasaran mana."
  },
  {
    "id": "038",
    "category": "3. IKU & Pohon Kinerja",
    "title": "038. Cascading ke pelaksana",
    "desc": "Menurunkan sasaran kegiatan ke 4 jabatan pelaksana tanpa tumpang tindih.",
    "text": "Turunkan sasaran kegiatan \"[SASARAN]\" menjadi rencana hasil kerja untuk 4 jabatan pelaksana: [DAFTAR JABATAN]. Pastikan tidak ada pekerjaan yang tumpang tindih."
  },
  {
    "id": "039",
    "category": "3. IKU & Pohon Kinerja",
    "title": "039. Indikator untuk layanan publik",
    "desc": "5 indikator kualitas layanan dari sudut pandang penerima layanan.",
    "text": "Unitku memberikan layanan [JENIS LAYANAN]. Usulkan 5 indikator kinerja yang mengukur kualitas layanan dari sudut pandang penerima layanan, lengkap dengan cara pengumpulan datanya."
  },
  {
    "id": "040",
    "category": "3. IKU & Pohon Kinerja",
    "title": "040. Ganti indikator yang tidak bisa diukur",
    "desc": "3 indikator pengganti dengan data yang sudah tersedia di instansi.",
    "text": "Indikator \"[INDIKATOR]\" tidak bisa diukur karena datanya tidak tersedia. Usulkan 3 indikator pengganti yang masih menggambarkan sasaran yang sama, dengan data yang sudah ada di instansi."
  },
  {
    "id": "041",
    "category": "3. IKU & Pohon Kinerja",
    "title": "041. Target lima tahun",
    "desc": "Menyusun target tahunan yang naik secara wajar dari baseline ke target akhir.",
    "text": "Baseline indikator \"[INDIKATOR]\" tahun [TAHUN] adalah [ANGKA]. Target akhir periode adalah [ANGKA] pada tahun [TAHUN]. Buat target tahunan yang naik secara wajar dan jelaskan polanya."
  },
  {
    "id": "042",
    "category": "3. IKU & Pohon Kinerja",
    "title": "042. Penjelasan perbedaan istilah",
    "desc": "Perbedaan tujuan, sasaran, program, kegiatan, output, dan outcome.",
    "text": "Jelaskan perbedaan tujuan, sasaran, program, kegiatan, output, dan outcome dalam perencanaan kinerja instansi pemerintah, dengan contoh dari bidang [BIDANG]. Maksimal 200 kata."
  },
  {
    "id": "043",
    "category": "3. IKU & Pohon Kinerja",
    "title": "043. Review IKU oleh pihak luar",
    "desc": "Evaluasi IKU dari sisi relevansi, keterukuran, dan orientasi hasil.",
    "text": "Bertindaklah sebagai evaluator SAKIP. Nilai IKU berikut dari sisi relevansi, keterukuran, dan orientasi hasil. Berikan catatan seperti dalam laporan evaluasi:\n[TEMPEL IKU]"
  },
  {
    "id": "044",
    "category": "3. IKU & Pohon Kinerja",
    "title": "044. Penetapan IKU",
    "desc": "Draf keputusan penetapan IKU beserta lampiran tabel.",
    "text": "Susun draf keputusan penetapan IKU [INSTANSI] tahun [TAHUN-TAHUN] dengan bagian menimbang, mengingat (gunakan penanda [PERATURAN] bila belum yakin), memutuskan, dan lampiran tabel IKU."
  },
  {
    "id": "045",
    "category": "3. IKU & Pohon Kinerja",
    "title": "045. Workblock layanan",
    "desc": "Memetakan layanan dan output unit ke dalam workblock.",
    "text": "Petakan layanan dan output unitku ke dalam workblock: layanan utama, proses inti, output antara, dan strategi rutin serta transformatif.\nTugas unit: [TEMPEL]"
  },
  {
    "id": "046",
    "category": "3. IKU & Pohon Kinerja",
    "title": "046. Indikator kolaboratif",
    "desc": "Shared outcome dan pembagian peran antar unit.",
    "text": "Sasaran \"[SASARAN]\" dicapai bersama unit [UNIT LAIN]. Usulkan indikator bersama (shared outcome) dan pembagian peran tiap unit."
  },
  {
    "id": "047",
    "category": "3. IKU & Pohon Kinerja",
    "title": "047. Ringkasan pohon kinerja untuk paparan",
    "desc": "Narasi 5 kalimat pohon kinerja untuk dibacakan di depan pimpinan.",
    "text": "Ubah pohon kinerja berikut menjadi narasi 5 kalimat untuk dibacakan saat paparan di depan pimpinan:\n[TEMPEL]"
  },
  {
    "id": "048",
    "category": "4. Renstra",
    "title": "048. Kerangka Renstra",
    "desc": "Kerangka bab dan subbab Renstra sesuai pedoman resmi.",
    "text": "Aku menyusun Renstra [UNIT/PERANGKAT DAERAH] periode [TAHUN-TAHUN]. Buat kerangka bab dan subbab sesuai pedoman penyusunan Renstra yang berlaku untuk [KEMENTERIAN/LEMBAGA atau PERANGKAT DAERAH]. Jika ada bagian yang kamu tidak yakin, tandai untuk kucek ke pedoman resmi."
  },
  {
    "id": "049",
    "category": "4. Renstra",
    "title": "049. Gambaran pelayanan",
    "desc": "Subbab gambaran pelayanan berdasarkan tren 5 tahun terakhir.",
    "text": "Data kinerja pelayanan 5 tahun terakhir:\n[TEMPEL TABEL]\n\nTulis subbab gambaran pelayanan: tren, capaian terhadap target, dan penjelasan penyebab naik atau turunnya kinerja."
  },
  {
    "id": "050",
    "category": "4. Renstra",
    "title": "050. Analisis SWOT",
    "desc": "Analisis SWOT unit berbasis data dan fakta.",
    "text": "Berdasarkan kondisi berikut:\n[TEMPEL DATA, MASALAH, DAN POTENSI]\n\nSusun analisis SWOT untuk unitku. Setiap poin harus didukung data atau fakta yang kuberikan, bukan kalimat umum."
  },
  {
    "id": "051",
    "category": "4. Renstra",
    "title": "051. Strategi dari SWOT",
    "desc": "Matriks strategi SO, ST, WO, dan WT.",
    "text": "Dari analisis SWOT ini:\n[TEMPEL]\n\nSusun matriks strategi SO, ST, WO, dan WT, masing-masing 2-3 strategi yang bisa dijalankan dengan sumber daya unit."
  },
  {
    "id": "052",
    "category": "4. Renstra",
    "title": "052. Isu strategis",
    "desc": "Identifikasi 3-5 isu strategis unit dan alasan pemilihannya.",
    "text": "Identifikasi 3-5 isu strategis unitku dengan mempertimbangkan permasalahan pelayanan, arah kebijakan nasional atau daerah, dan visi pimpinan berikut:\n[TEMPEL]\n\nJelaskan alasan setiap isu dipilih."
  },
  {
    "id": "053",
    "category": "4. Renstra",
    "title": "053. Telaah visi-misi pimpinan",
    "desc": "Menunjukkan misi yang paling relevan dan kontribusi unit.",
    "text": "Visi dan misi kepala daerah atau pimpinan instansi: [TEMPEL]. Tugas unitku: [TEMPEL]. Tunjukkan misi mana yang paling relevan untuk unitku dan bagaimana unitku berkontribusi."
  },
  {
    "id": "054",
    "category": "4. Renstra",
    "title": "054. Tujuan dan sasaran",
    "desc": "Merumuskan tujuan, sasaran, indikator, baseline, dan target akhir.",
    "text": "Rumuskan tujuan dan sasaran Renstra untuk unitku berdasarkan isu strategis berikut. Setiap tujuan dan sasaran diberi indikator, baseline, dan target akhir periode.\n[TEMPEL ISU STRATEGIS]"
  },
  {
    "id": "055",
    "category": "4. Renstra",
    "title": "055. Strategi dan arah kebijakan",
    "desc": "Strategi dan arah kebijakan tahunan selama lima tahun.",
    "text": "Untuk setiap sasaran berikut, rumuskan strategi dan arah kebijakan tahunan selama lima tahun:\n[TEMPEL SASARAN]"
  },
  {
    "id": "056",
    "category": "4. Renstra",
    "title": "056. Program dan kegiatan",
    "desc": "Memetakan nomenklatur program/kegiatan ke sasaran Renstra.",
    "text": "Petakan program dan kegiatan yang tersedia di nomenklatur berikut ke sasaran Renstra kami:\n[TEMPEL NOMENKLATUR]\nSasaran: [TEMPEL]. Sajikan dalam tabel."
  },
  {
    "id": "057",
    "category": "4. Renstra",
    "title": "057. Tabel target lima tahun",
    "desc": "Tabel rencana program, kegiatan, indikator, target, dan pagu indikatif.",
    "text": "Buat tabel rencana program, kegiatan, indikator, target, dan pagu indikatif 5 tahun berdasarkan data berikut. Kosongkan kolom yang datanya tidak kuberikan dengan penanda [DATA]:\n[TEMPEL]"
  },
  {
    "id": "058",
    "category": "4. Renstra",
    "title": "058. Kinerja penyelenggaraan bidang",
    "desc": "Tabel indikator kinerja mengacu tujuan dan sasaran Renstra.",
    "text": "Susun tabel indikator kinerja yang mengacu pada tujuan dan sasaran Renstra, dengan kondisi awal dan target per tahun, dari data berikut:\n[TEMPEL]"
  },
  {
    "id": "059",
    "category": "4. Renstra",
    "title": "059. Bab pendahuluan",
    "desc": "Latar belakang, landasan hukum, maksud & tujuan, serta sistematika.",
    "text": "Tulis Bab Pendahuluan Renstra: latar belakang, landasan hukum (beri penanda [PERATURAN] untuk dicek), maksud dan tujuan, serta sistematika penulisan.\nKonteks: [TEMPEL]"
  },
  {
    "id": "060",
    "category": "4. Renstra",
    "title": "060. Bab penutup Renstra",
    "desc": "Pedoman transisi dan kaidah pelaksanaan (maksimal 1 halaman).",
    "text": "Tulis bab penutup Renstra (maksimal 1 halaman) yang berisi pedoman transisi dan kaidah pelaksanaan."
  },
  {
    "id": "061",
    "category": "4. Renstra",
    "title": "061. Selaraskan Renstra dengan RPJMD / Renstra induk",
    "desc": "Memeriksa keselarasan dan menandai sasaran yang tidak terhubung.",
    "text": "Renstra induk/RPJMD memuat sasaran berikut: [TEMPEL]. Draf Renstra unitku: [TEMPEL]. Periksa keselarasan dan tandai sasaran yang tidak terhubung."
  },
  {
    "id": "062",
    "category": "4. Renstra",
    "title": "062. Ringkasan eksekutif Renstra",
    "desc": "Ringkasan eksekutif 1 halaman untuk pimpinan.",
    "text": "Ringkas draf Renstra ini menjadi ringkasan eksekutif 1 halaman untuk pimpinan:\n[TEMPEL]"
  },
  {
    "id": "063",
    "category": "4. Renstra",
    "title": "063. Revisi Renstra",
    "desc": "Narasi alasan revisi dan tabel perbandingan sebelum vs sesudah.",
    "text": "Renstra perlu direviu karena [ALASAN]. Bagian yang berubah: [JELASKAN]. Susun narasi alasan revisi dan tabel perbandingan sebelum dan sesudah."
  },
  {
    "id": "064",
    "category": "4. Renstra",
    "title": "064. Pertanyaan konsultasi publik",
    "desc": "10 pertanyaan forum konsultasi publik Renstra.",
    "text": "Susun 10 pertanyaan untuk forum konsultasi publik Renstra unitku agar masukan pemangku kepentingan bisa dipakai menyusun isu strategis."
  },
  {
    "id": "065",
    "category": "4. Renstra",
    "title": "065. Rangkum masukan pemangku kepentingan",
    "desc": "Mengelompokkan notula masukan per tema dan menghitung frekuensinya.",
    "text": "Ini notula masukan dari forum konsultasi:\n[TEMPEL]\n\nKelompokkan masukan per tema, hitung berapa kali tema muncul, dan tandai masukan yang relevan untuk Renstra."
  },
  {
    "id": "066",
    "category": "5. LKJIP / Laporan",
    "title": "066. Ikhtisar eksekutif",
    "desc": "Ikhtisar eksekutif LKJIP maksimal 1 halaman.",
    "text": "Tulis ikhtisar eksekutif LKJIP [INSTANSI] tahun [TAHUN] (maksimal 1 halaman) dari data berikut: tujuan dan sasaran, capaian setiap indikator, realisasi anggaran, capaian penting, kendala, dan langkah perbaikan.\n[TEMPEL DATA]"
  },
  {
    "id": "067",
    "category": "5. LKJIP / Laporan",
    "title": "067. Bab I: latar belakang",
    "desc": "Subbab latar belakang LKJIP dalam kerangka SAKIP.",
    "text": "Tulis subbab latar belakang Bab I LKJIP untuk [INSTANSI] tahun [TAHUN]. Sebutkan bahwa laporan disusun sebagai bentuk pertanggungjawaban kinerja dalam kerangka SAKIP. Beri penanda [PERATURAN] pada dasar hukum agar kucek."
  },
  {
    "id": "068",
    "category": "5. LKJIP / Laporan",
    "title": "068. Bab I: tugas, fungsi, dan struktur",
    "desc": "Merapikan teks tupoksi dari peraturan menjadi subbab LKJIP.",
    "text": "Ubah teks tugas dan fungsi dari peraturan berikut menjadi subbab \"Tugas, Fungsi, dan Struktur Organisasi\" yang rapi:\n[TEMPEL PERATURAN TUPOKSI]"
  },
  {
    "id": "069",
    "category": "5. LKJIP / Laporan",
    "title": "069. Bab I: sumber daya",
    "desc": "Tabel data SDM pegawai beserta 2 kalimat analisis.",
    "text": "Data pegawai kami: [TEMPEL DATA PEGAWAI PER GOLONGAN, PENDIDIKAN, JABATAN]. Tulis subbab sumber daya manusia beserta tabelnya dan 2 kalimat analisis."
  },
  {
    "id": "070",
    "category": "5. LKJIP / Laporan",
    "title": "070. Bab I: isu strategis",
    "desc": "Subbab permasalahan utama (isu strategis) tahun berjalan.",
    "text": "Tulis subbab permasalahan utama (isu strategis) yang dihadapi organisasi tahun [TAHUN] berdasarkan catatan ini:\n[TEMPEL]"
  },
  {
    "id": "071",
    "category": "5. LKJIP / Laporan",
    "title": "071. Bab II: rencana strategis",
    "desc": "Meringkas Renstra menjadi subbab Bab II LKJIP.",
    "text": "Ringkas Renstra berikut menjadi subbab Bab II LKJIP: visi, misi, tujuan, dan sasaran strategis beserta indikatornya.\n[TEMPEL RENSTRA]"
  },
  {
    "id": "072",
    "category": "5. LKJIP / Laporan",
    "title": "072. Bab II: perjanjian kinerja",
    "desc": "Mengubah PK menjadi subbab tabel beserta paragraf pengantar.",
    "text": "Ubah PK tahun [TAHUN] berikut menjadi subbab \"Perjanjian Kinerja\" berisi tabel sasaran, indikator, dan target, plus paragraf pengantar.\n[TEMPEL PK]"
  },
  {
    "id": "073",
    "category": "5. LKJIP / Laporan",
    "title": "073. Bab III: tabel capaian",
    "desc": "Tabel capaian 3 tahun dan perbandingan target akhir Renstra.",
    "text": "Data target dan realisasi indikator tahun ini dan 2 tahun sebelumnya:\n[TEMPEL]\nTarget akhir Renstra: [TEMPEL]\n\nBuat tabel capaian: indikator, target, realisasi, persentase capaian, perbandingan dengan tahun lalu, dan capaian terhadap target akhir Renstra. Untuk indikator dengan polaritas negatif (semakin kecil semakin baik), gunakan rumus yang sesuai dan tandai."
  },
  {
    "id": "074",
    "category": "5. LKJIP / Laporan",
    "title": "074. Bab III: analisis per sasaran",
    "desc": "Analisis lengkap per sasaran termasuk penyebab, solusi, dan efisiensi.",
    "text": "Untuk sasaran \"[SASARAN]\" dengan indikator \"[INDIKATOR]\": target [ANGKA], realisasi [ANGKA], tahun lalu [ANGKA].\nKegiatan pendukung: [TEMPEL]. Kendala: [TEMPEL].\n\nTulis analisis capaian dengan struktur: perbandingan dengan target; perbandingan dengan tahun lalu; perbandingan dengan target akhir Renstra; penyebab keberhasilan atau kegagalan; alternatif solusi; dan analisis efisiensi sumber daya."
  },
  {
    "id": "075",
    "category": "5. LKJIP / Laporan",
    "title": "075. Bab III: perbandingan nasional atau standar",
    "desc": "Paragraf perbandingan objektif dengan data pembanding.",
    "text": "Capaian \"[INDIKATOR]\" kami [ANGKA]. Data pembanding: [DATA NASIONAL/PROVINSI/STANDAR]. Tulis paragraf perbandingan yang objektif. Jangan menambahkan angka pembanding yang tidak kuberikan."
  },
  {
    "id": "076",
    "category": "5. LKJIP / Laporan",
    "title": "076. Bab III: penyebab capaian rendah",
    "desc": "Analisis penyebab yang jujur & konstruktif beserta rencana perbaikan.",
    "text": "Indikator \"[INDIKATOR]\" hanya tercapai [PERSEN]. Catatan lapangan: [TEMPEL].\nTulis analisis penyebab yang jujur tapi konstruktif, lalu rencana perbaikan yang spesifik untuk tahun depan."
  },
  {
    "id": "077",
    "category": "5. LKJIP / Laporan",
    "title": "077. Bab III: capaian melebihi target",
    "desc": "Penjelasan faktor pendorong dan usulan penyesuaian target.",
    "text": "Indikator \"[INDIKATOR]\" tercapai [PERSEN], jauh di atas target. Tulis penjelasan yang wajar: faktor pendorong, apakah target terlalu rendah, dan usulan penyesuaian target ke depan."
  },
  {
    "id": "078",
    "category": "5. LKJIP / Laporan",
    "title": "078. Bab III: efisiensi sumber daya",
    "desc": "Perbandingan capaian kinerja dengan penyerapan anggaran.",
    "text": "Data anggaran per sasaran: [PAGU DAN REALISASI]. Capaian kinerjanya: [PERSENTASE CAPAIAN]. Hitung tingkat efisiensi (perbandingan capaian kinerja dengan penyerapan anggaran) dan tulis analisisnya per sasaran."
  },
  {
    "id": "079",
    "category": "5. LKJIP / Laporan",
    "title": "079. Bab III: realisasi anggaran",
    "desc": "Tabel realisasi anggaran per program dan analisis serapan.",
    "text": "Data realisasi anggaran per program:\n[TEMPEL PAGU DAN REALISASI]\n\nBuat tabel realisasi anggaran dan paragraf analisis penyerapan, termasuk alasan program dengan serapan rendah."
  },
  {
    "id": "080",
    "category": "5. LKJIP / Laporan",
    "title": "080. Bab III: prestasi dan penghargaan",
    "desc": "Subbab capaian lainnya dari daftar penghargaan dan inovasi.",
    "text": "Ubah daftar prestasi berikut menjadi subbab capaian lainnya yang rapi:\n[TEMPEL DAFTAR PENGHARGAAN, INOVASI, DAN KEGIATAN UNGGULAN]"
  },
  {
    "id": "081",
    "category": "5. LKJIP / Laporan",
    "title": "081. Bab III: inovasi",
    "desc": "1 paragraf menjelaskan masalah, solusi, dan dampak terukur.",
    "text": "Kami menjalankan inovasi [NAMA INOVASI]: [DESKRIPSI]. Tulis 1 paragraf yang menjelaskan masalah, solusi, dan dampak yang sudah terukur."
  },
  {
    "id": "082",
    "category": "5. LKJIP / Laporan",
    "title": "082. Bab IV: penutup",
    "desc": "Kesimpulan umum, kendala utama, dan langkah ke depan (maks. 300 kata).",
    "text": "Tulis Bab IV Penutup LKJIP berdasarkan ringkasan capaian berikut: kesimpulan umum, kendala utama, dan langkah ke depan. Maksimal 300 kata.\n[TEMPEL RINGKASAN]"
  },
  {
    "id": "083",
    "category": "5. LKJIP / Laporan",
    "title": "083. Grafik dan tabel pendukung",
    "desc": "Saran 4 grafik paling membantu dari tabel capaian.",
    "text": "Dari tabel capaian berikut, sarankan 4 grafik yang paling membantu pembaca (jenis grafik, data yang dipakai, dan judul grafiknya):\n[TEMPEL]"
  },
  {
    "id": "084",
    "category": "5. LKJIP / Laporan",
    "title": "084. Tindak lanjut hasil evaluasi tahun lalu",
    "desc": "Tabel tindak lanjut rekomendasi LHE AKIP.",
    "text": "Rekomendasi Laporan Hasil Evaluasi AKIP tahun lalu:\n[TEMPEL]\nTindakan yang sudah kami lakukan:\n[TEMPEL]\n\nSusun tabel tindak lanjut: rekomendasi, tindak lanjut, status, dan bukti."
  },
  {
    "id": "085",
    "category": "5. LKJIP / Laporan",
    "title": "085. Konsistensi angka seluruh laporan",
    "desc": "Mencari ketidaksesuaian angka, nama indikator, dan salah hitung.",
    "text": "Periksa draf LKJIP berikut. Cari angka yang tidak konsisten antara ikhtisar, tabel, dan narasi; nama indikator yang berbeda penulisan; serta persentase yang salah hitung. Sajikan dalam daftar temuan dengan lokasi halamannya:\n[TEMPEL DRAF]"
  },
  {
    "id": "086",
    "category": "5. LKJIP / Laporan",
    "title": "086. Bahasa laporan",
    "desc": "Merapikan kalimat panjang, istilah, dan ejaan EYD tanpa ubah angka.",
    "text": "Rapikan bahasa bagian laporan ini: kalimat terlalu panjang dipecah, istilah diseragamkan, ejaan disesuaikan EYD. Jangan mengubah angka dan makna.\n[TEMPEL]"
  },
  {
    "id": "087",
    "category": "5. LKJIP / Laporan",
    "title": "087. Reviu inspektorat",
    "desc": "Simulasi reviu draf LKJIP oleh reviewer inspektorat.",
    "text": "Bertindaklah sebagai reviewer dari inspektorat. Reviu draf LKJIP berikut dengan fokus pada keandalan data, kesesuaian dengan PK, dan kelengkapan analisis. Tulis catatan reviu dalam bentuk poin.\n[TEMPEL DRAF]"
  },
  {
    "id": "088",
    "category": "5. LKJIP / Laporan",
    "title": "088. Laporan kinerja triwulanan",
    "desc": "Laporan kinerja triwulan singkat (2 halaman).",
    "text": "Susun laporan kinerja triwulan [TW] singkat (2 halaman) dengan isi: capaian indikator PK sampai triwulan ini, realisasi anggaran, kendala, dan rencana triwulan berikutnya.\n[TEMPEL DATA]"
  },
  {
    "id": "089",
    "category": "5. LKJIP / Laporan",
    "title": "089. Infografis kinerja tahunan",
    "desc": "Ringkasan 5 angka capaian utama untuk infografis publik.",
    "text": "Ringkas LKJIP ini menjadi teks untuk infografis publik: 5 angka capaian utama, masing-masing dengan keterangan 1 kalimat yang mudah dipahami warga.\n[TEMPEL]"
  },
  {
    "id": "090",
    "category": "5. LKJIP / Laporan",
    "title": "090. Bahan paparan LKJIP",
    "desc": "Kerangka paparan 10 slide untuk pimpinan atau evaluator.",
    "text": "Buat kerangka paparan 10 slide untuk menyampaikan LKJIP di depan pimpinan atau tim evaluator. Setiap slide: judul, 3 poin isi, dan data yang ditampilkan.\n[TEMPEL RINGKASAN LKJIP]"
  },
  {
    "id": "091",
    "category": "6. Naskah Dinas",
    "title": "091. Nota dinas",
    "desc": "Struktur kepala, alinea pembuka, isi, dan penutup.",
    "text": "Buat nota dinas dari [JABATAN PENGIRIM] kepada [JABATAN TUJUAN] perihal [HAL]. Isi pokoknya: [TEMPEL POIN]. Susunan: kepala (Yth., Dari, Hal, Tanggal, Lampiran), alinea pembuka, isi, dan penutup. Gunakan penanda [NOMOR] untuk nomor naskah."
  },
  {
    "id": "092",
    "category": "6. Naskah Dinas",
    "title": "092. Surat dinas keluar",
    "desc": "Surat resmi keluar lengkap dengan nomor, sifat, lampiran, dan tembusan.",
    "text": "Buat surat dinas dari [INSTANSI] kepada [TUJUAN] perihal [HAL]. Isi: [TEMPEL POIN]. Sertakan nomor, sifat, lampiran, hal, tempat dan tanggal, serta tembusan bila perlu. Gunakan bahasa resmi dan ringkas."
  },
  {
    "id": "093",
    "category": "6. Naskah Dinas",
    "title": "093. Surat undangan rapat",
    "desc": "Undangan rapat lengkap dengan agenda dan narahubung.",
    "text": "Buat surat undangan rapat [TOPIK] pada [HARI, TANGGAL, JAM] di [TEMPAT/TAUTAN DARING] untuk [PESERTA]. Sertakan agenda singkat dan narahubung [NAMA/JABATAN]."
  },
  {
    "id": "094",
    "category": "6. Naskah Dinas",
    "title": "094. Surat permohonan data",
    "desc": "Permohonan data dengan batas waktu dan format yang diminta.",
    "text": "Buat surat permohonan data [JENIS DATA] kepada [INSTANSI] untuk keperluan [KEPERLUAN], dengan batas waktu [TANGGAL] dan format data yang diminta [FORMAT]."
  },
  {
    "id": "095",
    "category": "6. Naskah Dinas",
    "title": "095. Surat balasan",
    "desc": "Surat balasan merujuk nomor dan tanggal surat yang diterima.",
    "text": "Ini surat yang kami terima:\n[TEMPEL]\nTanggapan kami: [POIN]. Buat surat balasan yang merujuk nomor dan tanggal surat tersebut."
  },
  {
    "id": "096",
    "category": "6. Naskah Dinas",
    "title": "096. Telaah staf",
    "desc": "Telaah staf: persoalan, praanggapan, fakta, analisis, simpulan, saran.",
    "text": "Susun telaah staf untuk [JABATAN PIMPINAN] tentang [PERSOALAN]. Struktur: persoalan, praanggapan, fakta yang mempengaruhi, analisis, simpulan, dan saran. Fakta:\n[TEMPEL]"
  },
  {
    "id": "097",
    "category": "6. Naskah Dinas",
    "title": "097. Disposisi",
    "desc": "3 alternatif kalimat disposisi (biasa, segera, sangat segera).",
    "text": "Surat masuk tentang [HAL]. Tulis 3 alternatif kalimat disposisi singkat untuk diteruskan kepada [JABATAN], sesuai tingkat urgensi: biasa, segera, dan sangat segera."
  },
  {
    "id": "098",
    "category": "6. Naskah Dinas",
    "title": "098. Surat edaran",
    "desc": "Struktur surat edaran resmi untuk seluruh pegawai unit.",
    "text": "Susun surat edaran tentang [TOPIK] untuk seluruh pegawai [UNIT]. Struktur: latar belakang, maksud dan tujuan, ruang lingkup, dasar (beri penanda [PERATURAN]), isi edaran, dan penutup."
  },
  {
    "id": "099",
    "category": "6. Naskah Dinas",
    "title": "099. Surat perintah atau surat tugas",
    "desc": "Draf surat tugas lengkap dengan penanda dasar penugasan.",
    "text": "Buat surat tugas untuk [NAMA/JABATAN, BEBERAPA ORANG] melaksanakan [KEGIATAN] di [TEMPAT] pada [TANGGAL]. Sertakan dasar penugasan dengan penanda [DASAR]."
  },
  {
    "id": "100",
    "category": "6. Naskah Dinas",
    "title": "100. Berita acara",
    "desc": "Berita acara serah terima / pemeriksaan / rapat.",
    "text": "Buat berita acara [SERAH TERIMA / PEMERIKSAAN / RAPAT] tentang [OBJEK] antara [PIHAK PERTAMA] dan [PIHAK KEDUA] pada [TANGGAL]. Rincian:\n[TEMPEL]."
  },
  {
    "id": "101",
    "category": "6. Naskah Dinas",
    "title": "101. Surat keterangan",
    "desc": "Surat keterangan status pegawai dengan penanda data pribadi.",
    "text": "Buat surat keterangan bahwa [NAMA] adalah [STATUS] di [INSTANSI] untuk keperluan [KEPERLUAN]. Gunakan penanda untuk NIP dan data pribadi."
  },
  {
    "id": "102",
    "category": "6. Naskah Dinas",
    "title": "102. Pengumuman",
    "desc": "Pengumuman resmi maksimal 200 kata.",
    "text": "Buat pengumuman resmi tentang [TOPIK] untuk [SASARAN PEMBACA]. Isi: [POIN]. Bahasa jelas, maksimal 200 kata."
  },
  {
    "id": "103",
    "category": "6. Naskah Dinas",
    "title": "103. Surat pengantar",
    "desc": "Surat pengantar pengiriman dokumen dalam format tabel.",
    "text": "Buat surat pengantar pengiriman [DOKUMEN] kepada [TUJUAN] dalam format tabel: nomor, jenis yang dikirim, banyaknya, dan keterangan."
  },
  {
    "id": "104",
    "category": "6. Naskah Dinas",
    "title": "104. Memorandum",
    "desc": "Memorandum pengingat tegas tapi sopan dengan batas waktu.",
    "text": "Buat memorandum dari [JABATAN] kepada [JABATAN] untuk mengingatkan [HAL] dengan batas waktu [TANGGAL]. Nadanya tegas tapi sopan."
  },
  {
    "id": "105",
    "category": "6. Naskah Dinas",
    "title": "105. Laporan pelaksanaan kegiatan",
    "desc": "Laporan kegiatan lengkap dari dasar hingga penutup.",
    "text": "Susun laporan pelaksanaan kegiatan [NAMA KEGIATAN]: dasar, maksud dan tujuan, waktu dan tempat, peserta, hasil kegiatan, kendala, saran, dan penutup. Catatan:\n[TEMPEL]"
  },
  {
    "id": "106",
    "category": "6. Naskah Dinas",
    "title": "106. Laporan perjalanan dinas",
    "desc": "Laporan perjadin berisi hasil, tindak lanjut, dan rekomendasi.",
    "text": "Buat laporan perjalanan dinas ke [TEMPAT] tanggal [TANGGAL] dalam rangka [KEPERLUAN]. Catatan pertemuan:\n[TEMPEL]\nSertakan hasil, tindak lanjut, dan rekomendasi."
  },
  {
    "id": "107",
    "category": "6. Naskah Dinas",
    "title": "107. Notula rapat dari catatan kasar",
    "desc": "Mengubah catatan kasar menjadi notula resmi terstruktur.",
    "text": "Ubah catatan kasar rapat berikut menjadi notula resmi: waktu, tempat, pimpinan rapat, peserta, agenda, pembahasan per agenda, keputusan, dan tindak lanjut dengan penanggung jawab serta tenggat.\n[TEMPEL CATATAN]"
  },
  {
    "id": "108",
    "category": "6. Naskah Dinas",
    "title": "108. Notula dari transkrip",
    "desc": "Meringkas transkrip rekaman rapat menjadi tabel keputusan & tindak lanjut.",
    "text": "Ini transkrip rekaman rapat (mungkin ada salah ketik):\n[TEMPEL TRANSKRIP]\n\nRingkas menjadi notula resmi. Abaikan obrolan di luar agenda. Tulis keputusan dan tindak lanjut dalam tabel."
  },
  {
    "id": "109",
    "category": "6. Naskah Dinas",
    "title": "109. Naskah sambutan",
    "desc": "Naskah sambutan pimpinan untuk acara resmi instansi.",
    "text": "Tulis naskah sambutan [JABATAN] pada acara [ACARA] di depan [HADIRIN], durasi [MENIT] menit. Pesan utama: [POIN]. Gunakan salam pembuka sesuai kebiasaan acara resmi instansi."
  },
  {
    "id": "110",
    "category": "6. Naskah Dinas",
    "title": "110. Siaran pers",
    "desc": "Siaran pers menjawab 5W1H dengan penanda kutipan pimpinan.",
    "text": "Tulis siaran pers tentang [KEGIATAN/KEBIJAKAN]: judul, paragraf pembuka yang menjawab 5W1H, kutipan pimpinan (beri penanda [KUTIPAN] agar dikonfirmasi), dan informasi kontak."
  },
  {
    "id": "111",
    "category": "6. Naskah Dinas",
    "title": "111. Kerangka acuan kerja (KAK/TOR)",
    "desc": "Draf KAK/TOR kegiatan lengkap dengan penanda peraturan dan data.",
    "text": "Susun KAK kegiatan [NAMA KEGIATAN]: latar belakang, dasar hukum ([PERATURAN]), maksud dan tujuan, sasaran, keluaran, metode pelaksanaan, jadwal, dan biaya ringkas ([DATA])."
  },
  {
    "id": "112",
    "category": "6. Naskah Dinas",
    "title": "112. Rancangan keputusan",
    "desc": "Draf keputusan dengan menimbang, mengingat, memutuskan.",
    "text": "Susun draf keputusan [JABATAN] tentang [HAL] dengan bagian menimbang, mengingat (penanda [PERATURAN]), memutuskan (diktum KESATU dst.), dan lampiran bila perlu."
  },
  {
    "id": "113",
    "category": "6. Naskah Dinas",
    "title": "113. Surat permohonan narasumber",
    "desc": "Permohonan kesediaan narasumber acara resmi.",
    "text": "Buat surat permohonan kesediaan [NAMA/JABATAN] menjadi narasumber [ACARA] pada [TANGGAL] dengan topik [TOPIK]."
  },
  {
    "id": "114",
    "category": "6. Naskah Dinas",
    "title": "114. Ringkas surat masuk",
    "desc": "Ringkasan 3 poin: inti permintaan, tenggat, dan tindakan.",
    "text": "Ringkas surat berikut dalam 3 poin: inti permintaan, tenggat, dan tindakan yang perlu kita lakukan.\n[TEMPEL SURAT]"
  },
  {
    "id": "115",
    "category": "6. Naskah Dinas",
    "title": "115. Cek format naskah dinas",
    "desc": "Memeriksa kelengkapan kepala, Yth., alinea, kaki, dan tembusan.",
    "text": "Periksa naskah dinas berikut terhadap kaidah umum tata naskah dinas: kelengkapan kepala, penulisan Yth., susunan alinea, kaki, dan tembusan. Tunjukkan bagian yang perlu diperbaiki.\n[TEMPEL NASKAH]"
  },
  {
    "id": "116",
    "category": "7. Rapat & Harian",
    "title": "116. Bahan paparan dari dokumen panjang",
    "desc": "Kerangka slide dengan judul pesan utama dan 3 poin pendukung.",
    "text": "Ubah dokumen berikut menjadi kerangka paparan [JUMLAH] slide untuk [AUDIENS]. Setiap slide berisi judul berupa kalimat pesan utama dan 3 poin pendukung.\n[TEMPEL DOKUMEN]"
  },
  {
    "id": "117",
    "category": "7. Rapat & Harian",
    "title": "117. Ringkasan untuk pimpinan",
    "desc": "Ringkasan 1 halaman: inti persoalan, angka penting, opsi, rekomendasi.",
    "text": "Ringkas dokumen berikut menjadi 1 halaman untuk pimpinan: inti persoalan, angka penting, pilihan keputusan, dan rekomendasi.\n[TEMPEL]"
  },
  {
    "id": "118",
    "category": "7. Rapat & Harian",
    "title": "118. Jawaban pertanyaan DPRD atau pimpinan",
    "desc": "5 kemungkinan pertanyaan dan jawaban singkat untuk rapat.",
    "text": "Pimpinan akan ditanya tentang [TOPIK] dalam rapat dengan [DPRD/PIMPINAN]. Data kami: [TEMPEL]. Siapkan 5 kemungkinan pertanyaan dan jawaban singkat untuk setiap pertanyaan."
  },
  {
    "id": "119",
    "category": "7. Rapat & Harian",
    "title": "119. Rencana kerja mingguan",
    "desc": "Jadwal 5 hari kerja berdasarkan tenggat dan prioritas.",
    "text": "Daftar pekerjaanku minggu ini:\n[TEMPEL]\nSusun jadwal 5 hari kerja berdasarkan tenggat dan prioritas. Tandai yang bisa didelegasikan."
  },
  {
    "id": "120",
    "category": "7. Rapat & Harian",
    "title": "120. Pesan WA koordinasi",
    "desc": "Pesan WhatsApp grup kantor sopan maksimal 60 kata.",
    "text": "Tulis pesan WhatsApp grup kantor yang sopan untuk mengingatkan [HAL] kepada [PIHAK] dengan tenggat [TANGGAL]. Maksimal 60 kata."
  },
  {
    "id": "121",
    "category": "7. Rapat & Harian",
    "title": "121. Rekap data dari banyak OPD atau unit",
    "desc": "Menyatukan data beda format ke satu tabel dan menandai anomali.",
    "text": "Ini data yang dikirim beberapa unit dalam format berbeda:\n[TEMPEL]\nSatukan dalam satu tabel dengan kolom [KOLOM]. Tandai data yang kosong atau mencurigakan."
  },
  {
    "id": "122",
    "category": "7. Rapat & Harian",
    "title": "122. Rumus Excel",
    "desc": "Rumus Excel langkah demi langkah sesuai kolom yang dimiliki.",
    "text": "Aku punya tabel Excel dengan kolom [DAFTAR KOLOM]. Aku ingin [TUJUAN, MISAL: MENGHITUNG PERSENTASE CAPAIAN PER UNIT]. Berikan rumusnya langkah demi langkah dan jelaskan di sel mana dimasukkan."
  },
  {
    "id": "123",
    "category": "7. Rapat & Harian",
    "title": "123. Analisis survei kepuasan",
    "desc": "Analisis unsur nilai terendah, penyebab, dan 3 rencana perbaikan.",
    "text": "Hasil survei kepuasan masyarakat:\n[TEMPEL DATA]\nTulis analisis: unsur dengan nilai terendah, kemungkinan penyebab, dan 3 rencana perbaikan."
  },
  {
    "id": "124",
    "category": "7. Rapat & Harian",
    "title": "124. Rencana tindak lanjut temuan",
    "desc": "Tindakan, penanggung jawab, tenggat, dan bukti penyelesaian.",
    "text": "Temuan pemeriksaan atau audit: [TEMPEL]. Susun rencana tindak lanjut: tindakan, penanggung jawab, tenggat, dan bukti penyelesaian."
  },
  {
    "id": "125",
    "category": "7. Rapat & Harian",
    "title": "125. Proposal kegiatan",
    "desc": "Proposal kegiatan lengkap untuk diajukan ke pimpinan atau mitra.",
    "text": "Susun proposal kegiatan [NAMA] untuk diajukan ke [PIMPINAN/MITRA]: latar belakang, tujuan, sasaran peserta, bentuk kegiatan, jadwal, anggaran ringkas, dan indikator keberhasilan."
  },
  {
    "id": "126",
    "category": "7. Rapat & Harian",
    "title": "126. Daftar periksa kegiatan",
    "desc": "Checklist persiapan acara H-14 sampai H+3 per penanggung jawab.",
    "text": "Buat daftar periksa persiapan [ACARA] dari H-14 sampai H+3, dibagi per penanggung jawab."
  },
  {
    "id": "127",
    "category": "7. Rapat & Harian",
    "title": "127. Ringkas peraturan",
    "desc": "Ringkasan bahasa sederhana beserta kutipan pasal.",
    "text": "Ringkas peraturan berikut dalam bahasa sederhana: apa yang diatur, siapa yang terdampak, kewajiban baru, dan tenggat penting. Kutip pasalnya.\n[TEMPEL TEKS PERATURAN]"
  },
  {
    "id": "128",
    "category": "7. Rapat & Harian",
    "title": "128. Bandingkan dua versi dokumen",
    "desc": "Mencatat semua perubahan substansi antara versi lama dan baru.",
    "text": "Bandingkan dokumen versi lama dan baru berikut, lalu daftar semua perubahan substansi:\nVersi lama: [TEMPEL]\nVersi baru: [TEMPEL]"
  },
  {
    "id": "129",
    "category": "7. Rapat & Harian",
    "title": "129. Laporan bulanan unit",
    "desc": "Laporan bulanan dari catatan kegiatan, capaian, dan kendala.",
    "text": "Susun laporan bulanan unit untuk bulan [BULAN] dari catatan kegiatan, data capaian, dan kendala berikut:\n[TEMPEL]"
  },
  {
    "id": "130",
    "category": "7. Rapat & Harian",
    "title": "130. Bahan rapat koordinasi",
    "desc": "Latar belakang 1 paragraf, 3 isu keputusan, dan pembagian tugas.",
    "text": "Siapkan bahan rapat koordinasi tentang [TOPIK]: latar belakang 1 paragraf, 3 isu yang perlu diputuskan, dan usulan pembagian tugas."
  },
  {
    "id": "131",
    "category": "8. Evaluasi SAKIP",
    "title": "131. Penilaian mandiri SAKIP",
    "desc": "Checklist kesiapan evaluasi per komponen dan dokumen yang belum ada.",
    "text": "Bertindaklah sebagai evaluator AKIP. Berdasarkan dokumen yang kumiliki berikut:\n[DAFTAR DOKUMEN: RENSTRA, PK, IKU, LAPORAN KINERJA, DLL]\nBuat daftar periksa kesiapan evaluasi per komponen (perencanaan, pengukuran, pelaporan, evaluasi internal) dan tandai dokumen yang belum ada."
  },
  {
    "id": "132",
    "category": "8. Evaluasi SAKIP",
    "title": "132. Daftar bukti untuk evaluator",
    "desc": "Daftar bukti dukung dan cara menyusunnya dalam folder yang rapi.",
    "text": "Untuk komponen [KOMPONEN EVALUASI], buat daftar bukti dukung yang biasanya diminta evaluator dan cara menyusunnya dalam folder yang rapi."
  },
  {
    "id": "133",
    "category": "8. Evaluasi SAKIP",
    "title": "133. Rencana aksi perbaikan nilai",
    "desc": "Rencana aksi 6 bulan untuk menaikkan nilai SAKIP.",
    "text": "Nilai SAKIP kami tahun lalu [NILAI] dengan catatan:\n[TEMPEL CATATAN]\nSusun rencana aksi 6 bulan untuk menaikkan nilai: kegiatan, penanggung jawab, jadwal, dan output."
  },
  {
    "id": "134",
    "category": "8. Evaluasi SAKIP",
    "title": "134. Evaluasi internal",
    "desc": "Laporan evaluasi internal akuntabilitas kinerja unit.",
    "text": "Susun laporan evaluasi internal akuntabilitas kinerja untuk unit [UNIT] berdasarkan temuan berikut:\n[TEMPEL]"
  },
  {
    "id": "135",
    "category": "8. Evaluasi SAKIP",
    "title": "135. Sosialisasi SAKIP",
    "desc": "Bahan sosialisasi SAKIP 15 menit untuk pegawai baru.",
    "text": "Buat bahan sosialisasi SAKIP 15 menit untuk pegawai baru: mengapa penting, alur dokumen, dan peran pegawai. Bahasa sederhana."
  },
  {
    "id": "136",
    "category": "8. Evaluasi SAKIP",
    "title": "136. Pemanfaatan hasil kinerja",
    "desc": "Contoh pemanfaatan hasil pengukuran kinerja untuk perencanaan & anggaran.",
    "text": "Tulis contoh bagaimana hasil pengukuran kinerja tahun lalu kami manfaatkan untuk perencanaan dan anggaran tahun ini, berdasarkan data berikut:\n[TEMPEL]"
  },
  {
    "id": "137",
    "category": "8. Evaluasi SAKIP",
    "title": "137. Cek keselarasan seluruh dokumen",
    "desc": "Tabel perbedaan nama sasaran/indikator di Renstra, IKU, PK, LKJIP.",
    "text": "Bandingkan nama sasaran dan indikator di Renstra, IKU, PK, dan laporan kinerja berikut. Buat tabel yang menunjukkan perbedaan penulisan atau isi:\n[TEMPEL KEEMPATNYA]"
  },
  {
    "id": "138",
    "category": "8. Evaluasi SAKIP",
    "title": "138. Simulasi pertanyaan evaluator AKIP",
    "desc": "10 pertanyaan evaluator AKIP untuk pimpinan beserta poin jawaban.",
    "text": "Siapkan 10 pertanyaan yang kemungkinan ditanyakan evaluator AKIP kepada pimpinan unit kami, dengan poin jawaban berdasarkan data berikut:\n[TEMPEL]"
  },
  {
    "id": "139",
    "category": "8. Evaluasi SAKIP",
    "title": "139. Manajemen risiko kinerja",
    "desc": "Identifikasi 3 risiko, kemungkinan/dampak, dan pengendaliannya.",
    "text": "Untuk sasaran berikut, identifikasi 3 risiko yang dapat menghambat pencapaian, kemungkinan dan dampaknya, serta rencana pengendaliannya:\n[TEMPEL SASARAN]"
  },
  {
    "id": "140",
    "category": "8. Evaluasi SAKIP",
    "title": "140. Laporan tindak lanjut",
    "desc": "Tabel & paragraf pengantar tindak lanjut rekomendasi evaluasi.",
    "text": "Susun laporan tindak lanjut rekomendasi hasil evaluasi dalam bentuk tabel dan paragraf pengantar untuk dikirim ke [INSPEKTORAT/KEMENPANRB]:\n[TEMPEL]"
  },
  {
    "id": "141",
    "category": "9. Penyunting",
    "title": "141. Bahasa baku (EYD)",
    "desc": "Sunting sesuai EYD tanpa mengubah isi dan angka.",
    "text": "Sunting teks berikut sesuai EYD dan bahasa resmi pemerintahan. Jangan mengubah isi dan angka. Tandai kalimat yang kamu ubah.\n[TEMPEL]"
  },
  {
    "id": "142",
    "category": "9. Penyunting",
    "title": "142. Ringkas tanpa mengurangi isi",
    "desc": "Persingkat teks ke jumlah kata tertentu tanpa hilangkan data.",
    "text": "Persingkat teks berikut menjadi [JUMLAH] kata tanpa menghilangkan data dan kesimpulan:\n[TEMPEL]"
  },
  {
    "id": "143",
    "category": "9. Penyunting",
    "title": "143. Hilangkan gaya tulisan AI",
    "desc": "Tulis ulang agar lugas seperti laporan dinas pegawai berpengalaman.",
    "text": "Teks berikut terasa seperti tulisan AI: terlalu banyak kata sifat, kalimat berulang, dan pembuka panjang. Tulis ulang supaya lugas seperti laporan dinas yang ditulis pegawai berpengalaman.\n[TEMPEL]"
  },
  {
    "id": "144",
    "category": "9. Penyunting",
    "title": "144. Cek angka dan persentase",
    "desc": "Hitung ulang semua persentase dalam teks atau tabel.",
    "text": "Hitung ulang semua persentase dalam teks atau tabel ini dan tunjukkan yang salah:\n[TEMPEL]"
  },
  {
    "id": "145",
    "category": "9. Penyunting",
    "title": "145. Seragamkan istilah",
    "desc": "Daftar istilah yang tidak konsisten beserta usulan baku.",
    "text": "Daftar semua istilah yang ditulis berbeda-beda dalam dokumen ini (misalnya nama indikator, nama unit, singkatan) lalu usulkan satu penulisan baku:\n[TEMPEL]"
  },
  {
    "id": "146",
    "category": "9. Penyunting",
    "title": "146. Singkatan dan daftar istilah",
    "desc": "Membuat daftar singkatan urut abjad beserta kepanjangannya.",
    "text": "Buat daftar singkatan dan istilah dari dokumen berikut, urut abjad, dengan kepanjangannya:\n[TEMPEL]"
  },
  {
    "id": "147",
    "category": "9. Penyunting",
    "title": "147. Kalimat pasif menjadi aktif",
    "desc": "Mengubah kalimat pasif berlebihan menjadi aktif agar jelas pelakunya.",
    "text": "Ubah kalimat pasif yang berlebihan dalam teks ini menjadi kalimat aktif agar lebih jelas siapa melakukan apa:\n[TEMPEL]"
  },
  {
    "id": "148",
    "category": "9. Penyunting",
    "title": "148. Paragraf menjadi tabel",
    "desc": "Mengubah paragraf menjadi tabel yang mudah dibaca.",
    "text": "Ubah paragraf berikut menjadi tabel yang lebih mudah dibaca. Tentukan kolom yang paling masuk akal:\n[TEMPEL]"
  },
  {
    "id": "149",
    "category": "9. Penyunting",
    "title": "149. Daftar isi otomatis",
    "desc": "Membuat daftar isi bertingkat dari judul bab dan subbab.",
    "text": "Buat daftar isi bertingkat dari dokumen berikut berdasarkan judul bab dan subbab:\n[TEMPEL]"
  },
  {
    "id": "150",
    "category": "9. Penyunting",
    "title": "150. Pemeriksa akhir",
    "desc": "5 catatan terpenting yang harus diperbaiki sebelum diajukan ke atasan.",
    "text": "Bertindaklah sebagai atasan yang teliti. Baca dokumen ini dan beri 5 catatan terpenting yang harus diperbaiki sebelum diajukan, urut dari yang paling penting:\n[TEMPEL]"
  }
];
})(typeof globalThis !== "undefined" ? globalThis : window);
