# Amtech EV Operations Platform — Presentation Deck & Full Briefing

Dokumen ini disiapkan untuk **Owner / Management Amtech EV** sebagai materi presentasi resmi kepada **Installer, Staff Operasional, Finance, maupun Investor**, lengkap dengan **daftar slide**, **naskah briefing per divisi**, serta **rekomendasi tool gratis** untuk mengubah screenshot asli aplikasi menjadi slide profesional (bebas *AI slop*).

---

## BAGIAN 1: MATERI SLIDE PRESENTASI (12 SLIDE SIAP PAKAI)

> **Tips Penggunaan:** Anda dapat meng-copy teks per slide ke **Gamma.app**, **Canva**, atau **Google Slides**, lalu menyisipkan **screenshot asli** dari HP & Website Admin di slot `[Visual: ...]` yang sudah ditandai.

### Slide 1 — Cover: The New Amtech EV Operating System
- **Judul:** **AMTECH EV — Centralised Field Operations & Financial Platform**
- **Subjudul:** *One Job ID. From Site Inspection to Final Payment.*
- **Poin Utama:**
  - Terintegrasi penuh: **Website Admin (`amtechev.com`) + Aplikasi Mobile (`Amtech EV`)**
  - Mendukung 4 Role: **Master Admin (Owner), Installation Admin, Installer, Finance Admin**
- `[Visual: Mockup 2 layar HP (Executive Dashboard + Job Details) menggunakan Shots.so]`

### Slide 2 — Why We Upgraded: Before vs. After
- **Masalah Sebelumnya (Before):**
  - Data inspeksi, foto lapangan, dan klaim terpisah-pisah.
  - Risiko duplikasi input kuantitas kabel/material & selisih perhitungan klaim.
  - Sulit memantau posisi klaim tertunda, performa installer, dan rekomendasi TNB secara real-time.
- **Solusi Sekarang (After):**
  - **Single Source of Truth:** 1 Job ID dari penugasan hingga bukti transfer.
  - **Same-Day Workflow:** Inspeksi & instalasi di hari yang sama tanpa proses aktivasi ulang yang berbelit.
  - **Zero Manual Math:** Klaim dihitung otomatis dari *Completion Report* dengan tarif terkunci.
- `[Visual: Tabel perbandingan 2 kolom sederhana]`

### Slide 3 — Platform Architecture & Role Access Control
- **4 Role dengan Tanggung Jawab Terpisah (Separation of Duties):**
  1. **Master Admin / Owner:** Executive Reports, Rate Management, Base Location, User & Audit Control.
  2. **Installation Admin:** Job Assignment, Site Inspection Review, Technical Verification, Warranty Alerts.
  3. **Installer:** Check-in, Site Inspection, Completion Report, EV Config, Auto-Claim & Material Receipts.
  4. **Finance Admin:** Claim & Receipt Audit, Per-Item Approval/Rejection, Authorised Deductions, Payment Proof.
- `[Visual: Diagram 4 kotak role terhubung ke 1 pusat "Job ID"]`

### Slide 4 — Daily Field Workflow (Same-Day Ready)
- **Alur Harian Installer di Lapangan:**
  1. **Assigned:** Admin menugaskan job → HP Installer berbunyi (Push Notification).
  2. **Check-In:** Installer tiba di lokasi → tekan **Check In** (tanggal & jam otomatis tercatat).
  3. **Site Inspection:** Catat supply (Single/Three Phase), voltase, TNB, grounding (opsional), + **Video Cable Routing (Wajib)**.
  4. **Same-Day Installation:** Jika tapak layak, langsung lanjut pemasangan tanpa menunggu jadwal kedua.
  5. **Completion & EV Config:** Input kuantitas aktual + Serial Number Wallbox + hasil tes pengecasan.
  6. **Auto-Claim:** 1 klik untuk generate klaim otomatis & kirim ke Finance.
- `[Visual: Screenshot layar Job Details + Site Inspection di HP]`

