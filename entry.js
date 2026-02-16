// Форматирование телефона
const phoneInput = document.getElementById('phone');
phoneInput.addEventListener('input', (e) => {
    let value = e.target.value.replace(/\D/g, '');

    if (value.length > 0) {
        let formatted = '';
        if (value.length <= 1) {
            formatted = value;
        } else if (value.length <= 4) {
            formatted = value[0] + '(' + value.substring(1);
        } else if (value.length <= 7) {
            formatted = value[0] + '(' + value.substring(1, 4) + ')-' + value.substring(4);
        } else if (value.length <= 9) {
            formatted = value[0] + '(' + value.substring(1, 4) + ')-' + value.substring(4, 7) + '-' + value.substring(7);
        } else {
            formatted = value[0] + '(' + value.substring(1, 4) + ')-' + value.substring(4, 7) + '-' + value.substring(7, 11);
        }
        e.target.value = formatted;
    }
});

document.getElementById('entryForm').addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;

    // Формируем текст сообщения
    const message = `Новая запись на консультацию:\n\nИмя: ${name}\nТелефон: ${phone}`;

    // Кодируем текст для URL
    const encodedMessage = encodeURIComponent(message);

    // Открываем Telegram с предзаполненным сообщением
    const telegramUrl = `https://t.me/anna_shatskaia?text=${encodedMessage}`;
    window.open(telegramUrl, '_blank');

    // Показываем сообщение об успехе
    const messageDiv = document.getElementById('entryMessage');
    messageDiv.className = 'entry-message success';
    messageDiv.textContent = 'Переходим в Telegram для отправки заявки...';
    messageDiv.style.display = 'block';

    // Очищаем форму
    document.getElementById('entryForm').reset();

    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);
});