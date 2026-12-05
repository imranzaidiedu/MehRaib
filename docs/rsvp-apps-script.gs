// RSVP receiver for the RSVP-Responses workbook.
//
// One-time setup (see SETUP.md section 7):
//   1. Open the RSVP-Responses sheet > Extensions > Apps Script.
//   2. Replace the sample code with this whole file and click Save.
//   3. Deploy > New deployment > type "Web app":
//        Execute as: Me      Who has access: Anyone
//   4. Authorise when Google asks, then copy the Web app URL (ends in /exec)
//      into rsvpEndpoint in src/config/invitation.ts.
//
// Each RSVP adds one new row: the guest's name under "Name" and the party size
// under "Number of guests" (0 when they decline every event shown to them).

var RSVP_SHEET_ID = "1HHGkKTV5wHmOwEBa3zye7KIZtcrP32-HX41-E7MWLQM";
var RSVP_TAB_NAME = "Sheet1";
var HEADERS = ["Name", "Number of guests"];

function getSheet_() {
  var book = SpreadsheetApp.openById(RSVP_SHEET_ID);
  // Prefer the named tab; fall back to the first tab if it was renamed.
  return book.getSheetByName(RSVP_TAB_NAME) || book.getSheets()[0];
}

// Finds the Name / Number of guests columns by their header text, so the
// columns can be moved without breaking anything. Adds headers if missing.
function getColumns_(sheet) {
  if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
  var width = Math.max(sheet.getLastColumn(), HEADERS.length);
  var header = sheet.getRange(1, 1, 1, width).getValues()[0].map(function (cell) {
    return String(cell).trim().toLowerCase();
  });
  var nameCol = header.indexOf("name") + 1 || 1;
  var guestsCol = header.indexOf("number of guests") + 1 || 2;
  return { name: nameCol, guests: guestsCol, width: Math.max(width, nameCol, guestsCol) };
}

// Stops a typed name such as "=SUM(...)" being treated as a formula.
function safeText_(value) {
  var text = String(value || "").replace(/\s+/g, " ").trim().slice(0, 120);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function json_(data) {
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  var params = (e && e.parameter) || {};
  var name = safeText_(params.name);
  if (!name) return json_({ ok: false, error: "Name is required" });
  var guests = Math.min(50, Math.max(0, parseInt(params.numberOfGuests, 10) || 0));

  var lock = LockService.getScriptLock();
  lock.waitLock(20000); // two guests submitting at once still get separate rows
  try {
    var sheet = getSheet_();
    var cols = getColumns_(sheet);
    var row = new Array(cols.width).fill("");
    row[cols.name - 1] = name;
    row[cols.guests - 1] = guests;
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }
  return json_({ ok: true });
}

// Opening the /exec URL in a browser shows this, which confirms the deployment works.
function doGet() {
  return json_({ ok: true, message: "RSVP endpoint is live" });
}
