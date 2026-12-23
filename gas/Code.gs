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
const HEADERS = ['報名時間', '課程', '姓名', '聯絡電話', 'Email', '報名人數', '備註', '來源', '原始資料'];

function doGet() {
  return jsonOutput({ ok: true, message: '心悅生活報名服務運作中' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);

  try {
    const data = parseRequest_(e);
    const sheet = getOrCreateSheet_();

    sheet.appendRow([
      new Date(),
      pick_(data, ['course', 'courseName', '課程', '報名課程']),
      pick_(data, ['name', '姓名']),
      pick_(data, ['phone', 'tel', '聯絡電話', '電話']),
      pick_(data, ['email', 'Email', '電子郵件']),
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
