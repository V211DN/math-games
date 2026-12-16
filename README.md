# math-games（數學小遊戲合集）

按年級分類的互動數學小遊戲合集，包含 **P1（小一）至 S6（中六）** 以及 **SEN（特殊教育需要）** 資料夾，支援 **PWA（Progressive Web App）**，可在 iPad / 手機透過「加入主畫面」以全螢幕 App 方式離線遊玩。

## 目錄結構

- `P1/` – `P6/`：小一至小六數學遊戲
- `S1/` – `S6/`：中一至中六數學遊戲
  - `S1/directed-numbers/`：有向數運算挑戰
- `Cross-Grade/`：跨年級綜合數學遊戲
  - `Cross-Grade/math-escape-room/`：數學密室逃脫：神探書房（S1–S3 初中 / S1–S6 DSE 雙程度＋中英切換）
- `SEN/`：特殊教育需要數學遊戲
- `index.html`：合集首頁選單（已註冊 PWA `manifest.webmanifest` 與 `sw.js`）
- `icons/`：PWA App 圖示（`icon-180.png`、`icon-192.png`、`icon-512.png`、`icon.svg`）
- `manifest.webmanifest` / `sw.js`：PWA 設定檔與離線快取 Service Worker

## 新增遊戲共同規範（重要）

所有新增到本儲存庫（`<年級>/<遊戲名稱>/index.html`）的遊戲都**必須**符合以下規範：

1. **統一「返回主頁」按鈕**：
   - 字眼一律統一為 **`← 返回主頁`**（連結至 `../../`）。
   - 位置一律放在**遊戲主卡片外方的左上角頂部列（topbar）**，不要融入遊戲卡片內部；結算畫面亦可同步保留 `← 返回主頁` 按鈕。
2. **引入 PWA Meta 標籤**：在 `<head>` 加入 `manifest`（`../../manifest.webmanifest`）、`apple-mobile-web-app-capable`、`theme-color` 與 `apple-touch-icon`（`../../icons/icon-180.png`）。
3. **更新目錄與首頁**：
   - 更新對應年級資料夾內的 `README.md`。
   - 為新遊戲生成（或從遊戲內場景圖裁切）一張**「符合該遊戲本身美術風格、無文字」**的橫向封面圖（建議裁切壓縮為 `640×320` JPEG，存於 `covers/<遊戲名稱>.jpg`），並將路徑加入 `sw.js` 的 `CORE_ASSETS`（同時遞增 `CACHE_NAME`）。
   - 在根目錄 `index.html` 的 `GAMES` 陣列中新增該遊戲項目（填寫 `title`、`grade`、`topic`、`path`、`cover` 與 `addedAt` ISO 時間戳；若暫無封面圖可留空，首頁會自動使用無圖手帳備援樣式）。

## 線上遊玩

- 合集首頁：`https://v211dn.github.io/math-games/`
- 有向數運算挑戰：`https://v211dn.github.io/math-games/S1/directed-numbers/`
- 數學密室逃脫：神探書房：`https://v211dn.github.io/math-games/Cross-Grade/math-escape-room/`
