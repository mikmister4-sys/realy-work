// Состояние игры (начальные значения)
let gameData = {
    score: 0,
    clickPower: 1,
    autoPower: 0,
    upgrades: [
        { name: "Крошки", cost: 10, power: 1 },
        { name: "Сахар", cost: 100, power: 5 },
        { name: "Шоколад", cost: 500, power: 15 },
        { name: "Духовка", cost: 2000, power: 50 },
        { name: "Повар", cost: 10000, power: 200 },
        { name: "Завод", cost: 50000, power: 1000 },
        { name: "Нано-тесто", cost: 200000, power: 5000 },
        { name: "Космо-печь", cost: 1000000, power: 25000 },
        { name: "Магия", cost: 5000000, power: 100000 },
        { name: "Бог Печенья", cost: 20000000, power: 500000 }
    ],
    autos: [
        { name: "Муравей", cost: 50, power: 1 },
        { name: "Курсор", cost: 250, power: 8 },
        { name: "Бабушка", cost: 1200, power: 30 },
        { name: "Робот", cost: 6000, power: 120 },
        { name: "Конвейер", cost: 30000, power: 500 },
        { name: "Портал", cost: 150000, power: 2000 },
        { name: "Квант", cost: 800000, power: 12000 },
        { name: "Галактика", cost: 4000000, power: 60000 },
        { name: "Измерение", cost: 20000000, power: 300000 },
        { name: "Вечность", cost: 100000000, power: 1000000 }
    ]
};

// Загрузка данных из памяти браузера
const savedData = JSON.parse(localStorage.getItem('cookieClickerSave'));
if (savedData) {
    // Переносим сохраненные значения, чтобы не потерять структуру при обновлениях игры
    gameData.score = savedData.score;
    gameData.clickPower = savedData.clickPower;
    gameData.autoPower = savedData.autoPower;
    gameData.upgrades = savedData.upgrades;
    gameData.autos = savedData.autos;
}

let currentTab = 'upgrades';
const scoreDisplay = document.getElementById('score-display');
const shopContent = document.getElementById('shop-content');
const toggleBtn = document.getElementById('toggle-shop');
const sideShop = document.getElementById('side-shop');

// Функция записи в память (сохранение)
function saveGame() {
    localStorage.setItem('cookieClickerSave', JSON.stringify(gameData));
}

function updateUI() {
    scoreDisplay.innerText = Math.floor(gameData.score);
    const list = currentTab === 'upgrades' ? gameData.upgrades : gameData.autos;
    const buttons = shopContent.querySelectorAll('button');
    buttons.forEach((btn, i) => {
        if (btn) btn.disabled = gameData.score < list[i].cost;
    });
}

function renderShop() {
    shopContent.innerHTML = '';
    const list = currentTab === 'upgrades' ? gameData.upgrades : gameData.autos;
    list.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'shop-item';
        div.innerHTML = `
            <strong>${item.name} (+${item.power})</strong>
            <button onclick="buyItem(${index})">Купить: ${item.cost}</button>
        `;
        shopContent.appendChild(div);
    });
    updateUI();
}

function buyItem(index) {
    const list = currentTab === 'upgrades' ? gameData.upgrades : gameData.autos;
    const item = list[index];
    if (gameData.score >= item.cost) {
        gameData.score -= item.cost;
        if (currentTab === 'upgrades') gameData.clickPower += item.power;
        else gameData.autoPower += item.power;
        item.cost = Math.round(item.cost * 1.6);
        renderShop();
        saveGame(); // Сохраняем после покупки
    }
}

// ГЛАВНЫЙ КЛИК
document.getElementById('click-button').onclick = () => {
    gameData.score += gameData.clickPower;
    updateUI();
    saveGame(); // ТЕПЕРЬ СОХРАНЯЕТСЯ ПРИ КАЖДОМ КЛИКЕ
};

// Автоклик (каждые 100мс)
setInterval(() => {
    if (gameData.autoPower > 0) {
        gameData.score += gameData.autoPower / 10;
        updateUI();
    }
}, 100);

// Резервное сохранение раз в 10 секунд (на случай сбоев)
setInterval(saveGame, 10000);

// Переключение вкладок
document.getElementById('tab-upgrades').onclick = () => { 
    currentTab = 'upgrades'; 
    document.getElementById('tab-upgrades').classList.add('active'); 
    document.getElementById('tab-autos').classList.remove('active'); 
    renderShop(); 
};

document.getElementById('tab-autos').onclick = () => { 
    currentTab = 'autos'; 
    document.getElementById('tab-autos').classList.add('active'); 
    document.getElementById('tab-upgrades').classList.remove('active'); 
    renderShop(); 
};

// Открытие/закрытие магазина
toggleBtn.onclick = () => { 
    sideShop.classList.toggle('active'); 
    toggleBtn.classList.toggle('active'); 
    toggleBtn.innerText = sideShop.classList.contains('active') ? '▶' : '◀'; 
};

// Первый запуск магазина
renderShop();