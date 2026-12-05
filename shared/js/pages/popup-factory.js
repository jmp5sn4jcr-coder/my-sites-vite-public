// shared/popup-factory.js

import PopupWithForm from "../components/PopupWithForm";
import PopupWithMenu from "../components/PopupWithMenu";

export function createPopupWithMenu(config = {}) {

    const basePopupMenuConfig = {
        containerSelector: '.popup-menu-container',
        animateClasses: ['translate-x-20'],
        buttonCloseSelector: '.popup-button-close'
    };

    const {
        popupSelector = '.popup-menu',
        buttonOpenSelector = '.nav__mobile-icon',
        menuConfig = {}
    } = config;

    // Мерджим базовый конфиг с кастомным
    const finalMenuConfig = {
        ...basePopupMenuConfig,
        ...menuConfig,
        // Для вложенных объектов (например, animateClasses) нужно мерджить глубже
        animateClasses: [...basePopupMenuConfig.animateClasses, ...(menuConfig.animateClasses || [])] // не переопределилась для термоблока
    };
    
    const popupMenu = new PopupWithMenu(popupSelector, finalMenuConfig);
    const openButton = document.querySelector(buttonOpenSelector);

    if (!openButton) {
        console.warn(`Кнопка ${buttonOpenSelector} не найдена`);

        popupMenu.setEventListeners();
        return popupMenu; // все равно возвращаем попап, может открываться другим способом
    }

    openButton.addEventListener('click', (evt) => {
        evt.preventDefault();
        popupMenu.open();
    });

    popupMenu.setEventListeners();
    return popupMenu;
}


export function createPopupWithForm(config) {
    const {
        popupSelector,           // '#callbackPopup'
        buttonOpenSelector,      // '.open-callback-popup'
        formConfig,              // конфиг для фабрики форм
        popupConfig = {}         // дополнительные настройки попапа
    } = config;

    // 1. Создаем попап с формой
    const popup = new PopupWithForm({
        ...popupConfig,
        formConfig: {
            ...formConfig,
            formSelector: `${popupSelector} form` // форма внутри попапа
        }
    }, popupSelector);

    // 2. Находим кнопку открытия
    const openButton = document.querySelector(buttonOpenSelector);
    if (!openButton) {
        console.warn(`Кнопка ${buttonOpenSelector} не найдена`);
        popup.setEventListeners({overlay: false, esc: false});
        return popup; // все равно возвращаем попап, может открываться другим способом
    }

    // 3. Вешаем обработчик открытия
    openButton.addEventListener('click', (evt) => {
        evt.preventDefault();
        popup.open(
            popupConfig.heading, 
            popupConfig.comment
        );
    });

    // 4. Инициализируем попап
    popup.setEventListeners({overlay: false, esc: false});

    return popup;
}