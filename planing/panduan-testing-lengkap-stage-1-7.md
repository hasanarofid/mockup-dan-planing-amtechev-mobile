# Panduan Testing Lengkap Amtech EV (Stage 1 – Stage 7)

Dokumen ini adalah panduan **End-to-End (E2E) Testing** berbahasa Indonesia untuk menguji seluruh pembaruan sistem Amtech EV (**Website Laravel + Aplikasi Mobile Android**) menggunakan **1 unit HP Android** dengan cara berganti akun antar-role (`Master Admin`, `Installation Admin`, `Installer`, dan `Finance Admin`).

> **Catatan Penting Single-Device Testing (1 HP untuk Semua Role):**
> 1. **Selalu Logout lewat tombol `Log out` di halaman Profile** sebelum pindah ke akun lain. Sistem sekarang otomatis:
>    - Menghapus `fcm_token` HP tersebut dari akun lama di server (`POST /v1/installer/auth/logout`), sehingga notifikasi akun lama **tidak nyasar** ke akun baru.
>    - Membersihkan seluruh notifikasi di tray Android & badge counter.
>    - Menghapus seluruh `AsyncStorage` cache lokal.
> 2. Saat login dengan akun baru, aplikasi otomatis mendaftarkan ulang `fcm_token` HP ke akun yang baru login.
> 3. Jika ingin membersihkan cache lokal tanpa logout, buka **Profile → Clear App Cache & Notifications**.

---

## Akun Testing & Akses

| Role | Email Login | Password | Akses Utama |
| :--- | :--- | :--- | :--- |
| **Master Admin** | `admin@amtechev.com` | *(password production)* / `AUTH_MASTER_PASSWORD` | Website & Mobile (`Operations`, `Alerts`, Rate, Base Location, Reports) |
| **Installation Admin** | `ops@amtechev.com` | `Amtech2026!` | Mobile (`Operations`, `Alerts`) & Website |
| **Installer** | `installer@amtechev.com` | `Amtech2026!` | Mobile (`Overview`, `Jobs`, `Claims`, `Maps`) |
| **Finance Admin** | `finance@amtechev.com` | `AUTH_MASTER_PASSWORD` (di `.env` server) | Mobile (`Finance Review`) & Website |

---

## Persiapan Awal (Build APK Terbaru)

Sebelum testing di HP Android, pastikan APK sudah di-build ulang agar perubahan Stage 5–7 masuk ke aplikasi:

```bash
cd /home/hasanarofid/Documents/hasanarofid/amtechev.com/sistem/amtechevmobile
npx expo prebuild --platform android --clean
cd android
./gradlew assembleRelease --no-daemon --max-workers=2
```
File APK hasil build: `amtechevmobile/android/app/build/outputs/apk/release/app-release.apk`.

---

## Skenario Testing Berurutan (Stage 1 – Stage 7)

### Stage 1: Database, Auth & Multi-Role Routing
1. **Website Admin (`https://amtechev.com/admin/installation-confirmations`)**:
   - Pastikan seluruh data job lama tampil normal tanpa error 500.
2. **Mobile — Test 4 Role Login**:
   - Login sebagai `ops@amtechev.com` → masuk ke tab **Operations** (`admin-assign`) & **Alerts** (`admin-alerts`).
   - Buka **Profile → Log out**, lalu login sebagai `finance@amtechev.com` → masuk ke tab **Finance Review** (`admin-review`).
   - Buka **Profile → Log out**, lalu login sebagai `installer@amtechev.com` → masuk ke tab **Overview / Jobs / Claims / Maps**.
3. **Verifikasi Single-Device Push**:
   - Pastikan setelah pindah dari `ops` ke `installer`, ketika ada klaim baru, hanya akun yang aktif saat itu yang menerima push notifikasi di HP (tidak double notif dari role sebelumnya).

---

### Stage 2: Job Assignment, Check-In & Site Inspection
1. **Assign Job (Website / Mobile `ops@amtechev.com`)**:
   - Pilih 1 job berstatus `Pending Assignment` (contoh: `#AMTECH-...`), tugaskan ke **Ahmad Razak** (`installer@amtechev.com`).
   - *Hasil yang diharapkan:* HP Installer menerima push notification **New Job Assigned**.
2. **Installer Check-In (`installer@amtechev.com`)**:
   - Buka job tersebut → tekan **Check In** → muncul modal tengah **Check-In Recorded**.
   - Tanggal & jam ketibaan otomatis tersimpan, status job berubah menjadi `In Progress`.
   - Test **Update Status** (misal ke `Pending` / `Postponed` dengan modal tengah + alasan, lalu kembalikan ke `In Progress`).
