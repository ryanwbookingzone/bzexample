# Programmatic Power BI Report Generation: The "Seed Injection" Strategy

## The Problem
Generating a valid `.pbix` file from scratch is impossible using simple scripts because it requires a proprietary binary file named `DataMashup`. This file contains the connection logic (M code) and is encrypted/obfuscated by Microsoft.

## The Solution: Seed Injection
We can bypass this limitation by using a **"Seed" PBIX file**. This is a valid, blank Power BI report created manually **once**. We can then programmatically "inject" our own Visuals, Layout, and Connection details into this seed file to generate new dashboards automatically.

### Architecture
1.  **Seed File (`base.pbix`)**: A blank Power BI report saved with a Live Connection to *any* dataset. This provides the valid `DataMashup` binary.
2.  **Injection Script**: A Node.js script that:
    *   Unzips the `base.pbix`.
    *   **Injects** the new Dataset ID into `Report/Connections`.
    *   **Injects** the new Dashboard Layout (Visuals, KPIs) into `Report/Layout`.
    *   Re-zips the file.
3.  **Upload**: The script uploads the modified PBIX to the workspace using the Service Principal.

## Instructions for User

### 1. Create the Seed File (One-Time Setup)
1.  Open **Power BI Desktop**.
2.  Click **Get Data** -> **Power BI Datasets**.
3.  Select **ANY** dataset (it doesn't matter which one).
4.  Click **Connect** (Live Connection).
5.  **Do not add any visuals** (keep it blank).
6.  **Save** the file as `base.pbix`.
7.  Place this file in your project at: `templates/base.pbix`.

### 2. Run the Generator
Run the script provided in `scripts/generate-from-template.ts`:
```bash
npx tsx scripts/generate-from-template.ts
```

This will take your `base.pbix`, inject the C-Suite Dashboard layout, and upload it to the "BZ Report Customer Embed Workspace".

## Technical Details
- **Layout JSON**: The script constructs a `layout` object matching the PBI Schema.
- **Connections JSON**: Updates the `ConnectionString` and `PbiServiceModelId` to point to "Business Intelligence Reporting 1.0".
- **Upload**: Uses `POST /imports` which we verified is ALLOWED (400 status previously confirmed permissions).

