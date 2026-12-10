# Amtech EV Mobile App — User Flowchart (Owner Guide)

Dokumen ini menjelaskan alur penggunaan aplikasi **Amtechev Installer** untuk 3 role utama (**Installation Admin**, **Installer**, dan **Finance Admin**) dari penugasan job hingga pembayaran selesai.

---

## 1. Ringkasan Role & Menu Utama di Mobile

| Role | Login & Auto-Route | Fungsi Utama di Mobile |
|---|---|---|
| **Installation Admin** | Tab **Operations** (`admin-assign`) & **Alerts** | Melihat daftar job, assign/reassign installer, kirim push notifikasi, cek foto bukti pemasangan, dan **Verify / Request Revision** job. |
| **Installer** | Tab **Home**, **Claims**, **Payments** | Terima push notifikasi job, lihat detail job & tracking maps, upload **Proof of Work**, submit claim 4 langkah, pantau status claim & lihat bukti bayar. |
| **Finance Admin** | Tab **Claim Review** (`admin-review`) & **Alerts** | Cek rincian claim & receipt, **Approve / Request Revision**, serta **Record Payment** + upload bukti transfer. |

---

## 2. Flowchart Alur Lengkap (End-to-End)

```mermaid
flowchart TD
    Start(["Buka Aplikasi Amtechev Installer"]) --> Login["Login dengan Email atau No. Telefon"]
    Login --> RoleCheck{"Cek Role Akun"}

    %% ================= INSTALLATION ADMIN: ASSIGN =================
    RoleCheck -->|"Installation Admin"| AdminOps["Buka Tab Operations"]
    AdminOps --> FilterPending["Pilih Job Status: Pending"]
    FilterPending --> AssignAction["Klik Assign Installer & Pilih Teknisi"]
    AssignAction --> PushAssign["Sistem Kirim Push FCM ke Installer"]

    %% ================= INSTALLER: KERJA & UPLOAD EVIDENCE =================
    RoleCheck -->|"Installer"| InstNotif["Terima Push Notifikasi Job Baru"]
    PushAssign --> InstNotif
    InstNotif --> JobDetail["Buka Job Details"]
    JobDetail --> TrackingMaps["Buka Tracking Maps & Tandai Arrived (Opsional)"]
    TrackingMaps --> UploadWork["Upload Proof of Work: Foto Instalasi (Camera/Gallery)"]
    JobDetail --> UploadWork

    %% ================= INSTALLATION ADMIN: VERIFY =================
    UploadWork --> AdminVerifyOpen["Installation Admin Buka Tab Operations"]
    AdminVerifyOpen --> CheckPhotos["Klik Verify Job & Periksa Foto Bukti"]
    CheckPhotos --> VerifyDecision{"Foto Lengkap & Sesuai?"}
    VerifyDecision -->|"Belum / Perlu Perbaikan"| ReqRevJob["Klik Request Revision + Catatan"]
    ReqRevJob --> PushRevJob["Push FCM Revisi ke Installer"]
    PushRevJob --> UploadWork
    VerifyDecision -->|"Sesuai (Minimal 1 Foto)"| VerifyJob["Klik Verify Job (Status: Verified)"]
    VerifyJob --> PushVerified["Push FCM Job Verified ke Installer"]

    %% ================= INSTALLER: SUBMIT CLAIM =================
    PushVerified --> StartClaim["Installer Buka Home -> Submit a New Claim"]
    StartClaim --> Step1["Step 1: Select Verified Job"]
    Step1 --> Step2["Step 2: Claim Details & Lalamove Transport Rate"]
    Step2 --> Step3["Step 3: Photos & Material Receipts"]
    Step3 --> Step4["Step 4: Review & Submit Claim"]
    Step4 --> ClaimSubmitted["Status Claim: Submitted / Under Review"]

    %% ================= FINANCE ADMIN: REVIEW & PAY =================
    RoleCheck -->|"Finance Admin"| FinReview["Buka Tab Claim Review"]
    ClaimSubmitted --> FinReview
    FinReview --> InspectClaim["Klik Inspect Details: Cek Item, Foto & Receipt"]
    InspectClaim --> FinDecision{"Claim Valid?"}
    FinDecision -->|"Tidak / Receipt Kurang Jelas"| RejectClaim["Klik Request Revision + Alasan"]
    RejectClaim --> PushRejected["Push FCM Action Required ke Installer"]
    FinDecision -->|"Valid"| ApproveClaim["Klik Approve & Notify"]
    ApproveClaim --> PushApproved["Push FCM Claim Approved ke Installer"]

    PushApproved --> RecordPay["Finance Klik Record Payment"]
    RecordPay --> UploadTransfer["Input Payment Reference + Foto Bukti Transfer"]
    UploadTransfer --> ConfirmPaid["Klik Confirm & Mark Paid"]
    ConfirmPaid --> PushPaid["Push FCM Payment Received ke Installer"]

    %% ================= INSTALLER: PAYMENT HISTORY =================
    PushPaid --> InstPayment["Installer Buka Tab Payments"]
    InstPayment --> ViewProof["Klik View Payment Proof untuk Lihat Bukti Transfer"]
    ViewProof --> Done(["Selesai (Status: Paid)"])
```

---

## 3. Panduan Singkat Langkah Per Role

### A. Installation Admin (`ops@amtechev.com`)
1. Login di aplikasi mobile → otomatis masuk ke tab **Operations**.
2. Filter **Pending** → pilih job → klik **Assign Installer** → pilih teknisi → klik **Assign & Send Push**.
3. Setelah installer upload foto pemasangan, cek tab **Alerts** atau tab **Operations** → klik **Verify Job**.
4. Periksa foto hasil kerja:
   - Jika sudah sesuai → klik **Verify Job** (job langsung siap di-claim oleh installer).
   - Jika kurang sesuai → klik **Request Revision** dan tulis instruksi perbaikan.

### B. Installer (`installer@amtechev.com`)
1. Terima notifikasi **New Job Assigned** → buka **Job Details**.
2. Gunakan **Open Tracking Maps** untuk navigasi dan menandai status tiba di lokasi (*Arrived*).
3. Di halaman **Job Details**, upload minimal 1 foto pemasangan pada bagian **Proof of work (Installation photos)** lewat **Camera** atau **Gallery**.
4. Setelah Installation Admin melakukan verifikasi (**Job Verified**), buka tab **Home** → **Submit a new claim**:
   - **Step 1:** Pilih job yang sudah **Verified**.
   - **Step 2:** Isi detail biaya (Basic RM250 otomatis, transport bisa pakai estimasi **Lalamove Rate**, material, dan extra work).
   - **Step 3:** Lengkapi foto kerja & struk pembelian material (*receipt*).
   - **Step 4:** Periksa ringkasan dan klik **Submit claim**.
5. Pantau progres di tab **Claims** dan lihat bukti transfer di tab **Payments → View payment proof** setelah dibayar Finance.

### C. Finance Admin (`finance@amtechev.com`)
1. Login di aplikasi mobile → otomatis masuk ke tab **Claim Review**.
2. Pilih claim berstatus **Submitted / Under Review** → klik **Inspect Details** untuk cek rincian biaya, foto instalasi, dan struk material.
3. Klik **Approve & Notify** (atau **Request Revision** jika ada data yang harus diperbaiki).
4. Untuk claim berstatus **Approved**, klik **Record Payment** → masukkan nomor referensi transfer dan lampirkan foto bukti transfer → klik **Confirm & Mark Paid**.
