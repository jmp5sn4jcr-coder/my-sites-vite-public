import { tagsAliases } from "../utils/constants";

export const configCardProjectHorizontal = {
  cardTemplateSelector: "#project-horizontal-template", // cardTemplateSelector
  cardSelector: '.projects__item', // cardSelector,
  configFields: [
    {
      selector: '.projects__image',
      whatChange: 'src',
      privateVarname: '_cardImageSrc',
      key_in_dataobj: 'link'
    },
    {
      selector: '.projects__image',
      whatChange: 'alt',
      privateVarname: '_cardImageAlt',
      key_in_dataobj: 'name'
    },
    {
      selector: '.projects__item-description',
      whatChange: 'textContent',
      privateVarname: '_cardHeading',
      key_in_dataobj: 'name'
    },
    {
      selector: '.column-description-link',
      whatChange: 'href',
      privateVarname: '_linkEl',
      key_in_dataobj: 'path'
    },
    {
      selector: '.projects__to-model',
      whatChange: 'textContent',
      privateVarname: '_toModelDesc',
      key_in_dataobj: 'to'
    },
    {
      selector: '.projects__to-q',
      whatChange: 'textContent',
      privateVarname: '_toQDesc',
      key_in_dataobj: 'q'
    },
    {
      selector: '.projects__to-naznach',
      whatChange: 'textContent',
      privateVarname: '_naznachDesc',
      key_in_dataobj: 'naznach'
    }
  ],
  dataobj_test: {
      name: "Котельная квартала №34, г. Уфа, жилой район «Затон-Восточный»",
      link: '/images/b46f607e557fa86ce5de.png',
      to: "ТИ82-201",
      naznach: "в котельной микрорайона",
      q: "17500 кВт",
      animateClass: 'animate__fadeIn',
      path: '/blog-proizvodstva/teploobmenniki-gvs-object-p-zaton-vostok.html'
  }
};


export const articleCardConfig = {
  cardTemplateSelector: '#article-template', // cardTemplateSelector
  cardSelector: '.card-item', // cardSelector
  configFields : [
  {
    selector: '.card-item-title',
    whatChange: 'textContent',
    privateVarname: '_cardHeading',
    key_in_dataobj: 'heading'
  },
  {
    selector: '.card-item-description',
    whatChange: 'textContent',
    privateVarname: '_cardDescription',
    key_in_dataobj: 'description'
  },
  {
    selector: '.card-item-link',
    whatChange: 'href',
    privateVarname: '_link',
    key_in_dataobj: 'linkPath'
  },
  {
    selector: '.card-item-header',
    whatChange: 'array',
    privateVarname: '_tagsSection',
    key_in_dataobj: 'tags',
    configForInnerSection: {
      cardTemplateSelector: "#tag-template",
      cardSelector: ".infoitem__span-button",
      configFields: [{
        selector: ".text",
        whatChange: "textContent",
        privateVarname: "_tagMaintext",
        key_in_dataobj: "name",
        formatter: (item)=> `${tagsAliases[item] ?? 'Другое'}`
      }]
    }
  }
]};


  export const configUserCardWithAvatar = {
    cardTemplateSelector: '#message-template-avatar',
    cardSelector: '.message',
    configFields: [
      {
        "selector": ".message__paragraph",
        "whatChange": "textContent",
        "privateVarname": "_paragraphElement",
        "key_in_dataobj": "text"
      },
      {
        "selector": ".message__avatar",
        "whatChange": "src",
        "privateVarname": "_avatarElement",
        "key_in_dataobj": "image"
      },
      {
        "selector": ".message__avatar",
        "whatChange": "alt",
        "privateVarname": "_avatarAltElement",
        "key_in_dataobj": "text"
      },
    ]
  }

  export const configMessageWithRaschet = {
    cardTemplateSelector: '#message-template-raschet',
    cardSelector: '.message',
    configFields: [
      {
        "selector": ".message__paragraph",
        "whatChange": "textContent",
        "privateVarname": "_paragraphElement",
        "key_in_dataobj": "intro"
      },
      {
          "selector": ".message__avatar",
          "whatChange": "src",
          "privateVarname": "_avatarElement",
          "key_in_dataobj": "image"
      },
      {
          "selector": ".message__avatar",
          "whatChange": "alt",
          "privateVarname": "_avatarAltElement",
          "key_in_dataobj": "intro"
      },
      {
          "selector": ".name",
          "whatChange": "textContent",
          "privateVarname": "_nameElement",
          "key_in_dataobj": "name"
      },
      {
          "selector": ".email",
          "whatChange": "textContent",
          "privateVarname": "_emailElement",
          "key_in_dataobj": "email"
      },
      {
          "selector": ".tel",
          "whatChange": "textContent",
          "privateVarname": "_telElement",
          "key_in_dataobj": "tel"
      },
      {
          "selector": ".moshnost",
          "whatChange": "textContent",
          "privateVarname": "_moshnostElement",
          "key_in_dataobj": "moshnost"
      },
      {
          "selector": ".moshnostMeasure",
          "whatChange": "textContent",
          "privateVarname": "_moshnostMeasureElement",
          "key_in_dataobj": "moshnostMeasure"
      },
      {
          "selector": ".rashod",
          "whatChange": "textContent",
          "privateVarname": "_rashodElement",
          "key_in_dataobj": "rashod"
      },
      {
          "selector": ".rashodMeasure",
          "whatChange": "textContent",
          "privateVarname": "_rashodMeasureElement",
          "key_in_dataobj": "rashodMeasure"
      },
      {
          "selector": ".sredaGr",
          "whatChange": "textContent",
          "privateVarname": "_sredaGrElement",
          "key_in_dataobj": "sredaGr"
      },
      {
          "selector": ".sredaNagr",
          "whatChange": "textContent",
          "privateVarname": "_sredaNagrElement",
          "key_in_dataobj": "sredaNagr"
      },
      {
          "selector": ".tGrIn",
          "whatChange": "textContent",
          "privateVarname": "_tGrInElement",
          "key_in_dataobj": "tGrIn"
      },
      {
          "selector": ".tGrOut",
          "whatChange": "textContent",
          "privateVarname": "_tGrOutElement",
          "key_in_dataobj": "tGrOut"
      },
      {
          "selector": ".tNagrIn",
          "whatChange": "textContent",
          "privateVarname": "_tNagrInElement",
          "key_in_dataobj": "tNagrIn"
      },
      {
          "selector": ".tNagrOut",
          "whatChange": "textContent",
          "privateVarname": "_tNagrOutElement",
          "key_in_dataobj": "tNagrOut"
      }
  ]
};


