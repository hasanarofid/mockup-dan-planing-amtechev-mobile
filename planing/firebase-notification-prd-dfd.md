# PRD & DFD: Firebase Push Notification & Role-Based Flow (Amtech EV)

Dokumen ini merancang alur **Firebase Cloud Messaging (FCM)** untuk aplikasi **Amtech EV Installer & Admin** (`amtechevmobile` + `website/amtechev.com`), termasuk jawaban atas alur *Installation Confirmation* → *Push Notification Pop-up* → *Penerimaan Job oleh Installer*.

---

## 1. Product Requirements Document (PRD)

### 1.1 Tujuan
- Memberikan notifikasi real-time kepada **Installer** saat ada job baru dari `installation_confirmations`, perubahan status klaim, atau pembayaran masuk.
- Memberikan notifikasi real-time kepada **Admin (Installation & Finance)** saat installer menerima job, mengunggah bukti, atau mengirim klaim baru.
- Memastikan installer (termasuk teknisi senior) cukup **mengetuk pop-up notifikasi** untuk langsung melihat dan menerima job tanpa harus mencari menu secara manual.

### 1.2 Jawaban Alur: *Installation Confirmation → Pop-up → Terima Job*
> *"Bila installation confirmation, adakah installer akan terima job daripada pop-up tu?"*

**Ya.** Alurnya dirancang sebagai berikut:
1. **Installation Admin** mengonfirmasi dan menugaskan job (`installation_confirmations` → `installation_assignments`).
2. **Laravel Backend** langsung mengirim **Firebase Push Notification** ke perangkat installer terkait.
3. **Pop-up Notifikasi** muncul di HP installer (baik saat layar terkunci, di luar aplikasi, maupun banner di dalam aplikasi).
4. Installer **mengetuk pop-up** → aplikasi langsung membuka **Detail Job / Konfirmasi Terima Job** (deep link ke `jobId`), sehingga installer bisa langsung menekan **Accept Job / Terima Kerja** atau langsung lanjut ke alur klaim setelah pemasangan selesai.

### 1.3 Daftar Event Notifikasi (FCM)

| Event | Pengirim | Penerima | Judul & Isi Singkat | Aksi saat Pop-up Diketuk |
|---|---|---|---|---|
| `job.assigned` | Installation Admin | Installer | **New Job Assigned (#EV-0249)** — Lokasi & tanggal pemasangan | Buka detail job + tombol **Accept Job** |
| `job.verified` | Installation Admin | Installer | **Job Verified (#EV-0248)** — Siap untuk ajukan klaim | Buka **03 · Select Job** |
| `claim.submitted` | Installer | Finance Admin | **New Claim (#CLM-0268)** — RM440.00 menunggu review | Buka **11 · Admin Claim Review** |
| `claim.action_required` | Finance Admin | Installer | **Action Required (#EV-0237)** — Resit kurang jelas | Buka **05 · Photos & Receipts** |
| `claim.approved` | Finance Admin | Installer | **Claim Approved (#EV-0246)** — Menunggu pembayaran | Buka **07 · Claim History** |
| `payment.paid` | Finance Admin | Installer | **Payment Received (RM500.00)** — Ref: PAY-0614-012 | Buka **08 · Payment History** |

---

## 2. Data Flow Diagram (DFD)

### 2.1 DFD Level 0 — Arsitektur Sistem Notifikasi
```mermaid
flowchart LR
    Admin["Installation / Finance Admin"] -->|Assign Job / Review Claim| Laravel["Laravel API (website/amtechev.com)"]
    Installer["Installer (amtechevmobile)"] -->|Register FCM Token / Accept Job / Submit Claim| Laravel
    Laravel -->|Simpan Log & Status| DB[("MySQL Database")]
    Laravel -->|FCM HTTP v1 API| Firebase["Firebase Cloud Messaging (FCM)"]
    Firebase -->|Push Pop-up Notification| Installer
    Firebase -->|Push Pop-up Notification| Admin
```

### 2.2 Sequence Flow — *Installation Confirmation Pop-up*
```mermaid
sequenceDiagram
    participant A as Installation Admin
    participant L as Laravel Backend
    participant F as Firebase (FCM)
    participant M as Mobile App (Installer)

    A->>L: Assign Installer pada Installation Confirmation
    L->>L: Simpan installation_assignments & notification_logs
    L->>F: Kirim FCM (type: job.assigned, confirmation_id)
    F-->>M: Tampilkan Pop-up Notifikasi di HP Installer
    Note over M: Installer ketuk pop-up notifikasi
    M->>L: GET /api/v1/installer/jobs/{id}
    L-->>M: Data pelanggan & lokasi otomatis
    M->>L: POST /api/v1/installer/jobs/{id}/accept
    L-->>M: Status job berubah ke Accepted / In Progress
```

---

## 3. Rencana Pengembangan (Belum Di-coding)

### 3.1 Backend (`website/amtechev.com` — Laravel 12)
1. **Database Migration**:
   - Tabel `device_tokens`: `id`, `user_id` (FK `users`), `fcm_token` (string, unique), `platform` (`android|ios|web`), `last_used_at`, `timestamps`.
   - Tabel `notification_logs`: `id`, `user_id`, `type`, `title`, `body`, `data` (JSON), `read_at`, `sent_at`, `timestamps`.
2. **Service & Job**:
   - `App\Services\FcmNotificationService` menggunakan **FCM HTTP v1 API** (Service Account JSON di `storage/app/firebase/`).
   - Queue Job `SendFcmNotificationJob` agar pengiriman notifikasi tidak memperlambat response API.
3. **API Endpoints (`/api/v1/installer/*` & `/api/v1/admin/*`)**:
   - `POST /api/v1/device-tokens` — simpan/refresh FCM token setelah login.
   - `DELETE /api/v1/device-tokens` — hapus token saat logout.
   - `GET /api/v1/notifications` — daftar notifikasi in-app.
   - `POST /api/v1/notifications/{id}/read` — tandai sudah dibaca.
   - `POST /api/v1/installer/jobs/{confirmation}/accept` — konfirmasi terima job dari pop-up.

### 3.2 Mobile (`amtechevmobile` — Expo 54 / React Native)
1. **Package**: `expo-notifications`, `expo-device`, `expo-constants` (untuk FCM token & listener).
2. **Token Registration**:
   - Setelah login sukses (`LoginScreen`), minta izin notifikasi → ambil token → kirim ke `POST /api/v1/device-tokens`.
3. **Notification Handlers**:
   - **Foreground**: tampilkan in-app banner pop-up di atas layar.
   - **Background / Killed (Tap)**: baca `response.notification.request.content.data` (`screen`, `confirmation_id`) → arahkan via `router.push(...)` ke detail job / klaim / pembayaran.
4. **Role-Based Navigation**:
   - Role `installer`: Tab `Home`, `Claims`, `Payments` + `Notifications`.
   - Role `admin` / `installation_admin` / `finance_admin`: Tab `Assign Jobs`, `Claim Review`.
