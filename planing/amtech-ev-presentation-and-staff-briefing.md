# Amtech EV Operations Platform — Presentation Deck & Full Briefing

This document is prepared for **Amtech EV Management & Ownership** as an official presentation deck and operational briefing for **Installers, Operations Staff, Finance, and Investors**, complete with **12 ready-to-use slides**, **role-based briefing scripts**, and **recommended free visual tools** to showcase real application screenshots without generic *AI slop*.

---

## PART 1: PRESENTATION SLIDE DECK (12 SLIDES)

> **How to Use:** Copy each slide's content into **Gamma.app**, **Canva**, or **Google Slides**, and replace the `[Visual: ...]` placeholders with **real screenshots** from your mobile app and web admin portal.

### Slide 1 — Cover: The New Amtech EV Operating System
- **Title:** **AMTECH EV — Centralised Field Operations & Financial Platform**
- **Subtitle:** *One Job ID. From Site Inspection to Final Payment.*
- **Key Highlights:**
  - Fully integrated: **Web Admin Portal (`amtechev.com`) + Mobile Application (`Amtech EV`)**
  - Role-based ecosystem: **Master Admin (Owner), Installation Admin, Installer, Finance Admin**
- `[Visual: Dual mobile screen mockup (Executive Dashboard + Job Details) framed with Shots.so]`

### Slide 2 — Why We Upgraded: Before vs. After
- **Previous Challenges (Before):**
  - Disconnected site inspection records, field photos, and installer claims.
  - Risk of manual data re-entry, quantity mismatches, and claim calculation errors.
  - Limited real-time visibility into pending claims, installer productivity, and TNB upgrade findings.
- **Upgraded Platform (After):**
  - **Single Source of Truth:** One permanent **Job ID** from assignment to payment proof.
  - **Same-Day Workflow:** Seamless site inspection and installation on the same day without duplicate scheduling.
  - **Zero Manual Math:** Claims are auto-calculated from actual **Completion Report** quantities using locked rate snapshots.
- `[Visual: Clean 2-column Before vs. After comparison table]`

### Slide 3 — Platform Architecture & Role Access Control
- **Strict Separation of Duties Across 4 Roles:**
  1. **Master Admin / Owner:** Executive Reports, Rate Management, Installer Base Locations, Full Audit Oversight.
  2. **Installation Admin:** Job Assignment, Site Inspection Review, Technical Verification, Warranty Alerts.
  3. **Installer:** Check-In, Site Inspection, Completion Report, EV Config, Auto-Claim & Material Receipts.
  4. **Finance Admin:** Claim & Receipt Audit, Per-Item Approval/Rejection, Authorised Deductions, Payment Proof.
- `[Visual: 4-role architecture diagram connected to a single central Job ID]`

### Slide 4 — Daily Field Workflow (Same-Day Ready)
- **End-to-End Field Execution:**
  1. **Assigned:** Admin assigns a job → Installer receives an instant push notification.
  2. **Check-In:** Installer arrives on-site and taps **Check In** (date and time logged automatically).
  3. **Site Inspection:** Record supply type (Single/Three Phase), voltage readings, TNB & Fuse, optional grounding, and **Mandatory Cable Routing Video**.
  4. **Same-Day Installation:** If the site is suitable, proceed directly with installation on the same day.
  5. **Completion & EV Config:** Record actual installed quantities, Wallbox Serial Number, and charging test results.
  6. **Auto-Claim:** One tap to generate and submit the claim to Finance.
- `[Visual: Mobile screenshots of Job Details & Site Inspection]`

### Slide 5 — Engineering & Safety Standards (Site Inspection)
- **Structured Technical Governance:**
  - **Dynamic Electrical Form:** Voltage fields adapt automatically to **Single Phase** vs. **Three Phase**.
  - **TNB & Main Fuse Compliance:** Includes **`UNABLE TO VERIFY`** when the fuse is sealed or inaccessible — installers never guess ratings or alter TNB-owned equipment.
  - **Conditional Earthing Inspection:** Completed only when applicable; clearly distinguishes *Earth Resistance* from *Earth Continuity*.
  - **Mandatory Cable Routing Video:** Full walkthrough from DB to Wallbox location eliminates unnecessary repeat site visits.
- `[Visual: Mobile screenshots of Site Inspection form & video upload progress]`

### Slide 6 — Professional Customer Inspection PDF
- **Clear for Customers, Secure for Business:**
  - Supports **English (Default)** and **Bahasa Melayu** from a single technical record without duplicating data.
  - Displays customer info, EV details, electrical assessment, TNB recommendations, proposed cable route, photos, and secure video link/QR code.
  - **Zero Financial Leakage:** Installer wages, claim rates, mileage, and internal material costs are **never exposed** on customer-facing PDFs.