### Slide 5 — Engineering & Safety Standards (Site Inspection)
- **Kontrol Teknis yang Terstruktur:**
  - **Dynamic Electrical Form:** Kolom voltase otomatis menyesuaikan **Single Phase** vs **Three Phase**.
  - **TNB & Main Fuse Governance:** Opsi **`UNABLE TO VERIFY`** jika fuse tersegel/tidak bisa diakses — installer dilarang menebak atau memodifikasi aset TNB.
  - **Conditional Earthing:** Pemeriksaan grounding hanya diisi jika relevan di lokasi; membedakan *Earth Resistance* vs *Earth Continuity*.
  - **Mandatory Cable Routing Video:** Video rute kabel dari DB hingga lokasi Wallbox mengurangi kebutuhan kunjungan ulang.
- `[Visual: Screenshot form Site Inspection + Upload Video Progress]`

### Slide 6 — Professional Customer Inspection PDF
- **Transparan ke Customer, Aman untuk Perusahaan:**
  - Mendukung **English (Default)** dan **Bahasa Melayu** tanpa duplikasi data.
  - Menampilkan detail teknis lengkap: temuan listrik, rekomendasi TNB, rute kabel, estimasi panjang kabel, foto bukti, dan link/QR video.
  - **Zero Financial Leakage:** Upah installer, tarif klaim, mileage, dan biaya internal **tidak pernah muncul** di PDF customer.
- `[Visual: Screenshot 1 halaman PDF Customer Report dari Website]`

### Slide 7 — Completion Report & EV Charging Verification
- **Akuntabilitas Kualitas Pemasangan:**
  - **Actual vs. Estimate:** Klaim dihitung dari **kuantitas aktual** (*Completion Report*), bukan estimasi awal.
  - **Simple Wallbox Tracking:** Cukup 2 field wajib (*Supplied by Amtech EV / Externally Sourced* + *Serial Number*) untuk garansi.
  - **3-Layer Current Check:** Membedakan **Wallbox Configured Current (A)**, **Vehicle Selected Current (A)**, dan **Actual Measured Current (A)**.
- `[Visual: Screenshot halaman Completion & EV Config]`

### Slide 8 — Automatic Installer Claims & Mileage Fairness
- **Transparan, Cepat, & Anti-Human Error:**
  - **Tarif Standar & Custom Rate:** Basic Installation up to 5m (`RM250`), Extra Cable after 5m (`RM20/m`), Extra Hole (`RM30`), Hacking (`RM50/m`), Grounding 3 rods (`RM250`), Additional Rod (`RM30`), Enclosure (`RM50`).
  - **Immutable Rate Snapshot:** Perubahan tarif di masa depan tidak mengubah histori klaim lama.
  - **One-Way Road Mileage (`RM0.70/km`):** Dihitung dari rute jalan raya resmi (Base Location → Customer Address), satu arah saja, anti-duplikat.
  - **Material Purchase Claim:** Terpisah dari upah kerja; wajib menyertakan toko, alasan beli, & foto struk.
- `[Visual: Screenshot halaman Automatic Installer Claim di HP]`

### Slide 9 — Finance Governance & Payment Proof
- **Kontrol Keuangan Berlapis:**
  - Finance melihat rincian **Labour / Material / Mileage** secara terpisah.
  - **Per-Item Control:** Dapat menyetujui atau menolak item material satu per satu disertai alasan jelas.
  - **Authorised Deduction:** Potongan resmi tercatat rapi dan langsung memperbarui total tagihan.
  - **Payment Proof:** Upload bukti transfer + nomor referensi transaksi → status klaim berubah **Paid** dan langsung terlihat di HP Installer.
- `[Visual: Screenshot Finance Review & Upload Payment Proof di HP]`

### Slide 10 — Real-Time Warranty & After-Sales Alerts
- **Respon Cepat untuk Layanan Purna Jual:**
  - Customer mengisi form *Product Warranty Registration* atau *Call for Inspection* di website `amtechev.com`.
  - Email konfirmasi terkirim otomatis via SMTP + **Push Notification langsung masuk ke HP Master Admin & Installation Admin**.
  - Admin dapat meninjau struk/foto garansi dan mengubah status (**Verified / Scheduled / Resolved**) langsung dari HP.
