/**
 * Jam Space — Google Sheets webhook for every website form.
 *
 * WHAT IT DOES
 *   payload has bookingId    → "Session Bookings" tab (one row per booking, updated in place)
 *   payload has subscriberId → "Newsletter Subscribers" tab
 *   payload has submissionId → Contact / Leads tab (the original 13 columns stay where
 *                              they are; every other form field gets its own column after)
 *   anything else            → rejected, nothing is written
 *
 * INSTALL — do this BEFORE deploying the website. The previous script doesn't know
 * about bookings and would add a near-blank row to the Leads tab for each one.
 *   1. Open the leads spreadsheet → Extensions → Apps Script.
 *   2. Replace the existing code with this file and save.
 *   3. Deploy → Manage deployments → Edit (pencil) → Version: "New version" → Deploy.
 *      Editing the existing deployment keeps the same URL, so .env doesn't change.
 *      Execute as: Me. Who has access: Anyone.
 *   4. In the editor pick "setup" next to Run and press Run once. It creates every tab
 *      and column right away (otherwise the first submission does). Approve if asked.
 *
 * .env (and the same variables in Vercel → Settings → Environment Variables)
 *   GOOGLE_SHEET_WEBHOOK_URL          the web app URL ending in /exec
 *   GOOGLE_SHEET_BOOKING_WEBHOOK_URL  optional — only to keep bookings in a different
 *                                     spreadsheet (install this script there too)
 *
 * UPGRADING AN EXISTING SHEET
 *   Redeploy (step 3) and run "setup" once (step 4). The "Session Date", "Session Day"
 *   and "Session Time" columns are added after the last column of "Session Bookings";
 *   existing rows and columns stay exactly where they are. Older bookings keep those
 *   cells empty.
 *
 * EDITING THE SHEET
 *   Bookings columns are found by header name: you can reorder them or add your own,
 *   but don't rename the headers below. Anyone with the webhook URL can add rows, so
 *   treat it like a password.
 */

var BOOKINGS_SHEET = "Session Bookings";
var NEWSLETTER_SHEET = "Newsletter Subscribers";
// Leave "" to keep using the first tab, or set a tab name, e.g. "Lead Register".
var LEADS_SHEET = "";

var TIMEZONE = "Asia/Dhaka";
var PAID = "Payment Done";
var NOT_PAID = "Payment Not Done";
// Filled in on update when still empty (a row added before these columns existed).
var BOOKING_SESSION_HEADERS = ["Session Date", "Session Day", "Session Time"];

// On a new tab the columns follow this order. On an existing tab, headers it is missing
// (e.g. the Session columns) are added after its last column — existing rows don't move.
var BOOKING_HEADERS = [
  "Booking ID", "Created At", "Session Date", "Session Day", "Session Time",
  "Name", "Phone", "Email", "Project Location", "Notes",
  "Amount", "Currency", "Booking Status", "Payment Status",
  "Paid At", "Paid Amount", "Paid Currency", "Payment Method",
  "Bank Transaction ID", "Validation ID", "Transaction Date",
  "Failed At", "Cancelled At",
  "UTM Source", "UTM Medium", "UTM Campaign", "UTM Content", "UTM Term",
  "Landing Page", "Referrer", "First Seen", "Last Updated"
];

// The first 13 columns are written by position, exactly as before. These names are only
// filled in where the header cell is empty — your own names are kept.
var LEAD_HEADERS = [
  "Lead ID", "Created Date / Time", "Name", "Phone", "Email", "Project Type", "Location",
  "Budget", "Expected Start", "Tracked Source", "Tracked Campaign", "Notes", "Status"
];

// Service-specific fields: key in src/lib/data/contactForm.ts → column header.
// A field missing from this list still shows up in "Service Details".
var LEAD_DETAIL_HEADERS = {
  spaceType: "Space Type",
  areas: "Areas to Be Designed",
  propertyStatus: "Property Status",
  approximateArea: "Approximate Area (SQ FT)",
  buildingType: "Building Type",
  designScope: "Design Scope",
  furnitureType: "Furniture Type",
  furnitureRequirement: "Furniture Requirement",
  quantity: "Quantity",
  installationRequired: "Installation Required",
  servicesRequired: "Service Required",
  floorPlanAvailable: "Floor Plan Available?",
  projectStatus: "Project Status"
};

