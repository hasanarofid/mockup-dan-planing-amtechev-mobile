# Analisa & Rencana Integrasi: Transport Rate Mengikuti Lalamove Rate

Dokumen ini merancang integrasi perhitungan **Transport Rate** otomatis berdasarkan tarif **Lalamove Malaysia** pada sistem klaim installer Amtech EV (`website/amtechev.com` + `amtechevmobile`).

---

## 1. Tujuan & Masalah yang Diselesaikan
- Sebelumnya, biaya **Transport** diisi manual (*Actual cost*) oleh installer, sehingga berisiko tidak seragam atau sulit diverifikasi oleh Finance Admin.
- Dengan mengikuti **Lalamove Rate** (`Quotation API v3`), tarif transport dihitung objektif berdasarkan jarak & rute nyata dari titik awal ke alamat pelanggan (`installation_confirmations`).

---

## 2. Alur Integrasi (End-to-End)
1. **Titik Asal (Origin) & Tujuan (Destination)**:
   - **Origin**: Alamat/koordinat HQ/gudang Amtech EV (atau titik awal installer yang dikonfigurasi Admin).
   - **Destination**: Alamat pelanggan dari `installation_confirmations` (di-geocode ke `lat, lng`).
2. **Request Quotation ke Lalamove API v3**:
   - Endpoint: `POST /v3/quotations` (Sandbox: `https://rest.sandbox.lalamove.com`, Production: `https://rest.lalamove.com`).
   - Header HMAC-SHA256 (`Authorization: hmac <key>:<timestamp>:<signature>`, `Market: MY`).
   - Payload: `serviceType` (default `CAR`, configurable oleh Super Admin), `stops: [origin, destination]`, `language: "en_MY"`.
3. **Response & Caching**:
   - Laravel mengambil `priceBreakdown.total` (MYR) dan `distance.value` (meter → km).
   - Hasil disimpan sementara (cache 15 menit per `(origin, confirmation_id)`) agar tidak boros kuota API.
4. **Tampilan di Mobile (`04 · Claim Details`)**:
   - Menampilkan info rute, jarak (`12.4 km`), dan badge **Lalamove Rate (RM28.50)**.
   - Installer cukup tap **Use Lalamove Rate** (atau otomatis terisi sebagai nilai default) tanpa mengetik manual.
5. **Kontrol Finance Admin**:
   - Jika Lalamove API sedang gangguan/timeout, sistem fallback ke tarif per-km internal yang diatur Super Admin.
   - Pada halaman **Finance Claim Review**, sistem menampilkan `lalamove_quoted_amount` sebagai pembanding jika installer mengubah nominal.

---

## 3. Kebutuhan Teknis (`website/amtechev.com`)
- **Env Config (`.env` & `config/services.php`)**:
  - `LALAMOVE_ENV=sandbox|production`
  - `LALAMOVE_API_KEY`, `LALAMOVE_API_SECRET`, `LALAMOVE_MARKET=MY`, `LALAMOVE_DEFAULT_SERVICE=CAR`
  - `LALAMOVE_ORIGIN_LAT`, `LALAMOVE_ORIGIN_LNG`, `LALAMOVE_ORIGIN_ADDRESS`
- **Service Class**: `App\Services\LalamoveQuotationService` (HMAC signing + `getTransportQuote(InstallationConfirmation $confirmation)`).
- **Endpoint API**: `GET /api/v1/installer/jobs/{confirmation}/transport-quote` → mengembalikan `{ amount, distance_km, service_type, quotation_id, source: 'lalamove'|'fallback' }`.
- **Database**: Tambah kolom opsional di `installer_claims`: `lalamove_quotation_id`, `transport_distance_km`, `transport_quoted_amount`.
