export const configPopupPTOObject = {
  popupSelector: ".popup-pto-obj", // селектор модального окна
  buttonCloseSelector: ".popup__button-close",
  configFields: [
    {
      selector: ".popup-pto-obj-poster",
      whatChange: "src",
      privateVarname: "_popupPoster",
      key_in_dataobj: "poster"
    },
    {
      selector: ".popup-pto-obj-poster",
      whatChange: "alt",
      privateVarname: "_popupPosterAlt",
      key_in_dataobj: "title"
    },
    {
      selector: ".popup-pto-obj-region",
      whatChange: "textContent",
      privateVarname: "_popupRegion",
      key_in_dataobj: "region"
    },
    {
      selector: ".popup-pto-obj-title",
      whatChange: "textContent",
      privateVarname: "_popupTitle",
      key_in_dataobj: "title"
    },
    {
      selector: ".popup-pto-obj-location",
      whatChange: "textContent",
      privateVarname: "_popupLocation",
      key_in_dataobj: "location"
    },
    {
      selector: ".popup-pto-obj-subtitle",
      whatChange: "textContent",
      privateVarname: "_popupSubtitle",
      key_in_dataobj: "subtitle"
    },
    {
      selector: ".popup-pto-obj-equip",
      whatChange: "textContent",
      privateVarname: "_popupEquipment",
      key_in_dataobj: "equipment"
    },
    {
      selector: ".popup-pto-obj-desc",
      whatChange: "textContent",
      privateVarname: "_popupDesc",
      key_in_dataobj: "description"
    },
    {
      selector: ".popup__static-page-link",
      whatChange: "href",
      privateVarname: "_staticPageLink",
      key_in_dataobj: "isStaticPage"
    }
  ],
  dataobj_test: { // пример объекта данных для модального окна
    poster: "/images/object-poster.jpg",
    title: "Котельная квартала №34",
    region: "Республика Башкортостан",
    location: "г. Уфа, жилой район «Затон-Восточный»",
    subtitle: "Модернизация системы теплоснабжения",
    equipment: "Теплообменники ТИ82-201, насосное оборудование",
    description: "Комплексная модернизация котельной с установкой современных пластинчатых теплообменников...",
    isStaticPage: "/objects/kotelnaya-ufa-zaton.html"
  }
};

export const configCardOblast = {
  cardTemplateSelector: "#oblast-item-template", // селектор шаблона
  cardSelector: ".apps__card", // селектор карточки
  configFields: [
    {
      selector: ".card__image",
      whatChange: "src",
      privateVarname: "_posterElem",
      key_in_dataobj: "poster"
    },
    {
      selector: ".card__title",
      whatChange: "textContent",
      privateVarname: "_titleElem",
      key_in_dataobj: "title"
    },
    {
      selector: ".card__description",
      whatChange: "textContent",
      privateVarname: "_descElem",
      key_in_dataobj: "subtitle"
    },
    {
      selector: ".card__linkwrapper",
      whatChange: "href",
      privateVarname: "_linkWrapperEl",
      key_in_dataobj: "isStaticPage"
    },
    {
      selector: ".span-geo",
      whatChange: "textContent",
      privateVarname: "_geoTextEl",
      key_in_dataobj: "region"
    },
    {
      selector: ".card__location", // или другой селектор, который вы используете
      whatChange: "textContent",
      privateVarname: "_locationElem",
      key_in_dataobj: "location"
    }
  ],
  dataobj_test: { // пример объекта данных для карточки
    title: "Котельная квартала №34",
    subtitle: "Модернизация системы теплоснабжения",
    region: "г. Уфа, Республика Башкортостан",
    poster: "/images/object-poster-small.jpg",
    isStaticPage: "/objects/kotelnaya-ufa-zaton.html"
  }
};

export const configCardRecommendation = {
  cardTemplateSelector: '#item-raschet-page-type', // селектор шаблона (предположительно)
  cardSelector: '.recomendations__list-item', // селектор карточки (предположительно)
  configFields: [
    {
      selector: ".recomendation__title",
      whatChange: "textContent",
      privateVarname: "_nameElem",
      key_in_dataobj: "name"
    },
    {
      selector: ".recomendation__predesc",
      whatChange: "textContent",
      privateVarname: "_descElem",
      key_in_dataobj: "desc"
    },
    {
      selector: ".recomendation__link-wrapper",
      whatChange: "href",
      privateVarname: "_linkElem",
      key_in_dataobj: "link"
    }
  ],
  dataobj_test: { // пример объекта данных для рекомендации
    name: "Теплообменник ТИ82-201",
    desc: "Рекомендуем для котельных средней мощности",
    link: "/catalog/teploobmenniki/ti82-201.html"
  }
};

