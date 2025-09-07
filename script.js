const tg = window.Telegram.WebApp;

// Пример списка подарков
const gifts = [
    { name: "Мишка", price: 15, file_id: "fileid_mishka" },
    { name: "Роза", price: 10, file_id: "fileid_rosa" },
    { name: "Сердце", price: 20, file_id: "fileid_heart" },
    { name: "Торт", price: 25, file_id: "fileid_cake" }
];

// Показываем подарки на странице
function showGifts() {
    const container = document.getElementById("gifts");
    container.innerHTML = gifts.map(g => `
        <div class="gift">
            <div>${g.name}</div>
            <div>Цена: ${g.price}⭐</div>
            <button onclick="buyGift('${g.name}', ${g.price}, '${g.file_id}')">Купить</button>
        </div>
    `).join('');
}

showGifts();

// Покупка подарка
function buyGift(name, price, file_id) {
    const priceWithMarkup = Math.ceil(price * 1.1); // наценка +10% с округлением вверх

    // Отправляем данные боту
    tg.sendData(JSON.stringify({
        action: "buy_gift",
        gift_name: name,
        original_price: price,
        price_to_pay: priceWithMarkup,
        file_id: file_id
    }));

    // Можно показать сообщение пользователю
    alert(`Вы покупаете ${name} за ${priceWithMarkup}⭐`);
}