- `[Visual: Sample page screenshot of the Customer Inspection PDF from the Web Admin]`

### Slide 7 — Completion Report & EV Charging Verification
- **Installation Quality & Warranty Traceability:**
  - **Actuals Over Estimates:** Installer claims use **actual installed quantities** from the Completion Report, never initial inspection estimates.
  - **Streamlined Wallbox Records:** Only two mandatory fields (*Supplied by Amtech EV / Externally Sourced* + *Serial Number*) for warranty tracking.
  - **3-Layer Charging Verification:** Explicitly separates **Wallbox Configured Current (A)**, **Vehicle Selected Current (A)**, and **Actual Measured Charging Current (A)**.
- `[Visual: Mobile screenshot of Completion & EV Charging Configuration screen]`

### Slide 8 — Automatic Installer Claims & One-Way Mileage
- **Transparent, Fast, & Error-Free:**
  - **Standard & Custom Rates:** Basic Installation up to 5m (`RM250`), Extra Cable after 5m (`RM20/m`), Extra Hole (`RM30`), Hacking & Conceal (`RM50/m`), Grounding 3 rods (`RM250`), Additional Rod (`RM30`), Enclosure Box (`RM50`).
  - **Immutable Rate Snapshots:** Future rate updates never alter historical claims.
  - **One-Way Road Mileage (`RM0.70/km`):** Calculated via road-route distance from approved Base Location to customer address (one-way only, duplicate-protected).
  - **Material Purchase Claims:** Separate from labour; requires supplier name, reason, and receipt photo.
- `[Visual: Mobile screenshot of Automatic Installer Claim breakdown]`

### Slide 9 — Finance Governance & Payment Proof
- **Multi-Layer Financial Control:**
  - Finance reviews **Labour**, **Material Purchases**, and **Mileage** separately.
  - **Per-Item Control:** Approve or reject individual material items with mandatory rejection reasons.
  - **Authorised Deductions:** Apply official deductions with instant total recalculation.
  - **Payment Proof & Transparency:** Upload bank transfer proof and transaction reference → claim status updates to **Paid** and notifies the installer immediately.
- `[Visual: Mobile screenshot of Finance Claim Review & Payment Proof modal]`

### Slide 10 — Real-Time Warranty & After-Sales Alerts
- **Faster Customer Support Response:**
  - Customers submit *Product Warranty Registration* or *Call for Inspection* online at `amtechev.com`.
  - Automated confirmation email sent via SMTP + **instant Mobile Push Notification to Master Admin & Installation Admin**.
  - Admins can inspect receipts/photos and update status (**Verified / Scheduled / Resolved**) directly from their phone, automatically notifying the customer.
- `[Visual: Warranty Confirmation Email + Mobile Warranty Detail screen]`

### Slide 11 — Executive Dashboard for Owner / Master Admin
- **Complete Business Visibility on Mobile:**
  - Quick period filters: **Today · Last 7 Days · This Month · All Time**.
  - **Operational KPIs:** Completed Jobs, Active/Pending Jobs, TNB Upgrades Required, Pending Warranties.
  - **Financial Exposure:** Total Claims Volume, Outstanding Payable, Labour vs. Material vs. Mileage breakdown, and Total Paid.
  - **Installer Performance & Audit Trail:** Track completed jobs per installer and recent system audit events in real time.
- `[Visual: Mobile screenshot of Master Admin Reports (Executive Overview) tab]`

### Slide 12 — Rollout Plan & Next Steps
- **Go-Live Roadmap:**
  1. Distribute the latest Android APK build to all team members.
  2. Configure approved Installer Base Locations and any custom installer rates in Master Admin.
  3. Run a full end-to-end pilot on 1 live job (*Assignment → Payment*).
  4. Conduct weekly operational & financial reviews via the Executive Dashboard.

---

## PART 2: FULL BRIEFING SCRIPTS (BY AUDIENCE)

