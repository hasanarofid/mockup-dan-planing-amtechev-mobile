# Panduan Generate Keystore & Build AAB (Google Play Store) — Amtechev Installer

Panduan step-by-step ini dibuat agar Anda bisa men-generate **Upload Keystore** dan membangun file **Android App Bundle (`.aab`)** secara mandiri melalui CLI untuk diupload ke **Google Play Console**.

---

## 1. Prasyarat Sebelum Build

Pastikan environment lokal Anda sudah siap:
1. **Node.js v22+** (`nvm use 22`)
2. **Java JDK 17** (`java -version`)
3. **Android SDK** (`ANDROID_HOME` sudah tersetting)
4. File **`amtechevmobile/.env`** sudah mengarah ke production HTTPS:
   ```env
   EXPO_PUBLIC_API_URL=https://amtechev.com/api
   ```
5. File **`amtechevmobile/google-services.json`** sudah ada di root folder `amtechevmobile/`.

---

## 2. Step 1 — Generate Upload Keystore (`.keystore`)

> **PENTING:** Keystore adalah kunci utama aplikasi Anda di Google Play Store. Simpan file `.keystore` dan password-nya di tempat aman (password manager / backup terenkripsi). **JANGAN pernah commit file `.keystore` atau `keystore.properties` ke GitHub.**

Masuk ke folder `amtechevmobile/android/app`:

```bash
cd /home/hasanarofid/Documents/hasanarofid/amtechev.com/sistem/amtechevmobile/android/app
```

Jalankan perintah `keytool` berikut untuk membuat upload key:

```bash
keytool -genkeypair -v \
  -storetype PKCS12 \
  -keystore amtechev-upload-key.keystore \
  -alias amtechev-key \
  -keyalg RSA \
  -keysize 2048 \
  -validity 10000
```

Isi pertanyaan yang muncul di terminal:
- **Enter keystore password:** *(buat password yang kuat, catat baik-baik)*
- **Re-enter new password:** *(ulangi password)*
- **First and last name (CN):** `Amtech EV`
- **Organizational Unit (OU):** `Mobile Engineering`
- **Organization (O):** `Amtech EV Sdn Bhd`
- **City or Locality (L):** `Petaling Jaya`
- **State or Province (ST):** `Selangor`
- **Two-letter country code (C):** `MY`
- **Is CN=Amtech EV ... correct?:** ketik `yes`

---

## 3. Step 2 — Buat File `android/keystore.properties`

`android/app/build.gradle` sudah dikonfigurasi untuk membaca file `android/keystore.properties` secara otomatis (dan file ini sudah masuk `.gitignore`).

Buat file `amtechevmobile/android/keystore.properties`:

```bash
cat << 'EOF' > /home/hasanarofid/Documents/hasanarofid/amtechev.com/sistem/amtechevmobile/android/keystore.properties
storeFile=amtechev-upload-key.keystore
storePassword=GANTI_DENGAN_PASSWORD_KEYSTORE_ANDA
keyAlias=amtechev-key
keyPassword=GANTI_DENGAN_PASSWORD_KEY_ANDA
EOF
```

> Pastikan `storePassword` dan `keyPassword` sesuai dengan yang Anda buat pada Step 1 (pada format PKCS12 biasanya keduanya sama).

---

## 4. Step 3 — Naikkan Versi Aplikasi (Setiap Kali Rilis Baru)

Setiap upload AAB baru ke Play Console, **`versionCode`** wajib lebih besar dari versi sebelumnya (`1`, `2`, `3`, dst.).

Edit `amtechevmobile/android/app/build.gradle` pada bagian `defaultConfig`:
```groovy
versionCode 1
versionName "1.0.0"
```
Dan samakan `"version": "1.0.0"` di `amtechevmobile/app.json`.

---

## 5. Step 4 — Jalankan Unit Test & Lint

Sebelum build AAB, pastikan seluruh unit test dan linter lolos tanpa error:

```bash
cd /home/hasanarofid/Documents/hasanarofid/amtechev.com/sistem/amtechevmobile
npm test
npm run lint
```

