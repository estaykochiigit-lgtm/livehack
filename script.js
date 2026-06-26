
const CONFIG = {
    phone: "77085296740", // 
    telegram: "estay.kochiigit_tg" //
};

// 2. ПОИСК ЭЛЕМЕНТОВ В HTML
const modal = document.getElementById('orderModal');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalIcon = document.getElementById('modalIcon');
const chatLink = document.getElementById('chatLink');

/**
 * Функция открытия модального окна и генерации сообщения
 * @param {string} title - Название выбранной услуги
 * @param {string} price - Стоимость услуги
 * @param {string} icon - Эмодзи услуги
 */
function openOrder(title, price, icon) {
    // Вставляем данные услуги в окно
    modalTitle.innerText = title;
    modalPrice.innerText = price;
    modalIcon.innerText = icon;
    
    // Формируем готовый текст сообщения для клиента
    const messageText = `Привет! Хочу купить услугу "${title}" за ${price}. Куда скинуть чек об оплате?`;
    
    // Кодируем текст, чтобы браузер правильно прочитал пробелы и символы
    const encodedMessage = encodeURIComponent(messageText);
    
    // Привязываем готовую ссылку к кнопке отправки в WhatsApp
    chatLink.href = `https://wa.me/${CONFIG.phone}?text=${encodedMessage}`;
    
    // Делаем окно видимым
    modal.style.display = 'flex';
}

/**
 * Функция закрытия модального окна
 */
function closeOrder() {
    modal.style.display = 'none';
}

// 3. ОБРАБОТЧИК КЛИКОВ ВНЕ ОКНА
// Если пользователь кликает на темный фон вокруг модалки — закрываем её
window.onclick = function(event) {
    if (event.target === modal) {
        closeOrder();
    }
};