3. **Site Inspection Form**:
   - Tekan **Open Site Inspection Form**.
   - Pilih **Single Phase** atau **Three Phase** → pastikan kolom voltase menyesuaikan pilihan phase.
   - Cek bagian **TNB & Main Fuse** → coba centang **Unable to Verify** jika fuse tidak dapat diakses.
   - Cek bagian **Earthing / Grounding** → pastikan bersifat **opsional/kondisional** (tidak memblokir submit jika tidak diisi).
   - Upload minimal 1 foto inspeksi & **1 Video Cable Routing (Wajib)** → pastikan progress bar upload berjalan dan bisa di-preview.
   - Tekan **Submit Site Inspection** → notif masuk ke `ops@amtechev.com` / `admin@amtechev.com`.

---

### Stage 3: Admin Review Inspection & Customer PDF (English / Bahasa Melayu)
1. **Review di Mobile (`ops@amtechev.com` / `admin@amtechev.com`)**:
   - Buka tab **Alerts** atau **Operations** → tap job yang baru disubmit Site Inspection-nya.
   - Tap foto bukti → pastikan gambar bisa dibuka di modal **full preview** (tidak terpotong/mati klik).
   - Test tombol **Approve Insp.** (atau **Insp. Revision** dengan catatan revisi di modal tengah).
2. **Customer PDF di mobile (Operations atau Alerts → Job Detail → Site Inspection)**:
   - Saat masih draft, tombol report tidak tersedia. Setelah submit, tekan **Customer PDF Report** dan pastikan preview bertanda internal, tanpa tombol unduh atau share.
   - Setelah **Approve Insp.**, buka report lagi. English dipilih secara default; ganti ke **Bahasa Melayu** dan pastikan judul serta label berubah. Teks input installer tetap dalam bahasa aslinya.
   - Di Android, tekan **Download PDF**, pilih folder yang diizinkan Android, lalu buka file. Tekan **Share PDF** dan pastikan yang terlampir file `.pdf`, bukan tautan login. Di iOS, gunakan **Save or Share PDF**.
   - Pastikan foto inspection tampil dan tidak ada data finansial internal, catatan review internal, atau URL routing video. PDF tidak dikirim otomatis.
3. **Customer PDF (Website `https://amtechev.com/admin/installation-confirmations/{id}`)**:
   - Buka halaman detail job di website.
   - Pilih bahasa PDF: **English (Default)** → Download/Preview PDF.
   - Pilih bahasa PDF: **Bahasa Melayu** → Download/Preview PDF.
   - *Validasi:* Pastikan tidak ada informasi keuangan internal (upah installer, rate klaim, mileage, harga modal bahan) yang bocor ke dalam PDF customer.

---

### Stage 4: Installation Completion Report, Testing & EV Charging Configuration
1. **Login sebagai `installer@amtechev.com`** di HP:
   - Buka Job Details yang sama → tekan **Open Completion & EV Config**.
   - Isi **Actual Installation Quantities** (misal `Actual Cable Length: 12 m`, `Extra Holes: 2`, `Hacking: 1.5 m`, `Enclosure Box: 1`).
   - Isi **Wallbox Source** (`Supplied by Amtech EV` / `Externally Sourced`) & **Wallbox Serial Number**.
   - Isi **Testing & Commissioning** (`Passed` / `Failed` / `Not Tested`).
   - Isi **EV Charging Configuration** (pastikan 3 nilai terpisah tersimpan: `Wallbox Configured Current (A)`, `Vehicle Selected Current (A)`, dan `Actual Measured Charging Current (A)`).
   - Upload foto bukti instalasi (Before/After/Wallbox Serial) → tekan **Save Completion Report**.
2. **Verifikasi Pekerjaan oleh Installation Admin (`ops@amtechev.com`)**:
   - Login `ops@amtechev.com` → buka job → periksa Completion Report & foto → tekan **Verify Job**.

---

### Stage 5: Automatic Installer Claims, Rate Management & One-Way Mileage
1. **Master Admin Setup di Website (`admin@amtechev.com`)**:
   - Atur **Base Location** installer (alamat + koordinat) agar jarak one-way (`RM0.70/km`) dapat dihitung otomatis dari rute jalan raya.
   - (Opsional) Uji **Installer Rate Management** dengan membuat tarif khusus (override) untuk 1 installer, lalu pastikan claim menggunakan tarif override tersebut dan menyimpan `rate_snapshot_json`.
