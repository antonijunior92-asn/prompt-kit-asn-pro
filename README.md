# Prompt Kit ASN Pro — Ekstensi Chrome (Satker 693705)

Ekstensi Chrome **Manifest V3** bergaya **modern minimalis** yang otomatis memunculkan popup katalog **154+ Prompt ASN & PPSPM** setiap kali Anda membuka percakapan baru di **Google Gemini** (`gemini.google.com`) maupun **ChatGPT** (`chatgpt.com` / `chat.openai.com`).

---

## Fitur Unggulan

1. **Auto-Popup Saat Buka Percakapan Baru (SPA-Aware)**
   - Mendeteksi secara otomatis ketika Anda membuka halaman *New Chat* di Gemini atau ChatGPT, lalu memunculkan command palette pencarian prompt.
   - Tidak mengganggu saat Anda sedang mengetik di percakapan aktif; dapat dinyalakan/matikan kapan saja di **Pengaturan**.

2. **3 Cara Instan Membuka Popup Kapan Saja**
   - **Otomatis** saat membuka percakapan baru (*New Chat*).
   - **Pemicu Cepat `//`**: ketik `//` langsung di kolom chat Gemini/ChatGPT.
   - **Pintasan Keyboard `Alt + P`** atau klik tombol kapsul minimalis **Prompt ASN** di pojok kanan bawah (atau klik ikon ekstensi di toolbar Chrome).

3. **Pencarian Cerdas & Navigasi Kelompok Prompt**
   - Cari instan berdasarkan **nomor prompt** (`073`, `PPSPM-1`), **judul**, **kelompok/kategori**, **tags**, maupun **isi prompt** lengkap dengan sorotan kata kunci.
   - Navigasi cepat dengan keyboard (`↑`/`↓` pilih, `Enter` sisipkan, `Esc` tutup).
   - Filter khusus: **Semua Prompt (154+)**, **Favorit**, **Terakhir Dipakai**, **Prompt Saya**, serta 11 kelompok bawaan + kelompok kustom buatan Anda.

4. **Pengisi Variabel Otomatis (`[PLACEHOLDER]`) + Profil Instansi**
   - Mendeteksi otomatis penanda seperti `[NAMA INSTANSI DAN UNIT KERJA]`, `[JABATAN]`, `[nominal, BAS]`, `[TEMPEL HASIL KERJA ATASAN]`, dll. menjadi form isian cepat sebelum disisipkan.
   - Simpan **Profil Instansi** sekali di Pengaturan agar variabel umum langsung terisi otomatis.

5. **Sisipkan 1-Klik ke Gemini & ChatGPT + Mode Master Prompt**
   - Klik **Sisipkan ke Gemini / ChatGPT** untuk langsung menempelkan prompt rapi ke kolom input AI (tanpa perlu *copy-paste* manual).
   - Pilihan cepat menyertakan **Master PPSPM (693705)** atau **Master Umum (000)** secara otomatis di awal prompt.

6. **Tambah Prompt Baru, Edit, Duplikat, Hapus & Backup JSON**
   - Klik **+ Prompt Baru** untuk menambahkan prompt baru, membuat kelompok/kategori kustom, memberi tags, dan menyisipkan variabel `[VARIABEL]`.
   - Semua data tersimpan lokal di `chrome.storage.local` (100% offline, tanpa server eksternal) serta mendukung **Ekspor & Impor Backup `.json`**.

7. **Antarmuka Modern Minimalis & Terisolasi (Shadow DOM)**
   - Menggunakan Shadow DOM sehingga tampilan ekstensi tidak terganggu CSS situs Gemini/ChatGPT.
   - Tema **Otomatis / Terang / Gelap** yang selaras dengan mode layar Gemini & ChatGPT.

---

## Cara Instalasi di Google Chrome / Edge / Brave

1. Ekstrak folder ekstensi (atau file `prompt-kit-asn-extension-v1.0.zip`).
2. Buka tab baru dan ketik **`chrome://extensions/`** di address bar.
3. Aktifkan sakelar **Developer mode** (Mode pengembang) di pojok kanan atas.
4. Klik tombol **Load unpacked** (Muat yang belum dibuka kemasannya).
5. Pilih folder **`prompt-kit-asn-extension`** (yang berisi file `manifest.json`).
6. Selesai! Buka [gemini.google.com](https://gemini.google.com) atau [chatgpt.com](https://chatgpt.com) — popup Prompt Kit ASN akan langsung muncul otomatis pada percakapan baru.
