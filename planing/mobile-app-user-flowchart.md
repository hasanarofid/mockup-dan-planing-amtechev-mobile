# Amtech EV Mobile App — User Flowchart (Owner Guide)

This document outlines the end-to-end workflow of the **Amtechev Installer** mobile application across all three user roles (**Installation Admin**, **Installer**, and **Finance Admin**) from job assignment to payout completion.

---

## 1. Role Overview & Mobile Navigation

| Role                   | Default Screen & Tabs                          | Core Responsibilities in Mobile App                                                                                                                           |
| ---------------------- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Installation Admin** | **Operations** (`admin-assign`) & **Alerts**   | View installation jobs, assign/reassign installers, send push notifications, inspect site photos, and **Verify / Request Revision** for completed jobs.       |
| **Installer**          | **Home**, **Claims**, **Payments**             | Receive job push notifications, view job details & tracking maps, upload **Proof of Work**, submit 4-step claims, track claim status, and view payment proof. |
| **Finance Admin**      | **Claim Review** (`admin-review`) & **Alerts** | Inspect claim breakdown & receipts, **Approve / Request Revision**, and **Record Payment** with transfer proof upload.                                        |

### Testing Login Credentials

> **Password for all testing accounts:** `Amtech2026!`  
> *(You can log in using either **Email** or **Phone Number**.)*

| Role | Name | Email | Phone Number |
|---|---|---|---|
| **Installation Admin** | Farah Nadia (Installation Admin) | `ops@amtechev.com` | `012-8891023` |
| **Installer** | Ahmad Razak | `installer@amtechev.com` | `017-3392841` |
| **Installer** | Daniel Hakim | `installer2@amtechev.com` | `019-6620184` |
| **Finance Admin** | Nurul Aina (Finance Admin) | `finance@amtechev.com` | `012-7745190` |

---

## 2. End-to-End Flowchart

```mermaid
flowchart TD
    Start(["Open Amtechev Installer App"]) --> Login["Log In with Email or Phone Number"]
    Login --> RoleCheck{"Check User Role"}

    %% ================= INSTALLATION ADMIN: ASSIGN =================
    RoleCheck -->|"Installation Admin"| AdminOps["Open Operations Tab"]
    AdminOps --> FilterPending["Filter Jobs: Pending"]
    FilterPending --> AssignAction["Tap Assign Installer & Select Technician"]
    AssignAction --> PushAssign["System Sends FCM Push Notification to Installer"]

    %% ================= INSTALLER: WORK & UPLOAD EVIDENCE =================
    RoleCheck -->|"Installer"| InstNotif["Receive New Job Push Notification"]
    PushAssign --> InstNotif
    InstNotif --> JobDetail["Open Job Details"]
    JobDetail --> TrackingMaps["Open Tracking Maps & Mark Arrived (Optional)"]
    TrackingMaps --> UploadWork["Upload Proof of Work: Site Photos (Camera/Gallery)"]
    JobDetail --> UploadWork

    %% ================= INSTALLATION ADMIN: VERIFY =================
    UploadWork --> AdminVerifyOpen["Installation Admin Opens Operations Tab"]
    AdminVerifyOpen --> CheckPhotos["Tap Verify Job & Inspect Site Photos"]
    CheckPhotos --> VerifyDecision{"Photos Complete & Valid?"}
    VerifyDecision -->|"No / Needs Fixes"| ReqRevJob["Tap Request Revision + Add Notes"]
    ReqRevJob --> PushRevJob["Send Revision FCM Push to Installer"]
    PushRevJob --> UploadWork
    VerifyDecision -->|"Yes (At Least 1 Photo)"| VerifyJob["Tap Verify Job (Status: Verified)"]
    VerifyJob --> PushVerified["Send Job Verified FCM Push to Installer"]

    %% ================= INSTALLER: SUBMIT CLAIM =================
    PushVerified --> StartClaim["Installer Opens Home -> Submit a New Claim"]
    StartClaim --> Step1["Step 1: Select Verified Job"]
    Step1 --> Step2["Step 2: Claim Details & Lalamove Transport Rate"]
    Step2 --> Step3["Step 3: Photos & Material Receipts"]
    Step3 --> Step4["Step 4: Review & Submit Claim"]
    Step4 --> ClaimSubmitted["Claim Status: Submitted / Under Review"]

    %% ================= FINANCE ADMIN: REVIEW & PAY =================
    RoleCheck -->|"Finance Admin"| FinReview["Open Claim Review Tab"]
    ClaimSubmitted --> FinReview
    FinReview --> InspectClaim["Tap Inspect Details: Check Items, Photos & Receipts"]
    InspectClaim --> FinDecision{"Claim Valid?"}
    FinDecision -->|"No / Unclear Receipt"| RejectClaim["Tap Request Revision + Enter Reason"]
    RejectClaim --> PushRejected["Send Action Required FCM Push to Installer"]
    FinDecision -->|"Valid"| ApproveClaim["Tap Approve & Notify"]
    ApproveClaim --> PushApproved["Send Claim Approved FCM Push to Installer"]

    PushApproved --> RecordPay["Finance Taps Record Payment"]
    RecordPay --> UploadTransfer["Enter Payment Reference + Upload Transfer Proof"]
    UploadTransfer --> ConfirmPaid["Tap Confirm & Mark Paid"]
    ConfirmPaid --> PushPaid["Send Payment Received FCM Push to Installer"]

    %% ================= INSTALLER: PAYMENT HISTORY =================
    PushPaid --> InstPayment["Installer Opens Payments Tab"]
    InstPayment --> ViewProof["Tap View Payment Proof to Inspect Transfer Receipt"]
    ViewProof --> Done(["Completed (Status: Paid)"])
```

---

## 3. Quick Step-by-Step Guide by Role

### A. Installation Admin (`ops@amtechev.com`)

1. Log in to the mobile app — you are routed directly to the **Operations** tab.
2. Filter by **Pending** → select a job → tap **Assign Installer** → choose a technician → tap **Assign & Send Push**.
3. Once the installer uploads installation photos, check **Alerts** or **Operations** → tap **Verify Job**.
4. Review the uploaded site photos:
   - If complete → tap **Verify Job** (the job becomes eligible for claim submission).
   - If incomplete → tap **Request Revision** and enter clear instructions.

### B. Installer (`installer@amtechev.com`)

1. Receive the **New Job Assigned** notification → open **Job Details**.
2. Use **Open Tracking Maps** for navigation and to mark arrival (_Arrived_) on site.
3. On **Job Details**, upload at least 1 installation photo under **Proof of work (Installation photos)** using **Camera** or **Gallery**.
4. After Installation Admin verifies the job (**Job Verified**), go to **Home** → **Submit a new claim**:
   - **Step 1:** Select the **Verified** job.
   - **Step 2:** Fill in claim details (Basic RM250 is pre-filled; transport supports **Lalamove Rate** estimate, plus material & extra work).
   - **Step 3:** Attach work photos and material purchase receipts.
   - **Step 4:** Review the summary and tap **Submit claim**.
5. Track approval progress in the **Claims** tab and view transfer receipts in **Payments → View payment proof** once paid.

### C. Finance Admin (`finance@amtechev.com`)

1. Log in to the mobile app — you are routed directly to the **Claim Review** tab.
2. Select a **Submitted / Under Review** claim → tap **Inspect Details** to review itemized costs, site photos, and receipts.
3. Tap **Approve & Notify** (or **Request Revision** if corrections are needed).
4. For **Approved** claims, tap **Record Payment** → enter the payment reference number and attach the transfer proof photo → tap **Confirm & Mark Paid**.
