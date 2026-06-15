# PRD — Website Lanaaz Aesthetics

## 1. Overview Proyek

* **Nama Klien**      : Lanaaz Aesthetics (La Naaz Aesthetic Clinic)
* **Jenis Bisnis**    : Klinik Perawatan Kulit / Kecantikan (*Aesthetic Clinic*)
* **Tujuan Website**  : Meningkatkan *brand awareness*, menampilkan kredibilitas klinik melalui ulasan asli, menyajikan katalog layanan, serta mempermudah konversi janji temu (*appointment*) pasien melalui WhatsApp.
* **Tech Stack**      : React.js (TypeScript) + Shadcn UI + Tailwind CSS
* **Deadline**        : TBD

---

## 2. Struktur Folder & Halaman

Aplikasi ini akan dibangun sebagai *Single Page Application* (SPA) dengan pendekatan modular. Berikut susunan komponen utamanya:

```text
src/
└── components/
    ├── Hero.tsx         → Nama bisnis + CTA utama Janji Temu
    ├── About.tsx        → Cerita ringkas & pengenalan klinik berbasis kualitas premium
    ├── Services.tsx     → Katalog perawatan (Facial Luxury, Filler, Threadlift, dll.)
    ├── Gallery.tsx      → Foto suasana klinik yang higienis, nyaman, dan estetik
    ├── Testimonial.tsx  → Kompilasi ulasan bintang 5 dari Google Maps
    ├── BookingForm.tsx  → Form data janji temu terintegrasi template chat WA
    ├── CTA.tsx          → Ajakan bertindak sebelum footer
    └── Footer.tsx       → Detail alamat Bandung, jam operasional, Google Maps embed, & sosmed

```

---

## 3. Detail Konten Per Section

### Hero/

* **Nama Bisnis** : Lanaaz Aesthetics
* **Tagline**      : [TBD] *(Akan menggunakan copy berfokus pada kecantikan natural dan elegan)*
* **CTA Button**  : "Reservasi Perawatan Sekarang" → *Scroll langsung ke section BookingForm*
* **Visual**      : Latar belakang bersih (*clean off-white*) dengan sentuhan aksen emas premium, menampilkan gambar impresif dari salah satu sudut klinik atau tindakan perawatan yang higienis.

### About/

* **Konten**      : Klinik perawatan estetika terkemuka di Kota Bandung yang berfokus pada hasil perawatan alami (*natural look*). Dikenal dengan lingkungannya yang sangat nyaman (*hommy*, bersih, dan adem) serta penanganan oleh tim dokter dan terapis profesional yang ramah, teliti, dan komunikatif. Menawarkan solusi kecantikan kelas atas namun tetap dengan harga yang terjangkau (*affordable premium*).

### Services/

Disajikan dalam bentuk grid berkartu (*card layout*) menggunakan komponen Shadcn UI, lengkap dengan ikon elegan/placeholder gambar:

* **Facial Luxury** (Layanan unggulan: memberikan efek instan *glowing*, kenyal, dan kulit sehat saat bangun tidur).
* **Perfect Nose (Threadlift Batang & Filler Hidung)** (Perawatan pembentukan hidung hasil natural).
* **Filler Dagu** (Pembentukan kontur wajah proporsional).
* **PRP Acne** (Terapi plasma darah efektif memudarkan bekas jerawat menahun).
* **Botox Rahang** (Pengecilan otot rahang untuk efek wajah lebih tirus).
* **Fat Burner** (Perawatan penghancuran lemak lokal).
* **RF Under Eye** (Pengencangan area bawah mata menggunakan Radio Frequency).

### Gallery/

* **Status Foto**  : Menyusul (Disediakan oleh klien / tim developer menggunakan placeholder aset lokal).
* **Layout**       : Grid foto responsif (minimal 6 item grid) menampilkan sudut estetik klinik (area resepsionis, ruang tindakan, alat medis steril, dan dokumentasi sebelum/sesudah tindakan).

### Testimonial/

Mengambil ulasan asli 5.0 bintang (202 ulasan) di Google Maps untuk validasi sosial tertinggi:

