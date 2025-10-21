/**
 * Google Apps Script Web App to receive leads (email) and append to Google Sheets.
 * Steps to use:
 * 1. Create a new Google Sheet.
 * 2. Extensions -> Apps Script. Replace code with this script.
 * 3. Replace 'REPLACE_WITH_SPREADSHEET_ID' with your sheet ID.
 * 4. Save and Deploy -> New deployment -> Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 5. Copy the Web App URL and paste into the site's SCRIPT_URL variable.
 */
function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var email = data.email;
    if (!email) {
      return ContentService.createTextOutput(JSON.stringify({result:'error', message:'no email'})).setMimeType(ContentService.MimeType.JSON);
    }
    var ss = SpreadsheetApp.openById('REPLACE_WITH_SPREADSHEET_ID');
    var sheet = ss.getSheetByName('Sheet1');
    if (!sheet) {
      sheet = ss.insertSheet('Sheet1');
      sheet.appendRow(['Timestamp','Email']);
    }
    sheet.appendRow([new Date(), email]);
    return ContentService.createTextOutput(JSON.stringify({result:'success'})).setMimeType(ContentService.MimeType.JSON);
  } catch (f) {
    return ContentService.createTextOutput(JSON.stringify({result:'error', message: f.toString()})).setMimeType(ContentService.MimeType.JSON);
  }
}