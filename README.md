# math-games（數學小遊戲合集）

按年級分類的互動數學小遊戲合集，包含 **P1（小一）至 S6（中六）** 以及 **SEN（特殊教育需要）** 資料夾，支援 **PWA（Progressive Web App）**，可在 iPad / 手機透過「加入主畫面」以全螢幕 App 方式離線遊玩。

## 目錄結構

- `P1/` – `P6/`：小一至小六數學遊戲
- `S1/` – `S6/`：中一至中六數學遊戲
  - `S1/directed-numbers/`：有向數運算挑戰
- `SEN/`：特殊教育需要數學遊戲
- `index.html`：合集首頁選單（已註冊 PWA `manifest.webmanifest` 與 `sw.js`）
- `icons/`：PWA App 圖示（`icon-180.png`、`icon-192.png`、`icon-512.png`、`icon.svg`）
- `manifest.webmanifest` / `sw.js`：PWA 設定檔與離線快取 Service Worker

## 新增遊戲共同規範（重要）

所有新增到本儲存庫（`<年級>/<遊戲名稱>/index.html`）的遊戲都**必須**符合以下規範：

1. **必須包含「返回主頁」按鈕**：連結至 `../../`（建議在遊戲開始畫面、遊玩介面及結算畫面皆可點擊返回，確保在 iPad 全螢幕 PWA 模式下可隨時回到合集首頁）。
2. **引入 PWA Meta 標籤**：在 `<head>` 加入 `manifest`（`../../manifest.webmanifest`）、`apple-mobile-web-app-capable`、`theme-color` 與 `apple-touch-icon`（`../../icons/icon-180.png`）。
3. **更新目錄與首頁**：更新對應年級資料夾內的 `README.md`，並在根目錄 `index.html` 的 `GAMES` 陣列中新增該遊戲項目。

## 線上遊玩

- 合集首頁：`https://v211dn.github.io/math-games/`
- 有向數運算挑戰：`https://v211dn.github.io/math-games/S1/directed-numbers/`
