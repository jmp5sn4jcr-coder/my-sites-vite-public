import './map.css'




import { injectPopupToDOM, loadPopupConfigFromServer, loadPopupFromServer } from '../../../../shared/js/utils/cdn.js';
import CardWithDynamicObj from '../../../../shared/js/components/CardWithDynamicObj.js';
import PopupWithDynamicObj from '../../../../shared/js/components/PopupWithDynamicObj.js';
import Section from '../../../../shared/js/components/Section.js';
import { tmDataServiceCreate } from '../js/services/tmDataService.js';


const dataService = tmDataServiceCreate();

// Глобальная переменная для хранения попапов
window.popups = {};

async function initPopups() {
    try {
        // Загружаем HTML для нужного попапа

        const popupConfig = await loadPopupConfigFromServer('test-dyn-popup');
        console.log(popupConfig); //тут возможно возвращается как раз configFields

        //Если все таки попап есть в статике
        if (document.querySelector('.test-dyn-popup')) {
          const modalElement = document.querySelector('.test-dyn-popup');
          const popup = new PopupWithDynamicObj(popupConfig, '.test-dyn-popup');
          popup.setEventListeners();
          popup.setModalElement(modalElement);
          // Сохраняем в глобальной переменной для доступа
          window.popups.dynamicPopup = popup;
          return;
        }

        const popupHtml = await loadPopupFromServer('test-dyn-popup');
        // Вставляем HTML в DOM
        const modalElement = injectPopupToDOM(popupHtml, '.test-dyn-popup');

        if (modalElement) {
            // Создаем экземпляр попапа
            const popup = new PopupWithDynamicObj(popupConfig, '.test-dyn-popup');
            popup.setEventListeners();
            // const modalElement = document.querySelector('.test-dyn-popup');
            popup.setModalElement(modalElement);
            // Сохраняем в глобальной переменной для доступа
            window.popups.dynamicPopup = popup;

            console.log('Попап успешно загружен и инициализирован');
        }
    } catch (error) {
        console.error('Ошибка инициализации попапов:', error);
    }
}

// Альтернативный вариант - массовая инициализация
/*
async function initAllPopups() {
    const popupsConfig = [
        { id: 'popup-dyn', selector: '.popup-dyn', config: {} },
        { id: 'popup-other', selector: '.popup-other', config: {} }
    ];

    for (const popupConfig of popupsConfig) {
        try {
            const html = await loadPopupFromServer(popupConfig.id);
            injectPopupToDOM(html, popupConfig.selector);

            const popup = new PopupWithDynamicObj(popupConfig.config, popupConfig.selector);
            const modalElement = document.querySelector(popupConfig.selector);

            if (modalElement) {
                popup.setModalElement(modalElement);
                window.popups[popupConfig.id] = popup;
            }
        } catch (error) {
            console.error(`Ошибка загрузки попапа ${popupConfig.id}:`, error);
        }
    }
}
*/
// Инициализируем при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    //initPopups(); пока перекроем думаю там ошибка на входе с конфигом
    // или initAllPopups() для нескольких попапов
});

// Использование после инициализации
function openDynamicPopup() {
    if (window.popups.dynamicPopup && window.popups.dynamicPopup.isLoaded()) {
        window.popups.dynamicPopup.open();
    } else {
        console.log('Попап еще загружается...');
        // Можно показать loader или сообщение пользователю
    }
}

const testPartners = [
  {
    nameOfPartner: "ООО «Хортэк-ОПТ»",
    city: "Санкт-Петербург",
    logo: '/images/partners/hortek-logo.png',
    emails: [
      { email_url: "mailto:info@hortek.ru", email_text: "info@hortek.ru" },
      { email_url: "mailto:sales@hortek.ru", email_text: "sales@hortek.ru" },
      { email_url: "mailto:support@hortek.ru", email_text: "support@hortek.ru" }
    ],
    site: 'https://hortek.ru',
    telephoneNumbers: [
      { tel_url: "tel:+78121234567", tel_text: "+7 (812) 123-45-67" },
      { tel_url: "tel:+78001234567", tel_text: "8 (800) 123-45-67" }
    ]
  },
  {
    nameOfPartner: "ООО «Ютермо»",
    city: "Москва",
    logo: '/images/partners/yutermo-logo.png',
    emails: [
      { email_url: "mailto:info@yutermo.ru", email_text: "info@yutermo.ru" },
      { email_url: "mailto:tech@yutermo.ru", email_text: "tech@yutermo.ru" }
    ],
    site: 'https://yutermo.ru',
    telephoneNumbers: [
      { tel_url: "tel:+74951234567", tel_text: "+7 (495) 123-45-67" },
      { tel_url: "tel:+78005001234", tel_text: "8 (800) 500-12-34" },
      { tel_url: "tel:+79161234567", tel_text: "+7 (916) 123-45-67" }
    ]
  }
];



const sectionWithTestPartnerCards = new Section({
  data: testPartners,
  renderer: (item) => {
    const card = new CardWithDynamicObj({
      cardTemplateSelector: partnerCardConfig.cardTemplateSelector, // подменяем селектор темплэйтки так как рендерим те же данные в те же поля, просто немного подругому
      cardSelector:  partnerCardConfig.cardSelector,//'.projects__item',  cardSelector
      configFields: partnerCardConfig.configFields,
      cardObj: item,
    })
    const cardEl = card.generateCard();
    sectionWithTestPartnerCards.appendItem(cardEl);
  }
}, '.test-partner-section');

sectionWithTestPartnerCards.renderItems();


import { groupNameByIdToArr } from '../js/utils/utils';
import { mapPopupConfig, partnerButtonCardConfig, partnerCardConfig } from '../js/configs/cards-configs.js';
import { createSectionWithPopup } from '../../../../shared/js/pages/section-factory';
/*
const popupParners = new PopupWithDynamicObj(
  mapPopupConfig,
  mapPopupConfig.popupSelector,{
  openedClass: 'map__popup_opened'
});
popupParners.setEventListeners({overlay: false, esc: false, bodyfix: false});
*/
//popupParners.open(mapPopupConfig.dataobj_test);

const mapSection = document.querySelector('.map');

const  { section: partnerList, popup: popupParners } = createSectionWithPopup({
  popupConfig: mapPopupConfig, // добавили новый пакетик аддитиональ
  cardConfig: partnerButtonCardConfig,
  sectionSelector: '.map__list',
  type: 'base',
  handleItemClick: (card, el)=> { //дополнительные действия при клике на карточку
    if (popupParners._isOpened) {
      popupParners._temporaryCloseHandler();
      popupParners.setTemporaryHandleClose(null);
    }
    popupParners.setTemporaryHandleClose(()=> {
      el.classList.remove('map__list-item_active');
    })

    el.classList.add('map__list-item_active');
  }
})

async function getInitialPartners() {
  mapSection.classList.add('section-loading');
  const partners = await dataService.getPartners();
  const initialPartners = partners.reduce(groupNameByIdToArr, []);
  initialPartners.sort((a, b) => a.name.localeCompare(b.name));
  partnerList.setItems(initialPartners);
  partnerList.renderItems();
  mapSection.classList.remove('section-loading')
}

if (mapSection) {
  getInitialPartners();
}