- `[Visual: Screenshot Email Warranty + layar Warranty Detail di HP]`

### Slide 11 — Executive Dashboard for Owner / Master Admin
- **Kendali Bisnis di Genggaman:**
  - Filter periode cepat (**Today · Last 7 Days · This Month · All Time**).
  - **KPI Operasional:** Completed Jobs, Active/Pending Jobs, TNB Upgrades Needed, Pending Warranties.
  - **Financial Exposure:** Total Claims Volume, Outstanding Payable, Breakdown Labour vs Material vs Mileage, dan Total Paid.
  - **Installer Leaderboard & Audit Trail:** Pantau produktivitas tiap installer dan jejak aktivitas real-time.
- `[Visual: Screenshot tab Reports (Executive Overview) di HP Master Admin]`

### Slide 12 — Rollout & Next Steps
- **Rencana Implementasi:**
  1. Distribusi APK versi terbaru ke seluruh tim.
  2. Validasi Base Location & tarif khusus masing-masing installer oleh Master Admin.
  3. Uji coba 1 siklus penuh (*1 Full Job*) sebelum cut-off penuh sistem lama.
  4. Evaluasi mingguan melalui Executive Reports.

---

## BAGIAN 2: FULL BRIEFING SCRIPT (UNTUK DISAMPAIKAN KE TIM & INVESTOR)

### A. Briefing untuk Installer (Bahasa Santai & Praktis)
> *"Mulai hari ini, semua kerja lapangan kita pakai satu alur yang lebih cepat dan adil lewat aplikasi Amtech EV. Begitu dapat notifikasi job baru, sampai lokasi langsung tekan **Check In**. Isi **Site Inspection** sesuai kondisi asli—kalau Main Fuse TNB tidak bisa diakses, pilih saja **Unable to Verify**, jangan menebak. Jangan lupa rekam **1 video rute kabel** dari DB sampai titik Wallbox agar Admin paham kondisinya.*
>
> *Kalau lokasi aman, kalian bisa **langsung pasang di hari yang sama** tanpa perlu tunggu jadwal kedua. Setelah selesai, isi **Completion Report** dengan panjang kabel dan pekerjaan yang benar-benar terpasang, catat Serial Number Wallbox, dan isi hasil tes pengecasan.*
>
> *Enaknya sekarang, kalian **tidak perlu hitung manual lagi** untuk klaim. Tinggal tekan **Submit Auto-Claim**, semua hitungan upah dan mileage one-way (`RM0.70/km`) sudah otomatis muncul. Kalau ada beli barang tambahan di luar stok Amtech, tinggal tambahkan itemnya dan foto struknya. Status approval sampai bukti transfer dari Finance nanti bisa kalian pantau langsung di HP."*

### B. Briefing untuk Installation Admin (Ops)
> *"Tugas utama Ops adalah menjaga kualitas teknis sebelum dan sesudah pemasangan. Semua notifikasi **Site Inspection baru**, **Job siap verifikasi**, hingga **Warranty Registration / Inspection dari website** sekarang langsung masuk ke tab **Alerts** di HP.*
>
> *Saat review inspeksi, pastikan video rute kabel jelas dan rekomendasi TNB masuk akal. Jika ada yang kurang, gunakan **Request Revision** dengan catatan yang spesifik. Untuk customer, Anda bisa generate **Customer PDF** dalam Bahasa Inggris atau Bahasa Melayu di website—sistem sudah menjamin data keuangan internal tidak akan ikut tercetak di PDF."*

### C. Briefing untuk Finance Admin
> *"Di sistem baru ini, tanggung jawab teknis dan keuangan dipisah tegas. Anda tidak perlu mengubah data teknis lapangan; fokus Anda adalah memverifikasi klaim yang sudah otomatis terbentuk dari Completion Report.*
>
> *Di tab **Review**, Anda bisa melihat pemisahan **Labour**, **Material Purchase**, dan **One-Way Mileage**. Untuk item material yang dibeli installer, Anda bisa **Approve atau Reject per item** jika struk tidak valid, serta menambahkan **Authorised Deduction** bila ada potongan resmi. Setelah transfer dilakukan, upload **Payment Proof** dan nomor transaksi agar installer langsung menerima notifikasi **Paid**."*