---

## 6. Step 5 — Build Release AAB via CLI

Jika belum pernah prebuild atau habis mengubah `app.json`, jalankan `npx expo prebuild --platform android` terlebih dahulu (jika folder `android/` sudah siap, bisa langsung ke langkah Gradle di bawah):

```bash
cd /home/hasanarofid/Documents/hasanarofid/amtechev.com/sistem/amtechevmobile/android
./gradlew clean
./gradlew bundleRelease
```

Jika build sukses (`BUILD SUCCESSFUL`), file `.aab` siap upload akan tersedia di:

```text
amtechevmobile/android/app/build/outputs/bundle/release/app-release.aab
```

---

## 7. Step 6 — Verifikasi Signature AAB (Opsional Tapi Disarankan)

Pastikan `.aab` ditandatangani dengan `amtechev-key` (bukan `androiddebugkey`):

```bash
jarsigner -verify -verbose -certs \
  /home/hasanarofid/Documents/hasanarofid/amtechev.com/sistem/amtechevmobile/android/app/build/outputs/bundle/release/app-release.aab | head -n 25
```

Jika di bagian `CN=...` tertulis `Amtech EV` (bukan `Android Debug`), maka file `.aab` sudah valid untuk **Google Play Console**.

---

## 8. Panduan Upload ke Google Play Console (Akun Owner vs Akun Developer)

