# Implementation Plan: Amtech EV — Simple Installer Claim App (v2.0)

Dokumen perencanaan ini memetakan desain pada [mockup](file:///home/hasanarofid/Documents/hasanarofid/amtechev.com/sistem/mockup/index.html) ke integrasi **API di `website/amtechev.com` (Laravel 12 + Sanctum)** dan **aplikasi mobile/PWA di `amtechevmobile` (Expo 54 + React Native Web)** sesuai Development Brief v2.0.

---

## 1. Audit Kondisi Saat Ini (Existing Codebase)

### Backend (`website/amtechev.com`)
Sebagian besar fondasi database, role, dan portal admin **sudah tersedia**:
- **Models & Tabel**:
  - `users` (dengan role `installer`, `installation_admin`, `finance_admin`, `admin`)
  - `installer_profiles` (`InstallerProfile`)
  - `installation_confirmations` (`InstallationConfirmation` + status operasional)
  - `installation_assignments` (`InstallationAssignment`)
  - `installation_evidences` (`InstallationEvidence`)
  - `claim_rates` (`ClaimRate` — dikelola Super Admin via `Admin\ClaimRateController`)
  - `installer_claims` (`InstallerClaim`), `installer_claim_items` (`InstallerClaimItem`), `claim_status_logs` (`ClaimStatusLog`), `claim_payment_batches` (`ClaimPaymentBatch`)
- **Web Controllers yang sudah ada**:
  - `Admin\InstallationConfirmationController` (assign installer & verifikasi kerja)
  - `Admin\FinanceClaimController` (review, deduction, approve/reject, pay individual, batch payment, CSV export)
  - `Admin\ClaimRateController` (konfigurasi tarif oleh Super Admin)
  - `Installer\InstallerPortalController` (portal web Blade `/installer/*`)
- **Gap Utama di Backend**:
  - `routes/api.php` baru memiliki endpoint `affiliate` dan `v1/agent`. **Belum ada REST API `/api/v1/installer/*`** untuk dikonsumsi oleh `amtechevmobile` / PWA.
  - Login di mockup menggunakan **Phone Number + Password** (`012 345 6789`), sedangkan auth API saat ini masih berbasis email.

### Mobile (`amtechevmobile`)
- Menggunakan **Expo ~54.0.33** (`expo-router`, `react-native-web`, `axios`, `@react-native-async-storage/async-storage`).
- Saat ini `src/services/api.js` masih terhubung ke endpoint `/affiliate/*`.
- Mendukung build native (Android/iOS) sekaligus static web (`expo export --platform web` -> `dist/`), sehingga bisa dijadikan **Mobile App sekaligus PWA**.

---

## 2. Arsitektur & Mapping Mockup → API → Mobile

### Pemetaan 8 Screen Mockup
1. **01 · Login** (`Phone number` + `Password`) → `POST /api/v1/installer/auth/login`
2. **02 · Home** (Sapaan, CTA *Submit a new claim*, shortcut *Claim history*, *Payment history*, banner jumlah job verified) → `GET /api/v1/installer/home`
3. **03 · Select Job** (Step 1/4: daftar job `verified` yang ditugaskan & belum diklaim) → `GET /api/v1/installer/jobs/claimable`
4. **04 · Claim Details** (Step 2/4: Basic RM250, Transport, Material Purchase, 6 item Add-on dengan stepper `−`/`+`, kalkulasi otomatis) → `GET /api/v1/installer/claim-rates`
5. **05 · Photos & Receipts** (Step 3/4: upload foto pemasangan & resit pembelian bahan via kamera/galeri) → `POST /api/v1/installer/jobs/{confirmation}/evidences` & `DELETE /api/v1/installer/evidences/{evidence}`
6. **06 · Review Claim** (Step 4/4: ringkasan job, rincian biaya, lampiran, konfirmasi submit) → `POST /api/v1/installer/jobs/{confirmation}/claims`
7. **07 · Claim History** (Filter bulan, banner sukses, kartu status *Under review / Approved / Paid / Action required*, timeline 3 tahap, aksi *Update claim*) → `GET /api/v1/installer/claims?month=YYYY-MM` & `PUT /api/v1/installer/claims/{claim}`
8. **08 · Payment History** (Kartu total diterima per bulan, filter bulan, daftar bayaran, modal/preview bukti bayaran) → `GET /api/v1/installer/payments?month=YYYY-MM` & `GET /api/v1/installer/claims/{claim}/payment-proof`

---

## 3. Rencana Pengembangan Bertahap (Phased Plan)

### Phase 1: Installer API Auth & Job Assignment (`website/amtechev.com`)
- Buat `app/Http/Controllers/Api/Installer/InstallerAuthController.php`:
  - Login menggunakan `phone` (normalisasi format `012...` / `+6012...`) + `password`, validasi role `installer`, return Sanctum Bearer Token + profil installer.
  - Endpoint `GET /api/v1/installer/profile` & `POST /api/v1/installer/auth/logout`.
- Buat `app/Http/Controllers/Api/Installer/InstallerJobController.php`:
  - `home()`: ringkasan nama installer & jumlah job `verified` yang siap diklaim (`ready_to_claim_count`).
  - `claimable()`: daftar `installation_confirmations` yang di-assign ke installer terkait, berstatus `verified`, dan belum memiliki `installer_claims` (mencegah klaim ganda).

### Phase 2: Claim Submission, Rates & Evidence Upload API
- Buat `app/Http/Controllers/Api/Installer/InstallerClaimController.php`:
  - `rates()`: ambil `claim_rates` aktif (`admin_only = false`, urut `sort_order`) agar seluruh tarif mengikuti konfigurasi Super Admin.
  - `uploadEvidence()` & `deleteEvidence()`: validasi MIME (`jpg, jpeg, png, pdf`, maks 10 MB), simpan di private/protected storage, catat di `installation_evidences` dengan tipe `work_photo` atau `material_receipt`.
  - `store()`: validasi kepemilikan assignment & status `verified`, cegah duplikasi klaim per `(installation_confirmation_id, installer_id)`, hitung ulang seluruh item & total di server (`InstallerClaim::recalculateTotals()`), catat audit trail di `claim_status_logs`.
  - `update()`: izinkan installer memperbarui resit/detail saat klaim berstatus `revision_required` / `action_required`.

### Phase 3: Claim History & Payment History API
- Tambahkan di `InstallerClaimController` (atau `InstallerPaymentController`):
  - `index(Request $request)`: daftar klaim dengan filter `month=YYYY-MM`, status badge, alasan penolakan/revisi, dan riwayat `statusLogs`.
  - `payments(Request $request)`: daftar klaim berstatus `paid` per bulan, agregasi `total_received`, `count`, `payment_reference`, metode transfer, dan endpoint aman untuk melihat/unduh `payment_proof_path`.
- Daftarkan seluruh route di `routes/api.php` di bawah prefix `v1/installer` dengan middleware `auth:sanctum` + role check `installer`.

### Phase 4: Implementasi UI Mobile & PWA (`amtechevmobile`)
- **Design System & Bahasa Malaysia**:
  - Terapkan palet warna dari mockup (`#f4f8f6`, `#217548`, `#e6f2e9`, `#142f40`, `#566a72`), font besar & mudah dibaca, tombol minimal tinggi `56px`, serta copywriting Bahasa Malaysia yang ringkas dan jelas (dengan opsi fallback EN jika perlu).
- **Integrasi API**:
  - Perbarui `amtechevmobile/src/services/api.js` dengan `installerAuthService`, `installerJobService`, `installerClaimService`, dan `installerPaymentService` mengarah ke `/api/v1/installer/*`.
- **8 Screen Utama**:
  - Implementasikan 8 screen sesuai alur mockup menggunakan `expo-router` / React Native components.
  - Gunakan `expo-image-picker` (atau `<input type="file" accept="image/*" capture="environment">` pada web/PWA) untuk ambil foto langsung dari kamera HP atau galeri.
  - Kalkulasi total klaim secara real-time di Step 2 (`Claim Details`) sebelum dikirim ke server.
- **Konfigurasi PWA**:
  - Lengkapi `app.json` (`web.name`, `web.shortName`, `web.themeColor: "#217548"`, `web.backgroundColor: "#f4f8f6"`, `web.display: "standalone"`), ikon PWA, dan service worker agar bisa di-install ke Home Screen Android & iOS melalui browser.

### Phase 5: Pengujian End-to-End, Keamanan & Deployment
- **Feature Tests (Laravel PHPUnit)**:
  - Test login phone+password, proteksi role non-installer, pencegahan klaim duplikat, validasi upload file, kalkulasi total server-side, dan akses bukti bayaran.
- **Uji Alur Penuh (E2E)**:
  - Installation Admin assign & verify job → Installer login di `amtechevmobile` → Pilih job → Isi klaim → Upload foto & resit → Submit → Finance Admin review, tambah deduction (jika ada), approve & record payment → Installer cek status *Paid* & bukti bayaran di *Payment History*.
- **Build & Deploy**:
  - `npx expo export --platform web` di `amtechevmobile` dan hubungkan outputnya ke `website/amtechev.com/public/mobile` (atau route PWA khusus).

---

## 4. Kriteria Selesai (Definition of Done)
- Seluruh 8 screen pada [mockup](file:///home/hasanarofid/Documents/hasanarofid/amtechev.com/sistem/mockup/index.html) berfungsi penuh menggunakan data real dari `website/amtechev.com`.
- Installer dapat menyelesaikan pengajuan klaim dari login hingga submit dalam 4 langkah tanpa mengetik data pelanggan secara manual.
- Super Admin dapat mengubah tarif di `claim_rates` dan perubahan langsung tercermin di aplikasi mobile/PWA.
- Semua perubahan status klaim dan pembayaran tercatat di `claim_status_logs`.
