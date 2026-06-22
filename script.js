// 存儲時區數據
const STORAGE_KEY = 'world_clocks';

// 初始化應用
document.addEventListener('DOMContentLoaded', () => {
    loadAndDisplayClocks();
});

// 從localStorage加載時鐘數據
function loadClocks() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

// 保存時鐘數據到localStorage
function saveClocks(clocks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clocks));
}

// 加載並顯示所有時鐘
function loadAndDisplayClocks() {
    const clocks = loadClocks();
    const container = document.getElementById('clocksContainer');
    const noClocks = document.getElementById('noClocks');

    if (clocks.length === 0) {
        container.innerHTML = '';
        noClocks.style.display = 'block';
        return;
    }

    noClocks.style.display = 'none';
    container.innerHTML = '';

    clocks.forEach((clock, index) => {
        const clockCard = createClockCard(clock, index);
        container.appendChild(clockCard);
    });

    // 開始更新時鐘
    updateAllClocks();
    setInterval(updateAllClocks, 1000);
}

// 創建時鐘卡片
function createClockCard(clock, index) {
    const card = document.createElement('div');
    card.className = 'clock-card';
    card.innerHTML = `
        <div class="timezone-display">${clock.display}</div>
        <div class="time-display" data-index="${index}">--:--:--</div>
        <div class="date-display" data-index="${index}">--</div>
        <button class="delete-btn" onclick="deleteClockFromHome(${index})">刪除</button>
    `;
    return card;
}

// 更新所有時鐘
function updateAllClocks() {
    const clocks = loadClocks();
    clocks.forEach((clock, index) => {
        updateClockDisplay(clock.timezone, index);
    });
}

// 更新單個時鐘顯示
function updateClockDisplay(timezone, index) {
    try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('zh-TW', {
            timeZone: timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });

        const parts = formatter.formatToParts(now);
        const timeStr = `${parts.find(p => p.type === 'hour').value}:${parts.find(p => p.type === 'minute').value}:${parts.find(p => p.type === 'second').value}`;
        const dateStr = `${parts.find(p => p.type === 'year').value}-${parts.find(p => p.type === 'month').value}-${parts.find(p => p.type === 'day').value}`;

        const timeElement = document.querySelector(`[data-index="${index}"].time-display`);
        const dateElement = document.querySelector(`[data-index="${index}"].date-display`);

        if (timeElement) timeElement.textContent = timeStr;
        if (dateElement) dateElement.textContent = dateStr;
    } catch (error) {
        console.error(`無效的時區: ${timezone}`, error);
    }
}

// 搜尋時區
function searchTimeZone() {
    const input = document.getElementById('searchInput');
    const timezone = input.value.trim();

    if (!timezone) {
        alert('請輸入時區名稱');
        return;
    }

    // 驗證時區
    try {
        const formatter = new Intl.DateTimeFormat('zh-TW', { timeZone: timezone });
        formatter.format(new Date());

        // 將搜尋結果添加到時鐘列表
        const clocks = loadClocks();
        const exists = clocks.some(clock => clock.timezone === timezone);

        if (exists) {
            alert('此時區已存在');
            return;
        }

        clocks.push({
            timezone: timezone,
            display: timezone
        });

        saveClocks(clocks);
        input.value = '';
        loadAndDisplayClocks();
        alert('時區已新增');
    } catch (error) {
        alert('無效的時區名稱。請使用正確的時區格式，如: Asia/Taipei, Europe/London');
    }
}

// 搜尋框Enter鍵
function handleSearchKeypress(event) {
    if (event.key === 'Enter') {
        searchTimeZone();
    }
}

// 刪除時鐘（從主頁）
function deleteClockFromHome(index) {
    if (confirm('確定要刪除此時區嗎？')) {
        const clocks = loadClocks();
        clocks.splice(index, 1);
        saveClocks(clocks);
        loadAndDisplayClocks();
    }
}

// 導航到管理頁面
function goToAdmin() {
    window.location.href = 'admin.html';
}

// 導航到主頁
function goToHome() {
    window.location.href = 'index.html';
}