Buka **[Google Play Console](https://play.google.com/console)**.

### A. Persiapan Akses Akun

#### Opsi 1: Menggunakan Akun Owner (Pemilik Akun Play Console)
- Owner login langsung menggunakan akun Google utama yang terdaftar di Google Play Console.
- Owner memiliki akses penuh untuk membuat aplikasi baru (*Create app*), mengatur **Play App Signing**, mengisi form legal/pembayaran, hingga submit ke Production.

#### Opsi 2: Menggunakan Akun Developer (Tim / Programmer yang Diundang)
Jika upload dilakukan oleh developer menggunakan akun Google terpisah:
1. **Owner** login ke Play Console → buka menu **Users and permissions** (di sidebar kiri).
2. Klik **Invite new users** → masukkan email Google Developer.
3. Pada bagian **App permissions** (atau **Account permissions**), centang izin berikut:
   - **Admin (all permissions)** *(paling praktis untuk tim internal)*, **ATAU** minimal:
     - *View app information and download bulk reports*
     - *Manage testing tracks and edit tester lists*
     - *Release to production, exclude devices, and use Play App Signing*
     - *Manage store presence*
4. Klik **Invite user** → Developer buka email undangan dan klik **Accept invitation**.
5. Setelah diterima, Developer bisa login ke Play Console dan melihat akun/aplikasi milik Owner.

> **Catatan Penting Jenis Akun Play Console:**
> - **Akun Organization (Perusahaan / D-U-N-S):** Bisa langsung rilis ke **Production** setelah lolos review Google.
> - **Akun Personal Baru (didaftarkan setelah Nov 2023):** Google mewajibkan **Closed Testing** terlebih dahulu (minimal 12–20 tester opt-in selama 14 hari berturut-turut) sebelum tombol **Production** terbuka.

---

### B. Step 1 — Buat Aplikasi Baru (*Create App*)
1. Di halaman utama Play Console, klik **Create app**.
2. Isi detail awal:
   - **App name:** `Amtechev Installer`
   - **Default language:** `English (United States)` *(atau `Malay`)*
   - **App or game:** `App`
   - **Free or paid:** `Free`
3. Centang deklarasi *Developer Program Policies* & *US export laws* → klik **Create app**.

---

### C. Step 2 — Lengkapi Menu *App Content* (Wajib Sebelum Rilis)
Buka menu **Policy and programmes → App content** dan isi seluruh bagian berikut:

1. **Privacy Policy:**
   - Masukkan URL aktif: `https://amtechev.com/privacy-policy` *(wajib ada karena aplikasi memakai izin Kamera & Lokasi)*.
2. **App Access (Kredensial Testing untuk Reviewer Google):**
   - Pilih **All or some functionality in my app is restricted**.
   - Klik **Add instructions** dan isi:
     - **Name:** `Installer Demo Account`
     - **Username / Email:** `installer@amtechev.com`
     - **Password:** `Amtech2026!`
     - **Instructions:** `Log in as an installer to view assigned jobs, upload proof of work photos, and check claim/payment status.`
3. **Ads:**
   - Pilih **No, my app does not contain ads**.
4. **Content Rating (IARC):**
   - Isi kuesioner kategori **Utility / Productivity / Business** (semua pertanyaan kekerasan/konten dewasa = **No**) → klik **Save → Submit**.
5. **Target Audience:**
   - Pilih usia **18 and over** (aplikasi khusus teknisi/karyawan internal).
6. **Data Safety:**
   - Centang **Yes** untuk pengumpulan data dan deklarasikan:
     - **Location** (*Approximate & Precise location*) → *App functionality* (Tracking Maps & tanda `Arrived`).
     - **Photos and videos** (*Photos*) → *App functionality* (Upload bukti instalasi & struk material).
     - **Personal info** (*Name, Email address, Phone number*) → *Account management & App functionality*.
     - **Device or other IDs** (*FCM Push Token*) → *App functionality* (Notifikasi job & status claim).
   - Pastikan **Data is encrypted in transit (HTTPS)** dipilih **Yes**.
7. **Government Apps / Financial Features:**
   - Untuk *Government apps*: pilih **No**.
   - Untuk *Financial features*: jelaskan bahwa aplikasi hanya mencatat *internal technician expense claims* (tidak ada pinjaman/pembayaran konsumen).

---

### D. Step 3 — Lengkapi *Store Listing* (Tampilan Toko)
Buka **Grow users → Store presence → Main store listing** dan siapkan aset berikut:
- **App icon:** `512 × 512 px` (PNG, maks 1 MB) — gunakan logo Amtech EV.
- **Feature graphic:** `1024 × 500 px` (JPG/PNG).
- **Phone screenshots:** Minimal **2 screenshot** (resolusi min 320 px, disarankan 1080 × 1920 px) menampilkan halaman Home, Job Details/Maps, dan Claim History.
- **Short description** (maks 80 karakter) & **Full description** (jelaskan fungsi aplikasi teknisi Amtech EV).

---

### E. Step 4 — Upload File `.aab` & Aktifkan Play App Signing
1. Pilih track rilis di sidebar:
   - **Testing → Internal testing** *(disarankan untuk tes pertama kali ke tim internal — link langsung aktif dalam hitungan menit tanpa review lama)*, **atau**
   - **Release → Production** *(untuk distribusi penuh ke semua teknisi)*.
2. Klik **Create new release**.
3. Pada bagian **App integrity / Play App Signing**:
   - Klik **Choose signing key** → pilih **Use Google-generated key** *(direkomendasikan)*.
   - Dengan ini, `.keystore` lokal Anda berfungsi sebagai **Upload Key** dan Google menjaga **App Signing Key** secara aman.
4. Pada bagian **App bundles**, klik **Upload** dan pilih file:
   ```text
   amtechevmobile/android/app/build/outputs/bundle/release/app-release.aab
   ```
5. Isi **Release name** (misal `1.0.0 (1)`) dan **Release notes** (misal `Initial release for Amtech EV Installer & Operations`).
6. Klik **Save → Next**.
7. Jika tidak ada error (hanya warning hijau/kuning opsional bisa diabaikan), klik **Go to Publishing overview → Send changes for review**.

---

### F. Ringkasan Checklist Teknis Keamanan (Sudah Diterapkan di Repo)
- Izin `RECORD_AUDIO` dan `SYSTEM_ALERT_WINDOW` sudah diblokir di `app.json` & `AndroidManifest.xml`.
- `android:allowBackup="false"` dan `android:usesCleartextTraffic="false"` sudah aktif.
- R8 minification & resource shrinking aktif untuk build release.
