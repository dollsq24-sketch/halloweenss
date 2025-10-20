document.addEventListener('DOMContentLoaded', () => {
    const tg = window.Telegram.WebApp;
    tg.ready();

    const header = document.getElementById('header');
    const subtext = document.getElementById('subtext');
    const image = document.getElementById('main-image');

    // Ваши изображения и стикер
    const originalImage = 'https://ibb.co/prQTnFhN';
    const animatedSticker = 'https://ibb.co/fVSz8Rxq'; // Пример, замените на реальный URL стикера, который можно вставить как GIF или WEBM

    // Тексты
    const originalText = 'Это текст под заголовком, поменьше и информативнее.';
    const newText = 'Текст изменился! Теперь отображается другая информация.';

    let changed = false;

    image.addEventListener('click', () => {
        if (!changed) {
            subtext.textContent = newText;
            // Чтобы показать анимированный стикер, можно заменить на gif/webm
            image.src = animatedSticker;
            changed = true;
        } else {
            subtext.textContent = originalText;
            image.src = originalImage;
            changed = false;
        }
    });
});

