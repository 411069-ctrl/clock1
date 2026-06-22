// 存儲時區數據
const STORAGE_KEY = 'world_clocks';

// 初始化應用
document.addEventListener('DOMContentLoaded', () => {
    loadAndDisplayTimeZoneList();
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

// 自動填入功能（使用API）
async function autoFillTimeZone() {
    const timezoneInput = document.getElementById('timezoneName');
    const displayInput = document.getElementById('timezoneDisplay');
    const statusDiv = document.getElementById('autoFillStatus');

    const timezone = timezoneInput.value.trim();

    if (!timezone) {
        showStatus('請先輸入時區名稱', 'error');
        return;
    }

    showStatus('正在查詢時間資料...', 'loading');

    try {
        // 使用World Time API獲取時間資料
        const response = await fetch(`https://worldtimeapi.org/api/timezone/${timezone}`);

        if (!response.ok) {
            throw new Error('時區不存在或API無法訪問');
        }

        const data = await response.json();

        // 填入時區顯示名稱（如果還沒填）
        if (!displayInput.value) {
            displayInput.value = timezone;
        }

        // 顯示成功訊息並顯示當前時間
        const now = new Date(data.datetime);
        const timeStr = now.toLocaleTimeString('zh-TW', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });

        showStatus(`✓ 查詢成功！當前時間: ${timeStr}`, 'success');

        // 3秒後清除訊息
        setTimeout(() => {
            statusDiv.innerHTML = '';
            statusDiv.className = 'status-message';
        }, 3000);
    } catch (error) {
        console.error('API錯誤:', error);
        showStatus(`✗ 查詢失敗: ${error.message}。請檢查時區名稱是否正確。`, 'error');
    }
}

// 顯示狀態訊息
function showStatus(message, type) {
    const statusDiv = document.getElementById('autoFillStatus');
    statusDiv.textContent = message;
    statusDiv.className = `status-message ${type}`;
}

// 新增時區
function addTimeZone() {
    const timezoneInput = document.getElementById('timezoneName');
    const displayInput = document.getElementById('timezoneDisplay');
    const statusDiv = document.getElementById('autoFillStatus');

    const timezone = timezoneInput.value.trim();
    const display = displayInput.value.trim() || timezone;

    if (!timezone) {
        showStatus('請輸入時區名稱', 'error');
        return;
    }

    // 驗證時區有效性
    try {
        const formatter = new Intl.DateTimeFormat('zh-TW', { timeZone: timezone });
        formatter.format(new Date());
    } catch (error) {
        showStatus('時區名稱無效。請使用正確格式，如: Asia/Taipei', 'error');
        return;
    }

    const clocks = loadClocks();

    // 檢查是否已存在
    if (clocks.some(clock => clock.timezone === timezone)) {
        showStatus('此時區已存在', 'error');
        return;
    }

    // 新增時區
    clocks.push({
        timezone: timezone,
        display: display
    });

    saveClocks(clocks);

    // 清空輸入
    timezoneInput.value = '';
    displayInput.value = '';

    showStatus('✓ 時區已成功新增', 'success');

    // 3秒後清除訊息並重新加載列表
    setTimeout(() => {
        statusDiv.innerHTML = '';
        statusDiv.className = 'status-message';
        loadAndDisplayTimeZoneList();
    }, 1500);
}

// 加載並顯示時區列表
function loadAndDisplayTimeZoneList() {
    const clocks = loadClocks();
    const listContainer = document.getElementById('timezoneList');

    if (clocks.length === 0) {
        listContainer.innerHTML = '<div class="empty-list">還沒有新增任何時區</div>';
        return;
    }

    listContainer.innerHTML = '';

    clocks.forEach((clock, index) => {
        const item = document.createElement('div');
        item.className = 'timezone-item';
        item.innerHTML = `
            <div class="timezone-item-info">
                <div class="timezone-item-name">${clock.display}</div>
                <div class="timezone-item-display">${clock.timezone}</div>
            </div>
            <button class="delete-btn" onclick="deleteTimeZone(${index})">刪除</button>
        `;
        listContainer.appendChild(item);
    });
}

// 刪除時區
function deleteTimeZone(index) {
    if (confirm('確定要刪除此時區嗎？')) {
        const clocks = loadClocks();
        clocks.splice(index, 1);
        saveClocks(clocks);
        loadAndDisplayTimeZoneList();
    }
}

// 表單Enter鍵
function handleFormKeypress(event) {
    if (event.key === 'Enter') {
        // 如果焦點在顯示名稱，按Enter就新增
        if (event.target.id === 'timezoneDisplay') {
            addTimeZone();
        }
    }
}

// 導航到主頁
function goToHome() {
    window.location.href = 'index.html';
}