var LEAD_EXTRA_HEADERS = ["Service Details"]
  .concat(Object.keys(LEAD_DETAIL_HEADERS).map(function (key) { return LEAD_DETAIL_HEADERS[key]; }))
  .concat(["UTM Medium", "UTM Content", "UTM Term", "Landing Page", "Referrer", "First Seen"]);

var NEWSLETTER_HEADERS = [
  "Subscriber ID", "Created At", "Email", "Status",
  "UTM Source", "UTM Medium", "UTM Campaign", "UTM Content", "UTM Term",
  "Landing Page", "Referrer", "First Seen"
];

/** Run once from the editor: creates every tab and column without adding any data. */
function setup() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  prepareLeads_(leadsSheet_(ss));
  columnMap_(getOrCreateSheet_(ss, BOOKINGS_SHEET, BOOKING_HEADERS), BOOKING_HEADERS);
  columnMap_(getOrCreateSheet_(ss, NEWSLETTER_SHEET, NEWSLETTER_HEADERS), NEWSLETTER_HEADERS);
}

function doPost(e) {
  // One request at a time, so two callbacks for a booking can't both add a row.
  var lock = LockService.getScriptLock();
  var locked = false;
  try {
    var data = JSON.parse(e.postData.contents);
    lock.waitLock(8000); // the website gives up after 10 seconds
    locked = true;

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var outcome;
    if (data.bookingId) {
      outcome = saveBooking_(ss, data);
    } else if (data.subscriberId) {
      outcome = saveSubscriber_(ss, data);
    } else if (data.submissionId) {
      outcome = saveLead_(ss, data);
    } else {
      throw new Error("Payload has no submissionId, bookingId or subscriberId");
    }

    SpreadsheetApp.flush(); // write everything before the next request gets the lock
    return json_({ result: "success", action: outcome });
  } catch (error) {
    return json_({ result: "error", error: String(error) });
  } finally {
    if (locked) lock.releaseLock();
  }
}

/* ------------------------------ Contact / Leads ------------------------------ */

function saveLead_(ss, data) {
  var sheet = leadsSheet_(ss);
  var columns = prepareLeads_(sheet);
  var attribution = data.attribution || {};

  var row = [
    text_(data.submissionId),
    Utilities.formatDate(new Date(), TIMEZONE, "yyyy-MM-dd HH:mm:ss"),
    text_(data.name),
    text_(data.phone),
    text_(data.email),
    text_(data.projectType),
    text_(data.location),
    text_(data.budget),
    text_(data.expectedStart),
    text_(attribution.utm_source || "unattributed / unknown"),
    text_(attribution.utm_campaign || "unattributed / unknown"),
    text_(data.notes),
    "New"
  ];
  while (row.length < sheet.getLastColumn()) row.push("");

  var extra = {
    "Service Details": text_(data.serviceDetailsSummary),
    "UTM Medium": text_(attribution.utm_medium),
    "UTM Content": text_(attribution.utm_content),
    "UTM Term": text_(attribution.utm_term),
    "Landing Page": text_(attribution.landing_page),
    "Referrer": text_(attribution.referrer),
    "First Seen": date_(attribution.first_seen)
  };
  var details = data.serviceDetails || {};
  Object.keys(LEAD_DETAIL_HEADERS).forEach(function (key) {
    var value = details[key];
    extra[LEAD_DETAIL_HEADERS[key]] = text_(Array.isArray(value) ? value.join(", ") : value);
  });
  Object.keys(extra).forEach(function (header) {
    row[columns[header] - 1] = extra[header];
  });

  sheet.appendRow(row);
  return "inserted";
}

/**
 * Makes sure the Leads tab has a header row and a column for every form field.
 * Existing headers and rows are kept. Returns header → column for the extra fields.
 */
