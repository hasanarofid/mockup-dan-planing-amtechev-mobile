# AMTECH EV INSTALLER APP — SYSTEM AUDIT, GAP ANALYSIS & MASTER UPGRADE PLAN

**Project:** Amtech EV Installer Application (`https://amtechev.com`)  
**Audit Date:** 21 December 2026  
**Scope:** Existing Laravel Backend + Production MySQL Database (`201.18.218.42:/var/www/amtechev.com`) + `amtechevmobile` Client App  
**Reference:** Master Development Brief – Full System Upgrade (Sections 1–26)

---

## 1. Live Production Database Audit

Inspected directly on production (`amtechev.com`, 50 tables, 61 migrations applied):

| Table | Live Rows | Current Role in System |
|---|---:|---|
| `installation_confirmations` | 102 | Central job record (`reference_number`, customer, EV model, wallbox power, schedule, `operational_status`, `verified_by`). |
| `installation_assignments` | 21 | Links `installation_confirmation_id` to `installer_id` (`lead`/`assistant`, `assigned_at`, `started_at`, `completed_at`, `status`, `read_at`). |
| `installation_evidences` | 11 | Stores uploaded files (`category`: `before`, `after`, `db_panel`, `serial_number`, `other`, `file_path`, `notes`). |
| `installer_profiles` | 3 | Installer phone, `coverage_area`, bank details (`bank_name`, `bank_account_number`, `bank_account_holder`). |
| `claim_rates` | 10 | Standard company rates (`basic_installation`, `transport`, `material_purchase`, `extra_cable`, `extra_hole`, `hacking`, `grounding`, `extra_rod`, `enclosure`, `deduction`). |
| `installer_claims` | 5 | Claim header (`claim_number`, `subtotal_amount`, `deduction_amount`, `total_amount`, `status`, `payment_batch_id`, `payment_proof_path`). |
| `installer_claim_items` | 11 | Line items under a claim (`claim_rate_id`, `category_name`, `quantity`, `unit_rate`, `subtotal`, `receipt_path`). |
| `claim_payment_batches` | 3 | Supports `individual`, `weekly`, and `monthly` batch payouts with reference & proof. |
| `claim_status_logs` | 14 | Audit trail for claim status transitions. |
| `users` | 23 | Roles: `admin`, `staff`, `member`, `sales`, `agent`, `installer`, `installation_admin`, `finance_admin` + `fcm_token`. |
| `device_tokens` | 0 | Multi-device FCM token table (migration applied). |

---

## 2. Gap Analysis (PRD vs Current System)

### 2.1 Existing Features to Retain
1. **Authentication & RBAC:** Laravel Breeze/Sanctum + existing `users.role` (`admin`, `installation_admin`, `installer`, `finance_admin`) and `User` helper methods (`canManageInstallations()`, `canManageFinanceClaims()`).
2. **Single Central Job ID (`installation_confirmations`):** Already serves as the anchor from customer booking through assignment, verification, and claim.
3. **Assignment & Push Infrastructure:** `installation_assignments`, `FcmNotificationService`, and `device_tokens`.
4. **Core Claim & Payout Tables:** `claim_rates`, `installer_claims`, `installer_claim_items`, `claim_payment_batches`, `claim_status_logs`.
5. **Existing API & Mobile App Foundation:** `/api/v1/installer/*` and `/api/v1/admin/*` Sanctum endpoints and Expo React Native app (`amtechevmobile`).