1. **Ulasan 1**: "Definitely will comeback sih, treatment nya bgs, therapist nya ramah & baik2 bgt, harganyapun msh affordable bgt buat hasil yg sebagus itu😍🤍"
2. **Ulasan 2**: "Suka banget sama pelayanan nya sangat ramah dan detail, untuk tempat nya bagus dan hommy banget... Semua nya profesional suka suka banget treatment di lanaaz."
3. **Ulasan 3**: "Pas 1X PRP langsung pudar dan jerawat ga dateng lagi. Threadliftnya juga mantep, awet banget 🥹🫶🩵 Pelayanan luar biasa, dokternya cantik baik dan ramah..."
4. **Ulasan 4**: "Baru kali ini treatment dengan harga murah. Saya dan suami saya treatment bareng bener bener sampe tidur pules, semua karyawannya ramah..."

### BookingForm/ (Fitur Khusus)

Komponen form interaktif yang mengumpulkan data pengguna dengan field berikut:

* **Nama** : `[Input Text]`
* **Instagram** : `[Input Text]`
* **Folls (Followers)** : `[Input Number]` *(Opsional)*
* **No HP** : `[Input Phone]`
* **Jenis Treatment** : `[Dropdown Select - List Services]`
* **Tanggal** : `[Shadcn Date Picker]`

*Alur Eksekusi*: Ketika tombol "Kirim ke WhatsApp" diklik, data diformat menjadi string dan membuka tautan API WhatsApp:

```text
https://wa.me/6285159194417?text=Hi%20%2C%20aku%20mau%20appointment%20%2F%20Konsul%20..%0ANama%20%3A%20%5BNama%5D%0AInstagram%20%3A%20%5BInstagram%5D%0AFolls%20%3A%20%5BJumlah%20Followers%5D%0ANo%20hp%20%3A%20%5BNo%20HP%5D%0AJenis%20Treatment%20%3A%20%5BJenis%20Treatment%5D%0ATanggal%20%3A%20%5BTanggal%5D

```

### CTA/

* **Teks**   : "Manjakan Kulitmu & Dapatkan Pancaran Natural Terbaikmu Hari Ini."
* **Button** : "Hubungi via WhatsApp" → Langsung membuka chat otomatis.

### Footer/

* **Alamat**     : Jl. Garuda No.64, Garuda, Kec. Andir, Kota Bandung, Jawa Barat 40184
* **Jam Kerja**  : Selasa – Minggu (10.00 – 17.30 WIB) | **Senin: Tutup**
* **Sosmed**     : Instagram `[TBD]`, Facebook `[TBD]`, Google Maps Link tersemat.
* **Copyright**  : © 2026 Lanaaz Aesthetics. All Rights Reserved.

---

## 4. Fitur Teknis

* [x] **Tombol WhatsApp Floating**: Tombol melayang *sticky* di pojok kanan bawah layar untuk akses cepat tanpa mengganggu navigasi.
* [x] **Responsive Mobile-First**: Layout optimal diakses dari *smartphone* karena mayoritas calon pasien mengakses lewat Instagram/Ads via mobile.
* [x] **SEO Basic**: Optimasi meta tag lokal (Contoh target kata kunci: *"Klinik Kecantikan Andir Bandung"*, *"Facial Luxury Bandung"*).
* [x] **Google Maps Embed**: Peta interaktif diletakkan di area footer/kontak untuk memudahkan rute navigasi pasien.
* [x] **Form Kontak / Booking (WhatsApp Redirect)**: Menggunakan form isian terstruktur tanpa database backend.
* [x] **CMS**: Tidak menggunakan CMS (Statik bertenaga kode guna performa kilat dan kemudahan *vibe coding*).
* [x] **Section Tambahan**: Tidak ada.

---

## 5. Aset yang Dibutuhkan dari Klien

* [ ] Logo resmi Lanaaz Aesthetics (Format PNG transparan resolusi tinggi).
* [ ] Foto aset klinik & tindakan asli (Minimal 6-10 foto untuk komponen Gallery).
* [ ] Kepastian username Instagram resmi untuk dipasang pada tautan ikon media sosial.

---

## 6. Panduan Desain

* **Referensi Website** : Tidak ada (Bebas / Kreativitas Developer).
* **Warna Utama**       : **Emas (Gold)** sebagai aksen utama/highlight, dikombinasikan dengan dominasi **White/Off-White** sebagai latar belakang bersih khas medis, serta teks menggunakan **Charcoal Grey** hangat untuk keterbacaan yang nyaman.
* **Tone Desain**       : **Elegan**, bersih, terpercaya, tenang, dan terkesan *high-end*.
* **Font**              : Menggunakan kombinasi font Serif (seperti *Playfair Display* atau *Cormorant Garamond*) untuk heading besar demi memperkuat kesan mewah, dan Sans-serif bersih (seperti *Inter* atau *Plus Jakarta Sans*) untuk teks body.