function prepareLeads_(sheet) {
  if (/^JS-\d{8}-/.test(String(sheet.getRange(1, 1).getValue()))) {
    sheet.insertRowBefore(1); // row 1 was a lead: the tab had no header row
  }
  var width = LEAD_HEADERS.length;
  ensureColumns_(sheet, width);
  var existing = sheet.getRange(1, 1, 1, width).getValues()[0];
  for (var i = 0; i < width; i++) {
    if (String(existing[i]).trim() === "") {
      sheet.getRange(1, i + 1).setValue(LEAD_HEADERS[i]).setFontWeight("bold");
    }
  }
  // Extra fields only use columns after the original 13, so they can't overwrite them.
  return columnMap_(sheet, LEAD_EXTRA_HEADERS, width);
}

/** The configured tab, or the first one that isn't a tab this script created. */
function leadsSheet_(ss) {
  if (LEADS_SHEET) {
    var named = ss.getSheetByName(LEADS_SHEET);
    if (!named) throw new Error('Tab "' + LEADS_SHEET + '" not found');
    return named;
  }
  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    var name = sheets[i].getName();
    if (name !== BOOKINGS_SHEET && name !== NEWSLETTER_SHEET) return sheets[i];
  }
  return ss.insertSheet("Lead Register");
}

/* ------------------------------ Book a Session ------------------------------- */

function saveBooking_(ss, data) {
  var sheet = getOrCreateSheet_(ss, BOOKINGS_SHEET, BOOKING_HEADERS);
  var columns = columnMap_(sheet, BOOKING_HEADERS);
  var row = findRow_(sheet, columns["Booking ID"], data.bookingId);

  if (!row) {
    var values = bookingFormValues_(data);
    merge_(values, bookingPaymentValues_(data));
    appendValues_(sheet, columns, values);
    return "inserted";
  }

  // Already on the sheet: only payment columns change, so edits made by the team
  // to names, notes etc. stay. A paid booking is never set back to not paid.
  var filled = fillBlankValues_(sheet, columns, row, sessionValues_(data), BOOKING_SESSION_HEADERS);
  var currentStatus = String(sheet.getRange(row, columns["Payment Status"]).getValue());
  if (data.action !== "update_payment" || (currentStatus === PAID && data.paymentStatus !== PAID)) {
    return filled ? "updated" : "unchanged";
  }
  updateValues_(sheet, columns, row, bookingPaymentValues_(data));
  return "updated";
}

function bookingFormValues_(data) {
  var values = {
    "Booking ID": text_(data.bookingId),
    "Created At": date_(data.createdAt),
    "Name": text_(data.name),
    "Phone": text_(data.phone),
    "Email": text_(data.email),
    "Project Location": text_(data.location),
    "Notes": text_(data.notes),
    "Amount": number_(data.amount),
    "Currency": text_(data.currency)
  };
  merge_(values, sessionValues_(data));
  merge_(values, attributionValues_(data.attribution));
  return values;
}

/** The date + time slot the client picked (Asia/Dhaka), e.g. 2026-12-06 / Sunday / 10:00 AM – 11:00 AM. */
function sessionValues_(data) {
  return {
    "Session Date": text_(data.sessionDate),
    "Session Day": text_(data.sessionDay),
    "Session Time": text_(data.sessionTime)
  };
}

function bookingPaymentValues_(data) {
  var payment = data.payment || {};
  var paid = data.paymentStatus === PAID;
  var values = {
    "Booking Status": text_(data.status),
    "Payment Status": paid ? PAID : NOT_PAID,
    "Last Updated": date_(new Date().toISOString())
  };
  if (paid) {
    values["Paid At"] = date_(data.paidAt);
    values["Paid Amount"] = number_(payment.amount || data.amount);
    values["Paid Currency"] = text_(payment.currency || data.currency);
    values["Payment Method"] = text_(payment.cardType);
    values["Bank Transaction ID"] = text_(payment.bankTranId);
    values["Validation ID"] = text_(payment.valId);
    values["Transaction Date"] = text_(payment.tranDate);
  }
  if (data.failedAt) values["Failed At"] = date_(data.failedAt);
  if (data.cancelledAt) values["Cancelled At"] = date_(data.cancelledAt);
  return values;
}

/* --------------------------------- Newsletter -------------------------------- */