export const configCardPhoneAdvanced = {
  cardTemplateSelector: "#phone-template-advanced",
  cardSelector: '.contact-phone',
  configFields: [
    {
      selector: '.phone-link',
      whatChange: 'href',
      privateVarname: '_phoneLink',
      key_in_dataobj: 'tel_url'
    },
    {
      selector: '.phone-text',
      whatChange: 'textContent',
      privateVarname: '_phoneText',
      key_in_dataobj: 'tel_text'
    }
  ],
  dataobj_test: {
    tel_url: "tel:88007000958",
    tel_text: "8 800 700-09-58"
  }
};

export const configCardEmailAdvanced = {
  cardTemplateSelector: "#email-template-advanced",
  cardSelector: '.contact-email',
  configFields: [
    {
      selector: '.email-link',
      whatChange: 'href',
      privateVarname: '_emailLink',
      key_in_dataobj: 'email_url'
    },
    {
      selector: '.email-text',
      whatChange: 'textContent',
      privateVarname: '_emailText',
      key_in_dataobj: 'email_text'
    }
  ],
  dataobj_test: {
    email_url: "mailto:info@example.com",
    email_text: "info@example.com"
  }
};

export const partnerCardConfig = {
  cardTemplateSelector: '#partner-template-advanced',
  cardSelector: '.partner-card',
  configFields: [
    {
      selector: '.partner-name',
      whatChange: 'textContent',
      privateVarname: '_partnerName',
      key_in_dataobj: 'nameOfPartner'
    },
    {
      selector: '.partner-city',
      whatChange: 'textContent',
      privateVarname: '_partnerCity',
      key_in_dataobj: 'city'
    },
    {
      selector: '.partner-logo',
      whatChange: 'src',
      privateVarname: '_partnerLogo',
      key_in_dataobj: 'logo'
    },
    {
      selector: '.partner-logo',
      whatChange: 'alt',
      privateVarname: '_partnerLogoAlt',
      key_in_dataobj: 'nameOfPartner'
    },
    {
      selector: '.partner-site',
      whatChange: 'href',
      privateVarname: '_partnerSite',
      key_in_dataobj: 'site'
    },
    {
      selector: '.partner-site',
      whatChange: 'textContent',
      privateVarname: '_partnerSiteText',
      key_in_dataobj: 'site'
    },
    {
      selector: '.telephones-section',
      whatChange: 'array',
      privateVarname: '_telsSection',
      key_in_dataobj: 'telephoneNumbers',
      configForInnerSection: configCardPhoneAdvanced // Используем ранее созданный конфиг
    },
    {
      selector: '.emails-section',
      whatChange: 'array',
      privateVarname: '_emailsSection',
      key_in_dataobj: 'emails',
      configForInnerSection: configCardEmailAdvanced // Используем ранее созданный конфиг
    }
  ],
  dataobj_test: {
    nameOfPartner: "ООО «Хортэк-ОПТ»",
    city: "Санкт-Петербург",
    logo: '/images/partners/hortek-logo.png',
    emails: [
      { email_url: "mailto:info@hortek.ru", email_text: "info@hortek.ru" },
      { email_url: "mailto:sales@hortek.ru", email_text: "sales@hortek.ru" }
    ],
    site: 'https://hortek.ru',
    telephoneNumbers: [
      { tel_url: "tel:+78121234567", tel_text: "+7 (812) 123-45-67" },
      { tel_url: "tel:+78001234567", tel_text: "8 (800) 123-45-67" }
    ]
  }
};

