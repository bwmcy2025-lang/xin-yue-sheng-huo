/**
 * 心悅生活｜報名表單 GAS 串接
 *
 * 使用方式：
 * 1. 建立一份 Google 試算表，開啟「擴充功能 → Apps Script」
 * 2. 貼上這份程式碼並儲存
 * 3. 點「部署 → 新增部署作業 → 網頁應用程式」
 * 4. 執行身分選「我」，存取權選「所有人」
 * 5. 複製部署後的網頁應用程式 URL，交給 Muse 或貼到網站管理區
 */

const SHEET_NAME = '報名名單';
const HEADERS = ['報名時間', '課程', '姓名', '聯絡電話', 'Line ID', '報名人數', '備註', '來源', '原始資料'];
const CAPACITY = 999999; // 已取消報名人數名額上限

function doGet(e) {
  if (e && e.parameter && e.parameter.action === 'counts') {
    return jsonOutput({ ok: true, capacity: CAPACITY, counts: registrationCounts_() });
  }
  return jsonOutput({ ok: true, message: '心悅生活報名服務運作中' });
}

function registrationCounts_() {
  const sheet = getOrCreateSheet_();
  const counts = {};
  if (sheet.getLastRow() < 2) return counts;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, HEADERS.length).getValues();
  rows.forEach(function(row) {
    const course = String(row[1] || '').trim();
    const name = String(row[2] || '');
    if (!course || course.indexOf('測試') !== -1 || name.indexOf('測試') !== -1) return;
    const people = Number(row[5]) || 1;
    counts[course] = (counts[course] || 0) + people;
  });
  return counts;
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    const data = parseRequest_(e);
    const sheet = getOrCreateSheet_();
    const courseName = pick_(data, ['course', 'courseName', '課程', '報名課程']);
    const people = Number(pick_(data, ['participants', 'people', 'count', '報名人數', '人數'])) || 1;
    const phoneValue = String(pick_(data, ['phone', 'tel', '聯絡電話', '電話']) || '').trim();
    const lineValue = String(pick_(data, ['lineId', 'line', 'Line ID', 'email', 'Email']) || '').trim();
    if (!phoneValue && !lineValue) {
      return jsonOutput({ ok: false, message: '請填寫聯絡電話或 Line ID，擇一填寫即可。' });
    }
    const already = registrationCounts_()[courseName] || 0;
    if (courseName && already + people > CAPACITY) {
      return jsonOutput({ ok: false, full: true, remaining: Math.max(0, CAPACITY - already), message: '此課程名額不足，剩下 ' + Math.max(0, CAPACITY - already) + ' 位。' });
    }

    sheet.appendRow([
      new Date(),
      pick_(data, ['course', 'courseName', '課程', '報名課程']),
      pick_(data, ['name', '姓名']),
      pick_(data, ['phone', 'tel', '聯絡電話', '電話']),
      pick_(data, ['lineId', 'line', 'Line ID', 'email', 'Email']),
      pick_(data, ['participants', 'people', 'count', '報名人數', '人數']),
      pick_(data, ['note', 'notes', 'message', '備註']),
      pick_(data, ['source', '來源']) || '心悅生活網站',
      JSON.stringify(data)
    ]);

    return jsonOutput({ ok: true, message: '報名成功' });
  } catch (error) {
    return jsonOutput({ ok: false, message: String(error && error.message ? error.message : error) });
  } finally {
    lock.releaseLock();
  }
}

function parseRequest_(e) {
  if (!e) return {};

  if (e.postData && e.postData.contents) {
    const type = String(e.postData.type || '').toLowerCase();
    const contents = String(e.postData.contents || '');

    if (type.indexOf('application/json') !== -1 || contents.trim().charAt(0) === '{') {
      try {
        return JSON.parse(contents);
      } catch (error) {
        // Fall through to form parameters.
      }
    }
  }

  return e.parameter || {};
}

function pick_(data, keys) {
  for (let i = 0; i < keys.length; i++) {
    const value = data[keys[i]];
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      return value;
    }
  }
  return '';
}

function getOrCreateSheet_() {
  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold')
      .setBackground('#e8ded0');
    sheet.setFrozenRows(1);
  }

  return sheet;
}

function jsonOutput(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
