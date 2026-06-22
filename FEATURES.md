# 世界時鐘應用

一個純前端的時鐘應用，允許使用者查看和管理多個時區的時間。

## 功能特性

✨ **主要功能**
- 👁️ **即時時鐘顯示**: 實時顯示多個時區的時間和日期
- 🔍 **搜尋功能**: 快速搜尋並新增時區
- ⚙️ **時區管理**: 在管理頁面新增、刪除和編輯時區
- 📌 **自動填入**: 一鍵呼叫API自動查詢時區時間資料

## 文件結構

```
clock1/
├── index.html          # 主頁面 - 時鐘展示
├── admin.html          # 管理頁面 - 時區管理
├── script.js           # 主頁面邏輯
├── admin.js            # 管理頁面邏輯
├── styles.css          # 樣式文件
└── README.md           # 說明文檔
```

## 使用方式

### 開啟應用
1. 在瀏覽器中打開 `index.html`
2. 或直接雙擊 `index.html` 文件

### 主頁面 (index.html)
- 顯示所有已新增的時鐘
- 使用搜尋框快速新增時區（支援IANA時區格式，如: Asia/Taipei）
- 點擊 "⚙️ 管理時區" 進入管理頁面

### 管理頁面 (admin.html)
- **時區名稱**: 輸入IANA時區格式（必需）
- **顯示名稱**: 輸入自定義顯示名稱（可選）
- **📌 自動填入**: 呼叫WorldTimeAPI查詢該時區的當前時間
- **➕ 新增**: 新增時區到列表
- **已新增的時區**: 查看所有時區並可刪除

## 技術堆棧

- **HTML5**: 結構化標記
- **CSS3**: 響應式設計和動畫
- **原生 JavaScript**: 邏輯處理、DOM操作、localStorage存儲
- **WorldTimeAPI**: 第三方API用於時間數據查詢

## API說明

使用 [WorldTimeAPI](https://worldtimeapi.org/) 提供的免費服務：
- **端點**: `https://worldtimeapi.org/api/timezone/{timezone}`
- **功能**: 獲取指定時區的當前時間和日期信息
- **無需認證**: 完全免費，無需API密鑰

## 時區格式

支援的時區格式（IANA時區格式）：
- `Asia/Taipei` - 台灣
- `America/New_York` - 紐約
- `Europe/London` - 倫敦
- `Asia/Tokyo` - 東京
- `Australia/Sydney` - 雪梨
- [更多時區列表](https://en.wikipedia.org/wiki/List_of_tz_database_time_zones)

## 數據存儲

- 所有時區數據存儲在瀏覽器的 `localStorage` 中
- 鑰匙: `world_clocks`
- 數據格式: JSON陣列
- 瀏覽器關閉後數據仍然保留

## 特色設計

🎨 **UI設計**
- 紫色漸層背景
- 響應式網格布局
- 卡片式時鐘展示
- 平滑的過渡動畫
- 移動設備友好

⚡ **性能優化**
- 高效的DOM更新
- 每秒更新時鐘（使用setInterval）
- 最小化重排和重繪

## 浏览器兼容性

- Chrome/Edge (推薦)
- Firefox
- Safari
- 移動浏览器（iOS Safari, Chrome Mobile）

## 自動填入功能詳解

1. **輸入時區名稱**: 在「時區名稱」欄輸入IANA格式的時區
2. **點擊自動填入**: 
   - 向WorldTimeAPI發送請求
   - 獲取該時區的當前時間
   - 驗證時區有效性
   - 顯示查詢結果
3. **自動填入顯示名稱**: 如果未輸入顯示名稱，會自動使用時區名稱
4. **完成新增**: 點擊「新增」按鈕完成時區新增

## 常見問題

**Q: 自動填入功能需要網絡連接嗎？**
A: 是的，自動填入功能依賴WorldTimeAPI，需要網絡連接。時鐘顯示功能不需要網絡。

**Q: 時區信息會被上傳到服務器嗎？**
A: 不會。所有數據存儲在本地浏览器的localStorage中，不涉及服務器上傳。

**Q: 怎樣重置所有時區？**
A: 在瀏覽器開發者工具中執行：
```javascript
localStorage.removeItem('world_clocks');
location.reload();
```

**Q: 為什麼時鐘顯示不正確？**
A: 請確保時區名稱正確（區分大小寫）。例如 `Asia/taipei` 是無效的，應該是 `Asia/Taipei`。