export const partnerButtonCardConfig = {
  cardTemplateSelector: '#partner-item-template-adv',
  cardSelector: '.map__list-item',
  configFields: [
    {
      selector: '.city',
      whatChange: 'textContent',
      privateVarname: '_mapTitleButtonEl',
      key_in_dataobj: 'name'
    }
  ],
  dataobj_test: {
    name: "Санкт-Петербург",
    textId: "sankt-peterburg",
    htmlData: []
  }
}

export const mapPopupConfig = {
  popupSelector: '.map__popup',
  buttonCloseSelector: '.popup-button-close',
  additional: {
      openedClass: 'map__popup_opened',
      listeners: {
        overlay: false, esc: false, bodyfix: false
      }
  },
  configFields: [
    {
      selector: '.map-popup-city',
      whatChange: 'textContent',
      privateVarname: '_mapTitleEl',
      key_in_dataobj: 'name'
    },
    {
      selector: '.map__popup-container',
      whatChange: 'array',
      privateVarname: '_mapCardPartnersSection',
      key_in_dataobj: 'htmlData',
      configForInnerSection: partnerCardConfig
    }
  ],
   dataobj_test: {
    name: "Санкт-Петербург",
    textId: "sankt-peterburg",
    htmlData: [
        {
            "city": "Санкт-Петербург",
            "city_text_id": "sankt-peterburg",
            "emails": [
              { email_url: "mailto:info@hortek.ru", email_text: "info@hortek.ru" },
              { email_url: "mailto:sales@hortek.ru", email_text: "sales@hortek.ru" }
            ],
            "id": 25,
            "logo": null,
            "nameOfPartner": "ООО «Хортэк-ОПТ»",
            "site": null,
            "telephoneNumbers": [
              { tel_url: "tel:+78121234567", tel_text: "+7 (812) 123-45-67" },
              { tel_url: "tel:+78001234567", tel_text: "8 (800) 123-45-67" }
            ]
        },
        {
            "city": "Санкт-Петербург",
            "city_text_id": "sankt-peterburg",
            "emails": [
              { email_url: "mailto:info@hortek.ru", email_text: "info@hortek.ru" },
              { email_url: "mailto:sales@hortek.ru", email_text: "sales@hortek.ru" }
            ],
            "id": 26,
            "logo": null,
            "nameOfPartner": "ООО «Спарта»",
            "site": null,
            "telephoneNumbers": [
              { tel_url: "tel:+78121234567", tel_text: "+7 (812) 123-45-67" },
              { tel_url: "tel:+78001234567", tel_text: "8 (800) 123-45-67" }
            ]
        }
    ],

  }
}

export const configPopupHeatExchange = {
  popupSelector: ".popup-to", // селектор модального окна
  buttonCloseSelector: ".popup__button-close",
  configFields: [
    {
      selector: ".popup__to-img",
      whatChange: "src",
      privateVarname: "_popupImage",
      key_in_dataobj: "img"
    },
    {
      selector: ".popup__to-img",
      whatChange: "alt",
      privateVarname: "_popupImageAlt",
      key_in_dataobj: "name"
    },
    {
      selector: ".popup__to-name",
      whatChange: "textContent",
      privateVarname: "_popupToName",
      key_in_dataobj: "name"
    },
    {
      selector: ".popup__to-desc",
      whatChange: "textContent",
      privateVarname: "_popupImageDesc",
      key_in_dataobj: "desc"
    },
    {
      selector: ".popup__to-3dlink",
      whatChange: "href",
      privateVarname: "_link3d",
      key_in_dataobj: "link3d"
    },
    {
      selector: ".popup__to-3dlink",
      whatChange: "textContent",
      privateVarname: "_link3dText",
      key_in_dataobj: "link3d"
    },
    {
      selector: ".popup__to-baseurl",
      whatChange: "href",
      privateVarname: "_baseurl",
      key_in_dataobj: "baseUrl"
    },
    {
      selector: ".popup__to-baseurl",
      whatChange: "textContent",
      privateVarname: "_baseurlText",
      key_in_dataobj: "baseUrlText"
    }
  ],
  dataobj_test: { // пример объекта данных для модального окна
    name: "ТИ82-201",
    img: "/images/teploobmennik-ti82-201.png",
    desc: "Пластинчатый теплообменник для ГВС мощностью 17.5 МВт",
    link3d: "/3d-models/ti82-201.zip",
    baseUrl: "/catalog/teploobmenniki/ti82-201.html"
  }
};