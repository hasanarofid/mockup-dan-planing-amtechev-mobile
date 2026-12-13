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

## 8. Checklist Upload ke Google Play Console

1. **App Access (Review Credentials):** Masukkan akun demo (`installer@amtechev.com` / `Amtech2026!`) di menu *App content → App access* agar tim reviewer Google bisa login dan mengetes aplikasi.
2. **Data Safety:** Deklarasikan data yang dikumpulkan aplikasi:
   - *Location (Approximate & Precise)* → untuk fitur Tracking Maps & tanda `Arrived`.
   - *Photos* → untuk upload foto bukti instalasi & struk material.
   - *Name, Email, Phone* → untuk autentikasi akun & profil payout.
3. **Permissions:** Izin `RECORD_AUDIO` dan `SYSTEM_ALERT_WINDOW` sudah diblokir di `app.json` & `AndroidManifest.xml`, serta `allowBackup="false"` & `usesCleartextTraffic="false"` sudah aktif.
4. **Privacy Policy URL:** Siapkan halaman Privacy Policy aktif di website `https://amtechev.com/privacy-policy` (wajib untuk semua aplikasi yang meminta izin Kamera & Lokasi).