### D. Briefing untuk Investor / Stakeholders
> *"Upgrade sistem Amtech EV ini mengubah operasional lapangan dari pencatatan manual menjadi **platform terukur yang siap scale-up**. Setiap pekerjaan terikat pada **satu Job ID permanen** dengan jejak audit lengkap (*audit trail*) dari check-in hingga pembayaran.*
>
> *Dari sisi kontrol biaya, perusahaan terlindungi oleh **3 mekanisme utama**: (1) klaim upah dikunci berdasarkan kuantitas aktual lapangan dengan **rate snapshot** yang tidak bisa dimanipulasi, (2) mileage dihitung otomatis satu arah via rute jalan raya resmi (`RM0.70/km`), dan (3) pemisahan ketat antara persetujuan teknis dan persetujuan finansial. Melalui **Executive Dashboard**, manajemen dapat memantau arus kas klaim terutang (*outstanding payable*), produktivitas installer, serta konversi garansi secara real-time."*

---

## BAGIAN 3: REKOMENDASI TOOL GRATIS (ANTI "AI SLOP" — PAKAI SCREENSHOT ASLI)

Agar presentasi terlihat seperti deck perusahaan teknologi kelas atas dan **tidak terlihat seperti gambar AI generik (*AI slop*)**, gunakan **screenshot asli** dari aplikasi HP dan Website Anda, lalu rapikan dengan tool gratis berikut:

| Kebutuhan | Nama Tool (Free Tier) | Cara Pakai Singkat |
| :--- | :--- | :--- |
| **1. Bungkus Screenshot HP biar Elegan** | **[Shots.so](https://shots.so)** / **[Previewed.app](https://previewed.app)** | Ambil screenshot asli dari HP Android Anda → upload ke Shots.so → pilih frame Android/iPhone minimalis + bayangan halus + background putih/hijau lembut (`#E6F2E9`). Hasilnya langsung terlihat profesional! |
| **2. Bikin Slide Cepat dari Markdown** | **[Gamma.app](https://gamma.app)** *(Gratis)* | Copy Bagian 1 dokumen ini → paste ke Gamma (*"Paste in text"*) → pilih tema Clean Corporate Green/White → ganti gambar placeholder dengan screenshot hasil Shots.so. |
| **3. Edit Desain Slide Manual / Custom** | **[Canva](https://www.canva.com)** *(Gratis)* atau **Google Slides** | Gunakan warna identitas Amtech EV: Hijau Utama `#1B6B3A`, Background `#F8FAF9`, Teks Gelap `#111827`. |
| **4. Bikin Flowchart & Diagram Arsitektur** | **[Excalidraw](https://excalidraw.com)** atau **[Mermaid Live](https://mermaid.live)** | Export diagram sebagai **SVG/PNG transparan** agar garis dan teksnya tajam saat diproyeksikan di layar meeting. |

### Checklist Screenshot Asli yang Perlu Anda Ambil (Total 7 Gambar)
1. **HP Master Admin:** Tab `Reports` (*Executive Overview* dengan KPI & Financial Summary).
2. **HP Installer:** Halaman `Job Details` (terlihat tombol *Check In*, *Site Inspection*, *Completion*, *Submit Auto-Claim*).
3. **HP Installer:** Form `Site Inspection` (bagian Phase / TNB *Unable to Verify*).
4. **HP Installer:** Halaman `Automatic Installer Claim` (rincian Labour + Mileage + Material).
5. **HP Finance:** Modal `Review Claim` + `Payment Proof`.
6. **HP Admin:** Tab `Alerts` / halaman `Warranty Registration Detail`.
7. **Website Admin:** 1 halaman preview **Customer Inspection PDF** (English/BM).
