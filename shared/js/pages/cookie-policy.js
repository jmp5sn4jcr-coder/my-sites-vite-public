import './cookie-policy.css';

const darkThemeIds = ["84773554", "56583337"];
const isDarkTheme = darkThemeIds.includes(__SITE_CONFIG__.metrikaCounter);

// Проверяем, есть ли уже согласие
const cookieApproved = localStorage.getItem('cookieApprove');

if (!cookieApproved || cookieApproved === 'false') {
  const popupEl = document.createElement('div');
  popupEl.className = `message-cookie ${isDarkTheme ? 'message-cookie_dark_theme' : ''}`;
  
  // Создаем абзац
  const paragraph = document.createElement('p');
  paragraph.className = `message-cookie__p ${isDarkTheme ? 'message-cookie_p_dark_theme' : ''}`;
  paragraph.innerHTML = `Сайт использует cookie-файлы, чтобы сделать ваше пребывание на нем максимально удобным. К сайту подключен сервис веб-аналитики Яндекс.Метрика, использующий cookie-файлы. Оставаясь на сайте, вы даете свое согласие на обработку персональных данных в порядке, указанном в <a href="/privacy-policy/">Политике обработки персональных данных</a>`;
  
  // Создаем кнопку
  const button = document.createElement('button');
  button.className = `message-cookie__button ${isDarkTheme ? 'message-cookie_button_dark_theme' : ''}`;
  button.textContent = 'Согласен';
  
  // Добавляем слушатель на кнопку
  button.addEventListener('click', () => {
    localStorage.setItem('cookieApprove', 'true');
    popupEl.remove(); // или скрыть: popupEl.style.display = 'none'
  });
  
  // Собираем попап
  popupEl.appendChild(paragraph);
  popupEl.appendChild(button);
  
  // Добавляем на страницу
  document.body.appendChild(popupEl);
}