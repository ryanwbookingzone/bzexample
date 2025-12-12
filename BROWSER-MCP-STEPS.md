# Browser MCP Automation Steps for FEC Dashboard

## Prerequisites
- Power BI Service access (https://app.powerbi.com)
- Workspace: BZ Report Customer Embed Workspace
- Dataset: Business Intelligence Reporting 1.0
- Browser MCP tools available in Cursor

---

## Step-by-Step Automation


### Page 1: Executive Overview


#### Visual 1: Total Revenue (card)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "card visual button",
    ref: "[data-visual-type='card']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Transactions[Total Revenue]
await browser_click({
    element: "Transactions[Total Revenue] field",
    ref: "[title='Transactions[Total Revenue]']"
});



// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_1_visual_1_card.png"
});
```

**Expected Result:** Total Revenue showing Transactions[Total Revenue]



#### Visual 2: Total Transactions (card)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "card visual button",
    ref: "[data-visual-type='card']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Transactions[Transaction Count]
await browser_click({
    element: "Transactions[Transaction Count] field",
    ref: "[title='Transactions[Transaction Count]']"
});



// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_1_visual_2_card.png"
});
```

**Expected Result:** Total Transactions showing Transactions[Transaction Count]



#### Visual 3: Avg Transaction Value (card)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "card visual button",
    ref: "[data-visual-type='card']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Transactions[Avg Transaction Value]
await browser_click({
    element: "Transactions[Avg Transaction Value] field",
    ref: "[title='Transactions[Avg Transaction Value]']"
});



// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_1_visual_3_card.png"
});
```

**Expected Result:** Avg Transaction Value showing Transactions[Avg Transaction Value]



#### Visual 4: Revenue by Day of Week (barChart)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "barChart visual button",
    ref: "[data-visual-type='barChart']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Calendar[DayOfWeek]
await browser_click({
    element: "Calendar[DayOfWeek] field",
    ref: "[title='Calendar[DayOfWeek]']"
});


// 5. Add additional field: Transactions[Total Revenue]
await browser_click({
    element: "Transactions[Total Revenue] field",
    ref: "[title='Transactions[Total Revenue]']"
});


// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_1_visual_4_barChart.png"
});
```

**Expected Result:** Revenue by Day of Week showing Calendar[DayOfWeek], Transactions[Total Revenue]



#### Visual 5: Revenue Trend (lineChart)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "lineChart visual button",
    ref: "[data-visual-type='lineChart']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Calendar[Date]
await browser_click({
    element: "Calendar[Date] field",
    ref: "[title='Calendar[Date]']"
});


// 5. Add additional field: Transactions[Total Revenue]
await browser_click({
    element: "Transactions[Total Revenue] field",
    ref: "[title='Transactions[Total Revenue]']"
});


// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_1_visual_5_lineChart.png"
});
```

**Expected Result:** Revenue Trend showing Calendar[Date], Transactions[Total Revenue]




---

**Add New Page:**
```typescript
await browser_click({
    element: "Add page button",
    ref: "[aria-label='Add page']"
});
```



### Page 2: Revenue Analysis


#### Visual 1: Revenue by Activity Type (donut)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "donut visual button",
    ref: "[data-visual-type='donut']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Activities[Category]
await browser_click({
    element: "Activities[Category] field",
    ref: "[title='Activities[Category]']"
});


// 5. Add additional field: Transactions[Total Revenue]
await browser_click({
    element: "Transactions[Total Revenue] field",
    ref: "[title='Transactions[Total Revenue]']"
});


// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_2_visual_1_donut.png"
});
```

**Expected Result:** Revenue by Activity Type showing Activities[Category], Transactions[Total Revenue]



#### Visual 2: Revenue by Hour (lineChart)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "lineChart visual button",
    ref: "[data-visual-type='lineChart']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Calendar[Hour]
await browser_click({
    element: "Calendar[Hour] field",
    ref: "[title='Calendar[Hour]']"
});


// 5. Add additional field: Transactions[Total Revenue]
await browser_click({
    element: "Transactions[Total Revenue] field",
    ref: "[title='Transactions[Total Revenue]']"
});


// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_2_visual_2_lineChart.png"
});
```

**Expected Result:** Revenue by Hour showing Calendar[Hour], Transactions[Total Revenue]



#### Visual 3: Revenue by Activity Detail (table)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "table visual button",
    ref: "[data-visual-type='table']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Activities[ActivityName]
await browser_click({
    element: "Activities[ActivityName] field",
    ref: "[title='Activities[ActivityName]']"
});


// 5. Add additional field: Transactions[Total Revenue]
await browser_click({
    element: "Transactions[Total Revenue] field",
    ref: "[title='Transactions[Total Revenue]']"
});

// 5. Add additional field: Transactions[Transaction Count]
await browser_click({
    element: "Transactions[Transaction Count] field",
    ref: "[title='Transactions[Transaction Count]']"
});

// 5. Add additional field: Transactions[Avg Transaction Value]
await browser_click({
    element: "Transactions[Avg Transaction Value] field",
    ref: "[title='Transactions[Avg Transaction Value]']"
});


// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_2_visual_3_table.png"
});
```

**Expected Result:** Revenue by Activity Detail showing Activities[ActivityName], Transactions[Total Revenue], Transactions[Transaction Count], Transactions[Avg Transaction Value]




---

**Add New Page:**
```typescript
await browser_click({
    element: "Add page button",
    ref: "[aria-label='Add page']"
});
```



### Page 3: Customer Analytics


#### Visual 1: Total Customers (card)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "card visual button",
    ref: "[data-visual-type='card']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Customers[Customer Count]
await browser_click({
    element: "Customers[Customer Count] field",
    ref: "[title='Customers[Customer Count]']"
});



// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_3_visual_1_card.png"
});
```

**Expected Result:** Total Customers showing Customers[Customer Count]



#### Visual 2: New Customers (card)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "card visual button",
    ref: "[data-visual-type='card']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Customers[New Customers This Month]
await browser_click({
    element: "Customers[New Customers This Month] field",
    ref: "[title='Customers[New Customers This Month]']"
});



// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_3_visual_2_card.png"
});
```

**Expected Result:** New Customers showing Customers[New Customers This Month]



#### Visual 3: Customer LTV (card)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "card visual button",
    ref: "[data-visual-type='card']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Customers[Lifetime Value]
await browser_click({
    element: "Customers[Lifetime Value] field",
    ref: "[title='Customers[Lifetime Value]']"
});



// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_3_visual_3_card.png"
});
```

**Expected Result:** Customer LTV showing Customers[Lifetime Value]



#### Visual 4: Customer Acquisition Trend (lineChart)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "lineChart visual button",
    ref: "[data-visual-type='lineChart']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Calendar[Month]
await browser_click({
    element: "Calendar[Month] field",
    ref: "[title='Calendar[Month]']"
});


// 5. Add additional field: Customers[New Customers]
await browser_click({
    element: "Customers[New Customers] field",
    ref: "[title='Customers[New Customers]']"
});


// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_3_visual_4_lineChart.png"
});
```

**Expected Result:** Customer Acquisition Trend showing Calendar[Month], Customers[New Customers]



#### Visual 5: Birthday Month Distribution (barChart)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "barChart visual button",
    ref: "[data-visual-type='barChart']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Customers[BirthdayMonth]
await browser_click({
    element: "Customers[BirthdayMonth] field",
    ref: "[title='Customers[BirthdayMonth]']"
});


// 5. Add additional field: Customers[Customer Count]
await browser_click({
    element: "Customers[Customer Count] field",
    ref: "[title='Customers[Customer Count]']"
});


// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_3_visual_5_barChart.png"
});
```

**Expected Result:** Birthday Month Distribution showing Customers[BirthdayMonth], Customers[Customer Count]




---

**Add New Page:**
```typescript
await browser_click({
    element: "Add page button",
    ref: "[aria-label='Add page']"
});
```



### Page 4: Operations Dashboard


#### Visual 1: Labor Cost % of Revenue (gauge)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "gauge visual button",
    ref: "[data-visual-type='gauge']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Labor[Labor Cost Percentage]
await browser_click({
    element: "Labor[Labor Cost Percentage] field",
    ref: "[title='Labor[Labor Cost Percentage]']"
});



// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_4_visual_1_gauge.png"
});
```

**Expected Result:** Labor Cost % of Revenue showing Labor[Labor Cost Percentage]



#### Visual 2: Total Labor Hours (card)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "card visual button",
    ref: "[data-visual-type='card']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Labor[Total Hours]
await browser_click({
    element: "Labor[Total Hours] field",
    ref: "[title='Labor[Total Hours]']"
});



// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_4_visual_2_card.png"
});
```

**Expected Result:** Total Labor Hours showing Labor[Total Hours]



#### Visual 3: Revenue per Labor Hour (card)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "card visual button",
    ref: "[data-visual-type='card']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Labor[Revenue per Hour]
await browser_click({
    element: "Labor[Revenue per Hour] field",
    ref: "[title='Labor[Revenue per Hour]']"
});



// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_4_visual_3_card.png"
});
```

**Expected Result:** Revenue per Labor Hour showing Labor[Revenue per Hour]



#### Visual 4: Labor Cost Trend (lineChart)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "lineChart visual button",
    ref: "[data-visual-type='lineChart']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Calendar[Date]
await browser_click({
    element: "Calendar[Date] field",
    ref: "[title='Calendar[Date]']"
});


// 5. Add additional field: Labor[Total Labor Cost]
await browser_click({
    element: "Labor[Total Labor Cost] field",
    ref: "[title='Labor[Total Labor Cost]']"
});


// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_4_visual_4_lineChart.png"
});
```

**Expected Result:** Labor Cost Trend showing Calendar[Date], Labor[Total Labor Cost]



#### Visual 5: Transactions by Day Part (barChart)

```typescript
// 1. Take snapshot
const snapshot = await browser_snapshot();

// 2. Click visual type
await browser_click({
    element: "barChart visual button",
    ref: "[data-visual-type='barChart']"
});

// 3. Wait for visual to appear
await browser_wait_for({ time: 1 });

// 4. Add field: Calendar[DayPart]
await browser_click({
    element: "Calendar[DayPart] field",
    ref: "[title='Calendar[DayPart]']"
});


// 5. Add additional field: Transactions[Transaction Count]
await browser_click({
    element: "Transactions[Transaction Count] field",
    ref: "[title='Transactions[Transaction Count]']"
});


// 6. Take screenshot to verify
await browser_take_screenshot({
    filename: "page_4_visual_5_barChart.png"
});
```

**Expected Result:** Transactions by Day Part showing Calendar[DayPart], Transactions[Transaction Count]






---

## Save & Export

```typescript
// 1. Save report
await browser_click({
    element: "Save button",
    ref: "[data-testid='save-button']"
});

// 2. Enter name
await browser_type({
    element: "Report name",
    ref: "[data-testid='report-name-input']",
    text: "FEC Management Dashboard",
    submit: true
});

// 3. Take final screenshot
await browser_take_screenshot({
    filename: "dashboard_final.png",
    fullPage: true
});
```

---

## Summary

- **Total Pages:** 4
- **Total Visuals:** 18
- **Estimated Time:** 540 seconds (30s per visual)

**Screenshots Generated:** 22
