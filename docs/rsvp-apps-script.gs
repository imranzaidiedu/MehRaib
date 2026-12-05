// RSVP receiver: Google Sheet > Extensions > Apps Script, paste this, then
// Deploy > New deployment > Web app (Execute as: Me, Access: Anyone).
// Copy the /exec URL into rsvpEndpoint in src/config/invitation.ts.
function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName("RSVP") || ss.insertSheet("RSVP");
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Guest", "Nikah", "Mehndi", "Wedding", "Message"]);
  }
  var p = e.parameter;
  sheet.appendRow([new Date(), p.guest, p.nikah || "", p.mehndi || "", p.wedding || "", p.message || ""]);
  return ContentService.createTextOutput("ok");
}