export const configPopupNews = {
  popupSelector: ".popup-news-item",
  configFields: [
    {
      selector: ".popup-news-poster",
      whatChange: "src",
      privateVarname: "_popupPoster",
      key_in_dataobj: "poster",
      animationClasses: ["opacity-0", "scale-95", "rotate-2"] // легкое вращение и масштаб
    },
    {
      selector: ".popup-news-poster",
      whatChange: "alt",
      privateVarname: "_popupPosterAlt",
      key_in_dataobj: "title",
    },
    {
      selector: ".popup-title",
      whatChange: "textContent",
      privateVarname: "_popupTitle",
      key_in_dataobj: "title",
      animationClasses: ["opacity-0", "translate-y-6", "blur-sm"] // подъем и размытие
    },
    {
      selector: ".popup-news-date",
      whatChange: "textContent",
      privateVarname: "_popupDate",
      key_in_dataobj: "date",
      formatter: (daten)=> {
        const date = new Date(daten);
        const month = date.getMonth() + 1;
        return `${date.getDate()}.${month < 10 ? '0' : ''}${month}.${date.getFullYear()}`
      },
      animationClasses: ["opacity-0", "-translate-x-4", "delay-150"] // задержка 150ms
    },
    {
      selector: ".popup-desc",
      whatChange: "textContent",
      privateVarname: "_popupDesc",
      key_in_dataobj: "desc",
      animationClasses: ["opacity-0", "translate-y-4", "blur-xs", "delay-300"] // самая большая задержка
    }
  ],
  dataobj_test: {
    poster: "/images/news-poster.jpg",
    title: "Запуск нового производства",
    date: "15 декабря 2023",
    desc: "Мы рады сообщить о запуске новой линии производства теплообменников..."
  }
};

export const configKinopoiskHeatExchanger = {
  popupSelector: ".to-info-secret", // селектор модального окна (предположительно),
  buttonCloseSelector: ".to-info-secret__close-button",
  configFields: [
    {
      selector: ".heatex__image",
      whatChange: "src",
      privateVarname: "_imageEl",
      key_in_dataobj: "img"
    },
    {
      selector: ".heatex__image",
      whatChange: "alt",
      privateVarname: "_imageElAlt",
      key_in_dataobj: "name"
    },
    {
      selector: ".heatex__title",
      whatChange: "textContent",
      privateVarname: "_titleEl",
      key_in_dataobj: "name"
    },
    {
      selector: ".heatex__paragraph",
      whatChange: "textContent",
      privateVarname: "_descEl",
      key_in_dataobj: "desc"
    },
    {
      selector: ".to-info-secret__3dlink",
      whatChange: "href",
      privateVarname: "_3dlinkEl",
      key_in_dataobj: "baseUrl"
    },
    {
      selector: ".path-to",
      whatChange: "href",
      privateVarname: "_toPathEl",
      key_in_dataobj: "baseUrl"
    },
    {
      selector: ".path-to",
      whatChange: "textContent",
      privateVarname: "_toPathElText",
      key_in_dataobj: "baseUrlText"
    }
  ],
  dataobj_test: { // пример объекта данных для попапа теплообменника
    name: "Теплообменник ТИ82-201",
    img: "/images/teploobmennik-ti82-201.png",
    desc: "Пластинчатый теплообменник для систем отопления и ГВС",
    baseUrl: "/catalog/teploobmenniki/ti82-201.html",
    baseUrlText: "Перейти к теплообменнику ТИ82-201"
  }
};

