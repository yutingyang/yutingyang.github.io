# 網站建置計畫

## 目標
在 `yutingyang.github.io` 上做一個**純靜態**的個人網站：只用 HTML / CSS / 原生 JS，
不引入 Node.js、npm、Webpack 等建置流程，改動檔案後直接 commit / push 即完成部署
（GitHub Pages 直接讀取 repo 內容）。

## 三個參考來源，各取什麼

| 來源 | 取用重點 |
|---|---|
| **Themefisher Focus (Bootstrap)** | 整體「個人網站」的視覺與版面：首頁 Hero（大頭照＋自介＋社群連結）、About、Skills/Services、Projects/作品集卡片、Blog 預覽卡片、Contact、Footer 社群圖示。這部分決定網站「好不好看、像不像一個人的主頁」。 |
| **Docusaurus** | 頂部導覽列（Logo＋主要分類連結＋搜尋框）、深色/淺色模式切換、頁尾分區連結（Learn / Community / More 這種分組方式）、內容頁的 breadcrumb。 |
| **Nextra** | 左側可收合的分類側邊欄（適合放「筆記/文章」列表，依分類縮排）、頁面右側或底部「On this page」錨點目錄、搜尋用 `Ctrl K` 快捷鍵、文章底部「上一篇/下一篇」連結。 |

## 網站架構（頁面規劃）

1. **首頁 `index.html`**：Hero 自介 + About + Skills + 精選 Projects + 精選 Notes/Blog + Contact + Footer（單頁式，仿 Themefisher）。
2. **Notes（筆記/文章）區**：`notes/index.html` 作為列表頁，`notes/xxx.html` 為單篇文章頁。
   - 套用 Docusaurus/Nextra 風格：左側分類側邊欄 + 內文 + 右側或底部「本頁目錄」+ 上一篇/下一篇。
3. **Projects（作品集）**：可先以首頁區塊呈現，之後如果項目變多再拆成獨立列表頁 `projects/index.html`。
4. **共用元件**：頂部導覽列、深色模式切換、頁尾——所有頁面共用同一份 CSS/JS，靠 JS 動態插入或直接複製 HTML 片段（無框架、無模板引擎，先用「複製貼上共用區塊」的最簡單做法）。

## 檔案結構（初版）

```
/
├── index.html              # 首頁
├── notes/
│   ├── index.html          # 文章列表
│   └── 2026-xx-xx-xxx.html # 個別文章（純 HTML，直接手寫或用 marked.js 轉 Markdown）
├── assets/
│   ├── css/
│   │   ├── base.css        # reset + 版面骨架 + CSS variables（配色、間距）
│   │   └── theme.css       # 深色/淺色兩套變數
│   ├── js/
│   │   ├── theme-toggle.js # 深色模式切換 + localStorage 記憶
│   │   ├── search.js       # 簡易搜尋（讀取 search-index.json）
│   │   └── nav.js          # 側邊欄收合、目前頁面高亮
│   ├── search-index.json   # 手動或用小腳本產生的搜尋索引
│   └── img/
├── plan.md
├── CLAUDE.md
└── README.md
```

## 功能清單

- [ ] 響應式版面（手機/平板/桌機），用 CSS Grid/Flexbox，不依賴 Bootstrap（避免額外相依，改用少量客製 CSS 達到類似效果；若你偏好直接用 Bootstrap CDN 也可以，屬於「純前端、無建置」的做法，效果更快）
- [ ] 深色/淺色模式切換（CSS variables + `prefers-color-scheme` 預設 + localStorage 記住使用者選擇）
- [ ] 頂部導覽列（首頁／筆記／作品集／聯絡）
- [ ] 側邊欄式筆記分類導覽（Nextra 風格，可收合）
- [ ] 文章頁「本頁目錄」錨點連結（依 h2/h3 自動產生，純 JS 掃描 DOM 即可，不需建置工具）
- [ ] 簡易搜尋（讀取一份手維護的 `search-index.json`，前端做字串比對，無需後端）
- [ ] 文章上一篇/下一篇連結
- [ ] Contact 區塊（先用 `mailto:` 連結或第三方免費表單服務，如 Formspree，避免自架後端）

## 分階段實作

1. **Phase 1 – 骨架與共用樣式**：建立 `assets/css/base.css`、`theme.css`、深色模式切換 JS，重寫 `index.html` 基本骨架（導覽列＋Hero＋Footer）。
2. **Phase 2 – 首頁內容**：About / Skills / Projects / 精選 Notes 區塊。
3. **Phase 3 – Notes 區**：列表頁＋至少一篇範例文章，含側邊欄、目錄、上下篇導覽。
4. **Phase 4 – 搜尋功能**：`search-index.json` + `search.js`。
5. **Phase 5 – 打磨**：RWD 細節、可存取性（alt、對比度、鍵盤操作）、Favicon、SEO 用的基本 meta tag。

## 確認結果（已定案）

1. **風格**：走 Docusaurus 那種簡潔工程感（乾淨留白、卡片式排版、偏極簡的字體與配色），不做 Themefisher 那種較花俏的個人模板風格。首頁改成「Hero 標語 + CTA 按鈕 + Feature 卡片區 + Notes 精選」的 Docusaurus 首頁式排版，而非傳統一頁式個人網站。
2. **語言**：全站中文（繁體）。
3. **內容**：目前無現成內容，全部先用預留文字（placeholder），之後再替換。
4. **Contact**：不做聯絡表單，也不做 mailto 區塊；聯絡方式（如有）之後可簡單放在 Footer 的社群連結。
5. **Bootstrap**：採用，透過 CDN 引入（不算建置工具），用來加速 Grid/元件開發，深色模式與細節樣式另外用自訂 CSS variables 覆蓋。

## 調整後的功能清單

- [ ] 響應式版面：Bootstrap 5 (CDN) Grid + 元件
- [ ] 深色/淺色模式切換（CSS variables 覆蓋 Bootstrap 預設 + `prefers-color-scheme` + localStorage）
- [ ] 頂部導覽列（首頁／筆記／作品集）
- [ ] 首頁：Hero 標語 + CTA + Feature 卡片區 + 精選 Notes 卡片
- [ ] 側邊欄式筆記分類導覽（Nextra 風格，可收合）
- [ ] 文章頁「本頁目錄」錨點連結
- [ ] 簡易搜尋（`search-index.json` + 前端字串比對）
- [ ] 文章上一篇/下一篇連結
- [ ] Footer 分區連結（仿 Docusaurus：Learn / Community / More 這種分組），內含社群連結取代原本的 Contact

規劃已定案，接下來直接進入 Phase 1 實作。
