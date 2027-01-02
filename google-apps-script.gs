// ══════════════════════════════════════════════════
// Physioyoghealth — Google Sheets Reservation Script
// ══════════════════════════════════════════════════
// Setup:
// 1. Create a new Google Sheet.
// 2. Add these column headers in Row 1 (A1:I1):
//    Timestamp | Source | Service | Specialist | Date | Time | Name | Contact | Notes
// 3. Go to Extensions → Apps Script, paste this code, and click Save.
// 4. Click Deploy → New deployment → Web app
//    - Execute as: Me
//    - Who has access: Anyone
// 5. Copy the Web App URL and paste it into src/data/siteData.js (GOOGLE_SCRIPT_URL).

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date(),
      data.source || 'Website',
      data.service || '',
      data.specialist || 'First Available',
      data.date || '',
      data.time || '',
      data.name || '',
      data.contact || '',
      data.notes || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
