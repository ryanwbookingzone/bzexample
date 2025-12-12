# United Skates: Executive Dashboard Build Guide
## Step-by-Step Instructions for Power BI Desktop

### 1. Connect to Data
1.  Open **Power BI Desktop**.
2.  Get Data -> **Power BI Datasets** (or "Data Hub").
3.  Select **Business Intelligence Reporting 1.0** (Workspace: BZ Report Customer Embed Workspace).
4.  Click **Connect**.

### 2. Verify New Measures
Look in the **Fields** pane on the right. Find the table `square transaction` (where we deployed the measures).
Verify you see:
*   `Total Revenue Unified`
*   `PerCap`
*   `Labor Percentage`
*   `Sales Per Labor Hour (SPLH)`

### 3. Build "Executive Overview" Tab

#### **A. KPI Cards (Top Row)**
1.  **Visual:** Card
    *   **Field:** `Total Revenue Unified`
    *   **Title:** Total Revenue (YTD)
2.  **Visual:** Card
    *   **Field:** `PerCap`
    *   **Title:** Avg Revenue Per Guest
3.  **Visual:** Card
    *   **Field:** `Labor Percentage`
    *   **Title:** Labor Cost % (Target: <25%)
    *   **Conditional Formatting:** Text Color -> Red if > 0.25, Green if < 0.25.

#### **B. Revenue Trends (Middle Left)**
1.  **Visual:** Line and Clustered Column Chart
    *   **X-Axis:** `Dim_Date[Date]` (or Month)
    *   **Column Y-Axis:** `Total Revenue Unified`
    *   **Line Y-Axis:** `Labor Percentage`
    *   **Insight:** Watch for revenue spikes vs. labor efficiency.

#### **C. Product Mix (Middle Right)**
1.  **Visual:** Donut Chart
    *   **Legend:** `bookingitems[planType]` (or Product Category)
    *   **Values:** `Total Revenue Unified`
    *   **Insight:** See Arcade vs. Party vs. Cafe split.

#### **D. Party Performance (Bottom)**
1.  **Visual:** Matrix
    *   **Rows:** `bookingitems[outletName]` (Location)
    *   **Values:** `Total Revenue Unified`, `PerCap`, `Party Upsell Rate` (if available).

### 4. Build "Labor Efficiency" Tab

#### **A. SPLH Analysis**
1.  **Visual:** Bar Chart
    *   **Y-Axis:** `square shift[employee_name]` (or Department)
    *   **X-Axis:** `Sales Per Labor Hour (SPLH)`
    *   **Insight:** Identify high-performing staff or departments.

### 5. Publish
1.  Save as `UnitedSkates_Executive_Dashboard.pbix`.
2.  Click **Publish**.
3.  Select **BZ Report Customer Embed Workspace**.
4.  Open Power BI Service to view the live dashboard.