### 2.2 Existing Features to Modify
| Area | Current State | Required Upgrade (PRD) |
|---|---|---|
| **Language & i18n** | English-only hardcoded Blade/React Native strings. | **Bahasa Melayu default** for Installer UI; **English default + BM selectable** for Customer Inspection PDF; central Laravel/mobile translation files without duplicating stored technical readings. |
| **Job Status & Same-Day Flow** | `operational_status` uses `pending_assignment`, `assigned`, `arrived`, `in_progress`, `completed`, `revision_required`, `verified`; claims require prior verification. | Align statuses to `Assigned`, `In Progress`, `Completed`, `Pending`, `Postponed`, `Cancelled`, `Further Assessment Required` (with mandatory reason when not proceeding); support **same-day check-in → inspection → installation → completion report** without a second scheduling gate. |
| **Check-In (`DAFTAR KETIBAAN`)** | `started_at` exists on `installation_assignments`, location ping exists in mobile tracking. | Explicit **DAFTAR KETIBAAN** action capturing check-in date/time, address, and defaulting visit date without re-entering customer details. |
| **Evidence Uploads** | `installation_evidences` only has 5 categories (`before`, `after`, `db_panel`, `serial_number`, `other`) and no video metadata. | Expand categories for Site Inspection (DB, MCB, RCCB, incoming supply, TNB meter/fuse, earthing, Wallbox location, cable route, obstacles, defects) + **mandatory Cable Routing Video** + upload progress + preview. |
| **Claim Calculation** | Installer manually enters quantities & transport cost during 4-step claim wizard. | **Auto-generate labour claim** directly from **Completion Report actual quantities** (never Site Inspection estimates). Separate **Material Purchase** (itemized with supplier, qty, unit price, receipt) from **Labour**. |
| **Transport / Mileage** | Manual amount input (with optional Lalamove quote). | Replace with **RM0.70/km ONE WAY ONLY** from installer's **approved base location** to customer address (road-route distance, admin override with mandatory reason, no return trip/toll/parking). |
| **Finance Review** | Approve/reject whole claim only. | **Per-item approval/rejection** for material purchase items + authorised deductions + clarification request with mandatory reasons. |

### 2.3 New Modules Required
1. **Installer Check-In (`DAFTAR KETIBAAN`)** — One-tap arrival logging on Job Details.
2. **Digital Site Inspection Module** — Customer/Site header, Single/Three Phase conditional Voltage Readings (L1-N, L2-N, L3-N, L1-L2, L2-L3, L3-L1, N-E with "Not Taken"), Current & Existing Load Assessment (measured vs estimated).
3. **TNB Supply & Main Fuse Inspection** — Supply/meter condition, Main Fuse rating/type with **`UNABLE TO VERIFY`** option, TNB Upgrade Assessment & Recommended Action.
4. **Conditional Earthing / Grounding Inspection** — Optional/conditional section: Visual inspection, Test Readings distinguishing **Earth Resistance** vs **Earth Continuity** (Ω), Test Status, Grounding Condition, Estimated Grounding Work.
5. **Cable Routing & Mandatory Video** — Inspection estimates (length, holes, hacking, obstacles) + mandatory explanatory Cable Routing Video.
6. **Site Inspection Review & Bilingual Customer PDF** — Admin review (Approve / Request Revision / Reject) + Customer PDF generator (English / Bahasa Melayu selector, QR/secure video link, **strictly excludes all internal financials**).
7. **Installation Completion Report** — Actual installed quantities, simplified Wallbox info (**Wallbox Source** + **Serial Number** only), completion photos.
8. **Testing & Commissioning + EV Charging Configuration** — Commissioning result (`Passed`, `Failed`, `Not Tested`) + 3 distinct current records (**Wallbox configured A**, **Vehicle selected A**, **Actual measured A** + kW).
9. **Installer Rate Management** — Standard company rates + individual installer overrides + role-based overrides + effective dates + immutable claim rate snapshots + rate change audit log.
10. **Base Location & One-Way Mileage Engine** — Approved installer base coordinates + road-route distance calculation (`RM0.70/km`) + admin override with reason.
11. **Management Reporting & Full Audit Log** — Operational & financial KPIs, TNB upgrade reports, date/installer filters, immutable audit log across all lifecycle events.
12. **Staff / Installer & Investor Presentation Deck** — Interactive, visually polished walkthrough deck explaining workflows for installers, ops/finance staff, and management/investors.