### A. Briefing for Installers (Field Team)
> *"Team, starting today we are moving to a unified workflow in the Amtech EV mobile app designed to save you time on-site and make your claims faster and 100% transparent.*
>
> *When you receive a new job notification, open the job and tap **Check In** as soon as you arrive at the customer's site. Complete the **Site Inspection** accurately—if the TNB Main Fuse is sealed or inaccessible, simply select **Unable to Verify**; never guess a rating or touch TNB-owned equipment. Always record your **cable routing video** from the DB to the Wallbox location so Ops can verify the route without delay.*
>
> *If the site is ready, you can **proceed with installation on the same day** without waiting for a second booking. Once finished, submit your **Completion Report** with the actual cable length and work completed, enter the Wallbox Source and Serial Number, and record the EV charging test.*
>
> *Best of all, you **no longer need to calculate labour or mileage manually**. Tap **Submit Auto-Claim**, and the app automatically calculates your labour from the Completion Report plus one-way road mileage (`RM0.70/km`). If you purchased extra materials not supplied by Amtech EV, add each item with its receipt photo. You can track Finance approval and download your payment transfer proof right inside the app."*

### B. Briefing for Installation Admin (Operations)
> *"Operations is our technical quality gatekeeper. All incoming alerts—**Jobs needing assignment**, **Site Inspections ready for review**, **Completed jobs awaiting verification**, and **Customer Warranty Registrations / Inspections**—now appear in real time under your **Alerts** tab.*
>
> *When reviewing a Site Inspection, verify the electrical readings, TNB assessment, and cable routing video. If anything is missing, tap **Request Revision** with clear instructions. When generating a **Customer Inspection PDF** from the website, you can choose **English** or **Bahasa Melayu**—all internal company rates and claim figures are strictly excluded from customer documents."*

### C. Briefing for Finance Admin
> *"Technical verification and financial approval are now strictly separated. You do not need to touch technical inspection data; your focus is auditing the auto-generated claims in the **Review** tab.*
>
> *Each claim clearly separates **Labour**, **Material Purchases**, and **One-Way Mileage**. You can **approve or reject individual material items** if a receipt is invalid, and apply **Authorised Deductions** with a recorded reason. Once payment is transferred, upload the **Payment Proof** and transaction reference—the installer will immediately see the **Paid** status and transfer receipt on their phone."*

### D. Briefing for Investors & Management
> *"This platform upgrade transforms Amtech EV's field operations into a **scalable, audit-ready operating system**. Every job is anchored to a **single permanent Job ID** with a complete audit trail from installer check-in to final payout.*
>
> *From a financial governance standpoint, the company is protected by **three core controls**: (1) labour claims are locked to actual installed quantities using immutable rate snapshots, (2) mileage is calculated one-way via official road routing (`RM0.70/km`), and (3) technical sign-off is strictly separated from financial payout approval. Through the **Executive Dashboard**, leadership has real-time visibility into completed volume, outstanding payables, installer productivity, and warranty activity."*

---

## PART 3: RECOMMENDED FREE TOOLS (NO "AI SLOP" — USE REAL SCREENSHOTS)

To ensure your presentation looks like an authentic, high-trust enterprise deck rather than generic AI-generated imagery, use **real screenshots** from your mobile app and website paired with these free tools:

| Purpose | Free Tool | How to Use |
| :--- | :--- | :--- |
| **1. Frame Mobile Screenshots Cleanly** | **[Shots.so](https://shots.so)** / **[Previewed.app](https://previewed.app)** | Take real Android screenshots → upload to Shots.so → pick a clean phone frame with soft shadow and subtle green/white background (`#E6F2E9`). |
| **2. Build Slides Fast from Markdown** | **[Gamma.app](https://gamma.app)** *(Free Tier)* | Copy Part 1 of this file → paste into Gamma (*"Paste in text"*) → select a clean corporate theme → drop in your framed Shots.so screenshots. |
| **3. Custom Slide Design** | **[Canva](https://www.canva.com)** *(Free Tier)* or **Google Slides** | Use Amtech EV brand colors: Primary Green `#1B6B3A`, Canvas `#F8FAF9`, Dark Text `#111827`. |
| **4. Sharp Architecture & Flowcharts** | **[Excalidraw](https://excalidraw.com)** or **[Mermaid Live](https://mermaid.live)** | Export crisp **SVG/PNG** diagrams with transparent backgrounds for slides. |

### 7 Real Screenshots Checklist
1. **Master Admin Phone:** `Reports` tab (*Executive Overview* KPIs & Financial Summary).
2. **Installer Phone:** `Job Details` screen (*Check In*, *Site Inspection*, *Completion*, *Submit Auto-Claim*).
3. **Installer Phone:** `Site Inspection` form (Phase selection / TNB *Unable to Verify*).
4. **Installer Phone:** `Automatic Installer Claim` screen (Labour + One-Way Mileage + Material item).
5. **Finance Phone:** `Review Claim` modal + `Payment Proof` viewer.
6. **Admin Phone:** `Alerts` tab & `Warranty Registration Detail` screen.
7. **Web Admin:** 1 sample page of the **Customer Inspection PDF** (English/BM).
