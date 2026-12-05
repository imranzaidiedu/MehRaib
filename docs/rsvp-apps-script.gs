// RSVP receiver for the separate RSVP-Responses workbook.
// Open that workbook > Extensions > Apps Script, paste this, then
// Deploy > New deployment > Web app (Execute as: Me, Access: Anyone).
// Copy the /exec URL into rsvpEndpoint in src/config/invitation.ts.
var RSVP_SHEET_ID = "1HHGkKTV5wHmOwEBa3zye7KIZtcrP32-HX41-E7MWLQM";
var RSVP_TAB_NAME = "Sheet1";

function doPost(e) {
  var sheet = SpreadsheetApp.openById(RSVP_SHEET_ID).getSheetByName(RSVP_TAB_NAME);
  if (!sheet) throw new Error("Missing worksheet: " + RSVP_TAB_NAME);
  if (sheet.getLastRow() === 0) sheet.appendRow(["Name", "Number of guests"]);

  var name = String(e.parameter.name || "").trim();
  var guests = Math.max(0, parseInt(e.parameter.numberOfGuests || "0", 10) || 0);
  if (!name) return ContentService.createTextOutput("Name is required");

  // Keep these values aligned with the sheet's existing two columns.
  sheet.appendRow([name, guests]);
  return ContentService.createTextOutput("ok");
}