---

## 3. Database Changes Plan (Non-Breaking Upgrade)

All new tables link directly to `installation_confirmations.id` (the single Job ID):

1. **Alter `installation_confirmations`:**
   - Add `check_in_at`, `check_in_by`, `check_in_lat`, `check_in_lng`
   - Add `status_reason` (nullable text for Postponed / Cancelled / Further Assessment Required)
   - Add `proposed_wallbox_location` (nullable string)
2. **Alter `installer_profiles`:**
   - Add `base_address`, `base_lat`, `base_lng`, `base_updated_by`, `base_updated_at`
3. **Alter `installation_evidences`:**
   - Expand `category` / `stage` (`inspection`, `completion`, `commissioning`, `charging_test`, `material`) and `media_type` (`photo`, `video`, `document`), `mime_type`, `file_size`
4. **New Table `site_inspections`:**
   - `installation_confirmation_id` (unique per job or versioned), `inspector_id`, `supply_phase` (`single_phase`/`three_phase`), voltage readings (`v_l1_n`, `v_l2_n`, `v_l3_n`, `v_l1_l2`, `v_l2_l3`, `v_l3_l1`, `v_l1_e`, `v_n_e`, plus `not_taken` flags), current/load fields, DB/MCB/RCCB/cable inspection fields, TNB supply/fuse/upgrade fields (`unable_to_verify` flag), grounding conditional fields (`test_type`: `resistance`/`continuity`, `test_status`, `grounding_condition`, `reading_ohm`), routing estimates, `review_status` (`submitted`/`approved`/`revision_required`/`rejected`), `reviewed_by`, `reviewed_at`, `review_notes`.
5. **New Table `installation_completions`:**
   - `installation_confirmation_id`, `submitted_by`, actual quantities (`actual_cable_m`, `actual_holes`, `actual_hacking_m`, `actual_grounding_rods`, `actual_enclosure_boxes`, `additional_work_notes`), `wallbox_source` (`amtechev`/`external`), `wallbox_serial_number`, commissioning fields (`commissioning_result`: `passed`/`failed`/`not_tested`, `charger_functionality`, `communication_status`, `tested_at`, `commissioning_notes`).
6. **New Table `ev_charging_configs`:**
   - `installation_confirmation_id`, `wallbox_configured_a`, `wallbox_max_kw`, `wallbox_phase`, `wallbox_status`, `vehicle_brand`, `vehicle_model`, `vehicle_selected_a`, `vehicle_max_a`, `charging_mode`, `test_status` (`tested`/`not_tested`), `not_tested_reason`, `actual_measured_a`, `actual_power_kw`, `actual_phase`, `charging_status`, `tested_at`, `remarks`.
7. **New Tables `installer_rates` & `rate_change_logs`:**
   - Individual installer rate overrides (`user_id`, `claim_rate_id`, `job_role`, `custom_rate`, `effective_from`, `effective_to`, `is_active`, `updated_by`) + immutable audit log of every rate edit.
8. **Alter `installer_claims` & `installer_claim_items`:**
   - Add `rate_snapshot_json`, `mileage_km`, `mileage_rate`, `mileage_amount`, `mileage_override_reason`, `labour_total`, `material_total`, `source_completion_id`.
   - On `installer_claim_items`: add `item_group` (`labour`/`material`/`mileage`/`deduction`), `supplier_name`, `purchase_reason`, `item_status` (`pending`/`approved`/`rejected`), `rejection_reason` for per-item Finance review.
9. **New Table `job_audit_logs`:**
   - Unified chronological audit trail (`installation_confirmation_id`, `actor_id`, `event_type`, `summary`, `payload_json`, `created_at`).

---

## 4. Role & Permission Changes

