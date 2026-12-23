# 心悅生活｜一頁式網站前端

溫馨療癒風格的一頁式網站，包含課程行事曆與報名表單。點「立即報名」會進入報名頁面，送出後透過 Google Apps Script（GAS）寫入 Google 試算表「心悅生活報名名單」。

## 檔案結構

- `index.html`：首頁與報名頁（以 `#register` 切換）
- `assets/styles.css`：奶油米白、鼠尾草綠、陶土橘與金色的水彩療癒風格
- `assets/app.js`：課程行事曆、報名表單邏輯與 GAS 串接設定
- `gas/Code.gs`：Google Apps Script 後端程式（部署在試算表的 Apps Script 專案）

## 新增課程

編輯 `assets/app.js` 裡的 `COURSES` 陣列，複製一筆物件並修改日期、時間、主題等內容，行事曆與報名選單會自動更新。

## GAS 串接

`assets/app.js` 的 `GAS_URL` 是已部署的 Apps Script 網頁應用程式網址。報名表單以 JSON 送出，GAS 會把資料寫入試算表的「報名名單」工作表。

若要重新部署 GAS：在試算表中開啟「擴充功能 → Apps Script」，貼上 `gas/Code.gs`，部署為網頁應用程式（執行身分：我；存取權：所有人），再把新的 `/exec` 網址更新到 `GAS_URL`。

## 本機預覽

直接用瀏覽器開啟 `index.html`，或在資料夾執行：

```bash
python3 -m http.server 8000
```

再開啟 http://localhost:8000