export const configCardNews = {
  cardTemplateSelector: "#card-news-template",
  cardSelector: ".news-small-card",
  configFields: [
    {
      selector: ".card-news__image",
      whatChange: "src",
      privateVarname: "_posterElem",
      key_in_dataobj: "poster"
    },
    {
      selector: ".card-news__title",
      whatChange: "textContent",
      privateVarname: "_titleElem",
      key_in_dataobj: "title"
    },
    {
      selector: ".card-news__intro",
      whatChange: "textContent",
      privateVarname: "_introElem",
      key_in_dataobj: "intro"
    },
    {
      selector: ".card-news__date",
      whatChange: "textContent",
      privateVarname: "_dateElem",
      key_in_dataobj: "date",
      formatter: (daten)=> {
        const date = new Date(daten);
        const month = date.getMonth() + 1;
        return `${date.getDate()}.${month < 10 ? '0' : ''}${month}.${date.getFullYear()}`
      },
    }
  ],
  dataobj_test: { // пример объекта данных для карточки новости
    poster: "/images/news-small.jpg",
    title: "Запуск нового производства теплообменников",
    intro: "Мы рады сообщить о запуске новой линии производства...",
    date: "15 декабря 2023"
  }
};

export const configListItemInDgPopup = {
  cardTemplateSelector: "#dg-list-item-template",
  cardSelector: ".dg-popup__list-item",
  configFields: [
    {
      selector: ".list-it",
      whatChange: "textContent",
      privateVarname: "_listItemElem",
      key_in_dataobj: "text"
    }
  ],
  dataobj_test: { // пример объекта данных для элемента списка
    text: "Пример текста элемента списка"
  }
};

export const configDgPopup = {
  popupSelector: ".dg__popup", // селектор модального окна
  buttonCloseSelector: ".dg__popup-close-button",
  configFields: [
    {
      selector: ".dg__popup-image",
      whatChange: "src",
      privateVarname: "_image",
      key_in_dataobj: "image"
    },
    {
      selector: ".dg__popup-image",
      whatChange: "alt",
      privateVarname: "_imageAlt",
      key_in_dataobj: "title"
    },
    {
      selector: ".dg__popup-info-title",
      whatChange: "textContent",
      privateVarname: "_title",
      key_in_dataobj: "title"
    },
    {
      selector: ".dg__popup-info-text",
      whatChange: "textContent",
      privateVarname: "_intro",
      key_in_dataobj: "intro"
    },
    {
      selector: ".dg__popup-list",
      whatChange: "array",
      privateVarname: "_list",
      key_in_dataobj: "list",
      configForInnerSection: configListItemInDgPopup // ссылка на конфиг для элементов массива
    },
    {
      selector: ".dg__popup-link_more",
      whatChange: "href",
      privateVarname: "_baseUrl",
      key_in_dataobj: "baseUrl"
    }
  ],
  dataobj_test: { // пример объекта данных для модального окна
    image: "/images/dg-popup-image.jpg",
    title: "Заголовок модального окна",
    intro: "Описание или вводный текст модального окна",
    baseUrl: "/page.html",
    list: [
      { text: "Элемент списка 1" },
      { text: "Элемент списка 2" },
      { text: "Элемент списка 3" }
    ]
  }
};

export const configCardBlog = {
  cardTemplateSelector: "#blog-card",
  cardSelector: ".blog-grid__list-item",
  configFields: [
    {
      selector: ".blog-grid__title",
      whatChange: "textContent",
      privateVarname: "_titleElem",
      key_in_dataobj: "h1"
    },
    {
      selector: ".blog-grid__description",
      whatChange: "textContent",
      privateVarname: "_descriptionElem",
      key_in_dataobj: "description"
    },
    {
      selector: ".blog-grid__link",
      whatChange: "href",
      privateVarname: "_linkElem",
      key_in_dataobj: "isStaticPage"
    }
  ],
  dataobj_test: { // пример объекта данных для карточки блога
    h1: "Как выбрать теплообменник для котельной",
    description: "Подробное руководство по выбору оптимального теплообменника для вашей котельной...",
    isStaticPage: "/blog/kak-vybrat-teploobmennik.html"
  }
};

export const configMiniCard = {
  cardTemplateSelector: '#item-obj-new-template',
  cardSelector: '.card-obk-mini',
  configFields: [
    {
      selector: ".poster-image",
      whatChange: "src",
      privateVarname: "_posterElem",
      key_in_dataobj: "poster"
    },
    {
      selector: ".title-mini-card",
      whatChange: "textContent",
      privateVarname: "_titleElem",
      key_in_dataobj: "title"
    },
    {
      selector: ".desc-mini-card",
      whatChange: "textContent",
      privateVarname: "_descElem",
      key_in_dataobj: "subtitle"
    }
  ],
  dataobj_test: { // пример объекта данных для мини-карточки
    poster: "/images/mini-card-poster.jpg",
    title: "Мини-карточка",
    subtitle: "Краткое описание мини-карточки"
  }
};