2. **Submit Auto-Claim di Mobile (`installer@amtechev.com`)**:
   - Buka Job Details → tekan **Submit Auto-Claim**.
   - *Validasi:*
     - **Basic Installation (up to 5m):** otomatis `RM250.00`.
     - **Extra Cable:** jika actual `12m`, otomatis dihitung `12 - 5 = 7m × RM20 = RM140.00` (bukan dari estimasi Site Inspection!).
     - **One-Way Mileage:** otomatis menampilkan `distance_km × RM0.70`.
   - Test **Add Material Purchase**: tambah 1 item (nama barang, toko, qty, harga satuan, alasan, dan upload foto struk dari Kamera/Galeri).
   - Tekan **Submit Automatic Claim**.
   - Coba buka **Submit Auto-Claim** lagi pada job yang sama → harus muncul banner **already claimed** dan tombol submit terkunci (anti-duplicate claim).

---

### Stage 6: Finance Review, Per-Item Reject, Deduction & Payment Proof
1. **Login sebagai `finance@amtechev.com`** di HP:
   - Buka tab **Finance Review** → tap klaim yang baru masuk.
   - Periksa ringkasan **Labour / Material / Mileage**.
   - Uji **Per-Item Review** pada item Material: klik ikon **Reject (X)** pada salah satu item material → isi alasan di modal tengah → pastikan total klaim otomatis berkurang.
   - Uji **+ Add Deduction**: masukkan keterangan & nominal potongan resmi (misal `RM10.00`) → pastikan `total_amount` klaim langsung ter-update.
   - Tekan **Approve & Notify** → status klaim menjadi `Approved`, dan installer mendapat notifikasi.
2. **Record Payment**:
   - Pada klaim berstatus `Approved`, tekan **Record Payment** → isi referensi transaksi (misal `TXN-20261221-01`) + upload foto bukti transfer → tekan **Confirm & Mark Paid**.
3. **Verifikasi di Akun Installer (`installer@amtechev.com`)**:
   - Logout `finance` → login `installer@amtechev.com` → buka tab **Claims** → pastikan status klaim berubah menjadi **Paid**, potongan/item reject terlihat jelas alasannya, dan bukti transfer bisa dibuka.

---

### Stage 7: Reports, Audit Logs & Regression Checklist
1. **Backend Automated Test Suite** (jalankan via SSH di server atau lokal):
   ```bash
   php artisan test --filter="Stage1|Stage2|Stage3|Stage4|Stage5And6"
   ```
   Pastikan seluruh test (9 test, 59 assertions) berstatus **PASS**.
2. **Mobile Unit Test & Lint**:
   ```bash
   cd amtechevmobile
   npm test && npm run lint
   ```
   Pastikan 11/11 unit test **PASS** dan **0 ESLint errors**.
3. **Website Reports (`GET /api/v1/admin/reports` & Dashboard Admin)**:
   - Cek total instalasi selesai, total klaim labour/material/mileage, serta **Job Audit Logs** yang mencatat jejak lengkap dari Check-in → Site Inspection → Completion → Auto-Claim → Finance Approval → Payment.

---

### Bonus / Tambahan: Testing Notifikasi Mobile Warranty (`Master Admin` & `Installation Admin`)
1. **Login di HP sebagai `admin@amtechev.com` atau `ops@amtechev.com`** (pastikan sudah logout dari akun lain terlebih dahulu).
2. **Submit Form Warranty di Website (`https://amtechev.com`)**:
   - Buka halaman **Product Warranty Registration** (atau **Call for Inspection**) sebagai customer dan submit form beserta upload struk/foto.
   - *Hasil yang diharapkan:*
     - Email konfirmasi terkirim via SMTP Brevo (`hello@amtechev.com`).
     - HP yang login sebagai `admin` / `ops` langsung menerima push notification **New Warranty Registration** (atau **New Warranty Inspection Request**).
3. **Verifikasi via Tab `Alerts` Mobile**:
   - Tap push banner atau buka tab **Alerts** → tap item ber-badge **`WARRANTY REG`** atau **`WARRANTY INSP`**.
   - Periksa detail customer, model charger, serial number, dan preview foto/PDF struk.
   - Pilih status baru (misal `Verified` / `Scheduled`), isi catatan opsional, lalu tekan **Save & Notify Customer** → status ter-update dan email notifikasi status otomatis terkirim ke customer.
