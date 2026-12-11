// Customer Scanner: Google Apps Script receiver
var SECRET = 'CHANGE-THIS-SECRET';   // must match the "Secret key" in the app's Admin area
var SHEET  = 'Customers';

function doGet(e) { return out({ok:true, ping:true}); }

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.key !== SECRET) return out({ok:false, error:'key'});
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(SHEET) || ss.insertSheet(SHEET);
    if (sh.getLastRow() === 0) {
      sh.appendRow(['ID','NID','Date of birth','Name (Bangla)','Name (English)','Father','Mother','Address','Collected by','Time']);
      sh.getRange('B:B').setNumberFormat('@');
      sh.setFrozenRows(1);
    }
    var have = sh.getLastRow() > 1 ? sh.getRange(2,1,sh.getLastRow()-1,1).getValues().map(function(r){return r[0];}) : [];
    var added = 0;
    (d.rows || []).forEach(function(r) {
      if (have.indexOf(r.id) < 0) {
        sh.appendRow([r.id, r.nid, r.dob, r.nbn, r.nen, r.fn, r.mn, r.ad, r.by || '', r.time]);
        added++;
      }
    });
    return out({ok:true, added:added});
  } catch (err) {
    return out({ok:false, error:String(err)});
  } finally { lock.releaseLock(); }
}

function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