| Role | Access Updates | Restrictions Enforced |
|---|---|---|
| **Master Admin (`admin`)** | Full access + **Installer Rate Management**, **Base Location Management**, **Management Reports & Audit Logs**, **System Settings**. | — |
| **Installation Admin (`installation_admin`)** | View operations, review **Site Inspection**, **TNB/Grounding**, **Photos & Video**, **Completion Report**, **EV Charging Config**, generate EN/BM Customer PDF, update job status. | Cannot approve financial payouts or modify company rates. |
| **Installer (`installer`)** | Assigned jobs only, **Bahasa Melayu default UI**, Check-in (`DAFTAR KETIBAAN`), Site Inspection, Completion Report, Charging Config, Material Purchase Claims, view own claims/payments. | Cannot edit rates, cannot edit claims after auto-generation (except adding material receipts), cannot view other installers' claims. |
| **Finance Admin (`finance_admin`)** | Review auto-generated labour/mileage claims, **per-item approve/reject** on material claims, apply authorised deductions, request clarification, process individual/weekly/monthly/batch payouts + proof upload. | **Cannot modify** technical inspection readings, completion quantities, or charging configs. |

---

## 5. Development Sequence & Estimated Timeline

| Stage | Scope | Est. Duration |
|---|---|---|
| **Stage 1: Audit & Foundation** | DB migrations, `job_audit_logs`, central EN/BM translation setup (`lang/ms`, `lang/en`), role permission middleware hardening. | **3–4 days** |
| **Stage 2: Check-In & Site Inspection** | `DAFTAR KETIBAAN`, single Job Details tabbed layout, Electrical/Voltage/Load form, TNB & Main Fuse (`UNABLE TO VERIFY`), conditional Grounding, multi-photo + mandatory Cable Routing Video upload with progress. | **5–6 days** |
| **Stage 3: Inspection Review & Bilingual PDF** | Admin Inspection Review (Approve/Revision/Reject), same-day installation flow, Customer PDF generator (EN/BM selector + QR video link, zero internal financials). | **3–4 days** |
| **Stage 4: Completion, Commissioning & EV Config** | Completion Report (actual quantities + Wallbox Source/Serial), Testing & Commissioning, EV Charging Configuration (Wallbox vs Vehicle vs Actual A/kW). | **3–4 days** |
| **Stage 5: Auto-Claims, Rates & Mileage** | Installer Rate Management (company + individual + snapshots), Approved Base Location & one-way `RM0.70/km` road-route mileage, auto-claim generation from Completion Report, itemized Material Claims. | **4–5 days** |
| **Stage 6: Finance Approval, Payments & Reports** | Per-item Finance review, deductions, individual/weekly/monthly batch payments (preserving Job ID records), Master Admin operational & financial reports. | **3–4 days** |
| **Stage 7: Testing, Staff Presentation & Deployment** | End-to-end RBAC & mobile QA, staging approval, production deployment, plus **Interactive Presentation Deck** for Installer/Staff briefing & Investor overview. | **3–4 days** |

**Total Estimated Timeline:** **~3.5 to 4.5 weeks** (24–31 working days) for full production rollout across Laravel Web + API + Mobile App.

---

## 6. Presentation Deck Plan (For Staff, Installers & Investors)

To support onboarding and stakeholder briefings, we can build a clean, interactive HTML/web presentation deck (`/briefing` or standalone file) covering:
1. **Executive / Investor Overview:** Problem solved, single-Job-ID traceability, zero revenue/claim leakage, automated rate & mileage governance.
2. **Installation Admin Workflow:** Assigning jobs, reviewing Site Inspection + Cable Routing Video, generating EN/BM Customer PDFs.
3. **Installer Field Guide (Bahasa Melayu):** `Daftar Ketibaan` → `Pemeriksaan Tapak` → `Laporan Siap Pemasangan` → `Konfigurasi Pengecasan EV` → `Tuntutan Automatik & Bahan`.
4. **Finance Admin Controls:** Per-item receipt verification, authorised deductions, batch payouts, and audit trails.
