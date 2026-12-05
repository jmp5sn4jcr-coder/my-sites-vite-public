import './tw.css';
import './index.css';
import './popup.css';
// favicon.svg, PDF и robots.txt лежат в sites/ssk22/public — их копирует сам Vite (publicDir)
import { createPopupWithMenu } from '@shared/js/pages/popup-factory.js';

// Базовый вариант (все по умолчанию)
createPopupWithMenu();
/*
// Кастомные селекторы
createPopupWithMenu({
    popupSelector: '#customMenu',
    buttonOpenSelector: '.burger-button'
});

// Кастомная конфигурация меню
createPopupWithMenu({
    menuConfig: {
        animateClasses: ['slide-in-right', 'fade-in'],
        buttonCloseSelector: '.close-menu-btn'
    }
});

// Полностью кастомный
createPopupWithMenu({
    popupSelector: '#sidebarMenu',
    buttonOpenSelector: '.sidebar-toggle',
    menuConfig: {
        containerSelector: '.sidebar-container',
        animateClasses: ['slide-in-left'],
        buttonCloseSelector: '.sidebar-close'
    }
});
*/
