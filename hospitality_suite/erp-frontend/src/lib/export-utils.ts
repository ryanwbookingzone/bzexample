/**
 * Export Utilities
 * Functions for exporting data to CSV and PDF formats
 */

/**
 * Convert data array to CSV string
 */
export function convertToCSV(data: any[], columns?: string[]): string {
  if (data.length === 0) {
    return '';
  }

  // Get column headers
  const headers = columns || Object.keys(data[0]);

  // Create CSV header row
  const headerRow = headers.map(escapeCSVValue).join(',');

  // Create data rows
  const dataRows = data.map((row) => {
    return headers
      .map((header) => {
        const value = row[header];
        return escapeCSVValue(value);
      })
      .join(',');
  });

  return [headerRow, ...dataRows].join('\n');
}

/**
 * Escape CSV value (handle commas, quotes, newlines)
 */
function escapeCSVValue(value: any): string {
  if (value === null || value === undefined) {
    return '';
  }

  const stringValue = String(value);

  // If value contains comma, quote, or newline, wrap in quotes and escape existing quotes
  if (stringValue.includes(',') || stringValue.includes('"') || stringValue.includes('\n')) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }

  return stringValue;
}

/**
 * Download CSV file
 */
export function downloadCSV(data: any[], filename: string, columns?: string[]): void {
  const csv = convertToCSV(data, columns);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');

  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

/**
 * Download JSON file
 */
export function downloadJSON(data: any[], filename: string): void {
  const json = JSON.stringify(data, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const link = document.createElement('a');

  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.json`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

/**
 * Copy data to clipboard as CSV
 */
export async function copyToClipboard(data: any[], columns?: string[]): Promise<void> {
  const csv = convertToCSV(data, columns);

  if (navigator.clipboard && navigator.clipboard.writeText) {
    await navigator.clipboard.writeText(csv);
  } else {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = csv;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
  }
}

/**
 * Format data for export (convert dates, numbers, etc.)
 */
export function formatDataForExport(data: any[]): any[] {
  return data.map((row) => {
    const formatted: any = {};

    for (const key in row) {
      const value = row[key];

      // Handle dates
      if (value instanceof Date) {
        formatted[key] = value.toISOString().split('T')[0]; // YYYY-MM-DD
      }
      // Handle booleans
      else if (typeof value === 'boolean') {
        formatted[key] = value ? 'Yes' : 'No';
      }
      // Handle objects/arrays (stringify)
      else if (typeof value === 'object' && value !== null) {
        formatted[key] = JSON.stringify(value);
      }
      // Everything else
      else {
        formatted[key] = value;
      }
    }

    return formatted;
  });
}

/**
 * Print data as table
 */
export function printTable(data: any[], title?: string, columns?: string[]): void {
  const headers = columns || Object.keys(data[0] || {});

  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Please allow popups for printing');
    return;
  }

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>${title || 'Print'}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            margin: 20px;
          }
          h1 {
            font-size: 24px;
            margin-bottom: 20px;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 20px;
          }
          th {
            background-color: #f3f4f6;
            padding: 12px;
            text-align: left;
            border: 1px solid #e5e7eb;
            font-weight: 600;
          }
          td {
            padding: 10px 12px;
            border: 1px solid #e5e7eb;
          }
          tr:nth-child(even) {
            background-color: #f9fafb;
          }
          @media print {
            body {
              margin: 0;
            }
          }
        </style>
      </head>
      <body>
        ${title ? `<h1>${title}</h1>` : ''}
        <table>
          <thead>
            <tr>
              ${headers.map((h) => `<th>${h}</th>`).join('')}
            </tr>
          </thead>
          <tbody>
            ${data
              .map(
                (row) =>
                  `<tr>${headers.map((h) => `<td>${row[h] || ''}</td>`).join('')}</tr>`
              )
              .join('')}
          </tbody>
        </table>
        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
}

/**
 * Export data to PDF
 */
export async function exportToPDF(
  data: Record<string, any>[],
  columns: Array<{ key: string; header: string }>,
  options: {
    title?: string;
    filename?: string;
    orientation?: 'portrait' | 'landscape';
    includeTimestamp?: boolean;
  } = {}
) {
  const {
    title = 'Export',
    filename = 'export.pdf',
    orientation = 'portrait',
    includeTimestamp = true,
  } = options;

  try {
    // Dynamic import to avoid SSR issues
    const { jsPDF } = await import('jspdf');
    const autoTable = (await import('jspdf-autotable')).default;

    // Create new PDF document
    const doc = new jsPDF({
      orientation,
      unit: 'mm',
      format: 'a4',
    });

    // Add title
    doc.setFontSize(18);
    doc.setFont(undefined, 'bold');
    doc.text(title, 14, 20);

    // Add timestamp
    if (includeTimestamp) {
      doc.setFontSize(10);
      doc.setFont(undefined, 'normal');
      doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 28);
    }

    // Prepare table data
    const headers = columns.map((col) => col.header);
    const rows = data.map((row) =>
      columns.map((col) => {
        const value = row[col.key];
        if (value === null || value === undefined) return '';
        if (typeof value === 'object') return JSON.stringify(value);
        return String(value);
      })
    );

    // Add table
    autoTable(doc, {
      head: [headers],
      body: rows,
      startY: includeTimestamp ? 32 : 24,
      theme: 'striped',
      headStyles: {
        fillColor: [59, 130, 246], // primary-500
        textColor: [255, 255, 255],
        fontStyle: 'bold',
        halign: 'left',
      },
      bodyStyles: {
        textColor: [31, 41, 55], // gray-800
      },
      alternateRowStyles: {
        fillColor: [249, 250, 251], // gray-50
      },
      margin: { top: 10, right: 14, bottom: 10, left: 14 },
      styles: {
        fontSize: 9,
        cellPadding: 3,
      },
    });

    // Add page numbers
    const pageCount = (doc as any).internal.getNumberOfPages();
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setFontSize(9);
      doc.setFont(undefined, 'normal');
      doc.text(
        `Page ${i} of ${pageCount}`,
        doc.internal.pageSize.width / 2,
        doc.internal.pageSize.height - 10,
        { align: 'center' }
      );
    }

    // Save the PDF
    doc.save(filename);

    return true;
  } catch (error) {
    console.error('Failed to export PDF:', error);
    throw new Error('PDF export failed');
  }
}

/**
 * Export booking receipt to PDF
 */
export async function exportBookingReceiptToPDF(booking: {
  id: string;
  customerName: string;
  customerEmail?: string;
  date: string;
  activities: Array<{ name: string; price: number; quantity?: number }>;
  addons?: Array<{ name: string; price: number; quantity?: number }>;
  subtotal: number;
  tax?: number;
  total: number;
}) {
  try {
    const { jsPDF } = await import('jspdf');

    const doc = new jsPDF();

    // Header
    doc.setFontSize(24);
    doc.setFont(undefined, 'bold');
    doc.text('BookingZone', 14, 20);

    doc.setFontSize(16);
    doc.text('Booking Receipt', 14, 30);

    // Booking details
    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text(`Booking ID: ${booking.id}`, 14, 40);
    doc.text(`Customer: ${booking.customerName}`, 14, 46);
    if (booking.customerEmail) {
      doc.text(`Email: ${booking.customerEmail}`, 14, 52);
    }
    doc.text(`Date: ${booking.date}`, 14, booking.customerEmail ? 58 : 52);

    let yPos = booking.customerEmail ? 68 : 62;

    // Activities
    doc.setFont(undefined, 'bold');
    doc.text('Activities:', 14, yPos);
    doc.setFont(undefined, 'normal');
    yPos += 6;

    booking.activities.forEach((activity) => {
      const qty = activity.quantity || 1;
      doc.text(
        `${activity.name} x${qty} - $${(activity.price * qty).toFixed(2)}`,
        20,
        yPos
      );
      yPos += 6;
    });

    // Add-ons
    if (booking.addons && booking.addons.length > 0) {
      yPos += 4;
      doc.setFont(undefined, 'bold');
      doc.text('Add-ons:', 14, yPos);
      doc.setFont(undefined, 'normal');
      yPos += 6;

      booking.addons.forEach((addon) => {
        const qty = addon.quantity || 1;
        doc.text(
          `${addon.name} x${qty} - $${(addon.price * qty).toFixed(2)}`,
          20,
          yPos
        );
        yPos += 6;
      });
    }

    // Totals
    yPos += 4;
    doc.line(14, yPos, 196, yPos);
    yPos += 6;

    doc.text(`Subtotal: $${booking.subtotal.toFixed(2)}`, 14, yPos);
    yPos += 6;

    if (booking.tax) {
      doc.text(`Tax: $${booking.tax.toFixed(2)}`, 14, yPos);
      yPos += 6;
    }

    doc.setFont(undefined, 'bold');
    doc.setFontSize(12);
    doc.text(`Total: $${booking.total.toFixed(2)}`, 14, yPos);

    // Footer
    doc.setFontSize(8);
    doc.setFont(undefined, 'normal');
    doc.text(
      'Thank you for your business!',
      doc.internal.pageSize.width / 2,
      doc.internal.pageSize.height - 20,
      { align: 'center' }
    );

    // Save
    doc.save(`booking-${booking.id}.pdf`);

    return true;
  } catch (error) {
    console.error('Failed to export booking receipt:', error);
    throw new Error('Receipt export failed');
  }
}