function saveSubscriber_(ss, data) {
  var sheet = getOrCreateSheet_(ss, NEWSLETTER_SHEET, NEWSLETTER_HEADERS);
  var columns = columnMap_(sheet, NEWSLETTER_HEADERS);
  if (findRow_(sheet, columns["Email"], data.email)) return "unchanged";

  var values = {
    "Subscriber ID": text_(data.subscriberId),
    "Created At": date_(data.createdAt),
    "Email": text_(data.email),
    "Status": text_(data.status)
  };
  merge_(values, attributionValues_(data.attribution));
  appendValues_(sheet, columns, values);
  return "inserted";
}

/* ----------------------------------- Helpers --------------------------------- */

function attributionValues_(attribution) {
  var a = attribution || {};
  return {
    "UTM Source": text_(a.utm_source),
    "UTM Medium": text_(a.utm_medium),
    "UTM Campaign": text_(a.utm_campaign),
    "UTM Content": text_(a.utm_content),
    "UTM Term": text_(a.utm_term),
    "Landing Page": text_(a.landing_page),
    "Referrer": text_(a.referrer),
    "First Seen": date_(a.first_seen)
  };
}

function getOrCreateSheet_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) sheet = ss.insertSheet(name, ss.getSheets().length); // last, so leads stay first
  if (sheet.getLastRow() === 0) {
    ensureColumns_(sheet, headers.length);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** New tabs have 26 columns (A–Z); writing past the last one is an error. */
function ensureColumns_(sheet, count) {
  var max = sheet.getMaxColumns();
  if (count > max) sheet.insertColumnsAfter(max, count - max);
}

/**
 * Header name → column number, ignoring the first `skip` columns. Headers that
 * are missing are added at the end.
 */
function columnMap_(sheet, headers, skip) {
  var existing = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var map = {};
  for (var i = skip || 0; i < existing.length; i++) {
    var header = String(existing[i]).trim();
    if (header && !map[header]) map[header] = i + 1;
  }
  var last = existing.length;
  headers.forEach(function (header) {
    if (map[header]) return;
    last++;
    ensureColumns_(sheet, last);
    sheet.getRange(1, last).setValue(header).setFontWeight("bold");
    map[header] = last;
  });
  return map;
}

/** Row number holding `value` in the column, or 0. */
function findRow_(sheet, column, value) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return 0;
  var values = sheet.getRange(2, column, lastRow - 1, 1).getValues();
  for (var i = 0; i < values.length; i++) {
    if (String(values[i][0]).trim() === String(value)) return i + 2;
  }
  return 0;
}

function appendValues_(sheet, columns, values) {
  var row = [];
  for (var i = 0; i < sheet.getLastColumn(); i++) row.push("");
  Object.keys(values).forEach(function (header) {
    row[columns[header] - 1] = values[header];
  });
  sheet.appendRow(row);
}

/** Writes only into cells that are still empty; returns whether anything was written. */
function fillBlankValues_(sheet, columns, row, values, headers) {
  var wrote = false;
  headers.forEach(function (header) {
    if (!values[header] || !columns[header]) return;
    var cell = sheet.getRange(row, columns[header]);
    if (String(cell.getValue()).trim() === "") {
      cell.setValue(values[header]);
      wrote = true;
    }
  });
  return wrote;
}

function updateValues_(sheet, columns, row, values) {
  Object.keys(values).forEach(function (header) {
    sheet.getRange(row, columns[header]).setValue(values[header]);
  });
}

function merge_(target, source) {
  Object.keys(source).forEach(function (key) {
    target[key] = source[key];
  });
}

/**
 * Forces plain text with a leading apostrophe (not shown in the cell). Stops
 * visitors from injecting formulas, and keeps the 0 / + of phone numbers.
 */
function text_(value) {
  if (value === undefined || value === null || value === "") return "";
  return "'" + String(value);
}

function number_(value) {
  var number = Number(value);
  return isNaN(number) ? "" : number;
}

/** ISO timestamp → Dhaka time, or "" when it isn't a date. */
function date_(value) {
  if (!value) return "";
  var date = new Date(value);
  return isNaN(date.getTime()) ? "" : Utilities.formatDate(date, TIMEZONE, "yyyy-MM-dd HH:mm:ss");
}

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}
