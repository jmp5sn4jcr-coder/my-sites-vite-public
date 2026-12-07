//import zatonUfa from '../../images/projects/ufa_zaton.png';
//import timashevskCondit from '../../images/projects/timashevsk_condit.png';
//import ufaUmnDom from '../../images/projects/ufa_umn_dom.png';

const ti025Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-5.png';  // UT5
const ti077Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-7.png';  // UT7
const ti09Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-11.png';  // UT11 (ti-09)
const ti12Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-15.png';  // UT15 (ti-12)
const ti13Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-21.png';  // UT21 (ti-13)
const ti16_5Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-27.png';  // UT27 (ti-16-5)
const ti18Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-25.png';  // UT25 (ti-18)
const ti28Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-32.png';  // UT32 (ti-28)
const ti45Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-34.png';  // UT34 (ti-45)
const ti65Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-37.png';  // UT37 (ti-65)
const ti52Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-44.png';  // UT44 (ti-52)
const ti82Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-47.png';  // UT47 (ti-82)
const ti95Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-53.png';  // UT53 (ti-95)
const ti116Img = 'https://www.utermo.ru/api-images/gallery/mary/ut-57.png';  // UT57 (ti-116)

import schVvoda from '../../images/schemes_btp/3d/vvoda.png';
import schSoNezav from '../../images/schemes_btp/3d/so-nezav.png';
import schSoZav from '../../images/schemes_btp/3d/so-zav.png';
import schGvsOneStep from '../../images/schemes_btp/3d/gvs-one-step.png';
import schGvsTwoStep from '../../images/schemes_btp/3d/gvs-two-step.png';
import schGvsReserve from '../../images/schemes_btp/3d/gvs-reserve-pto.png';

export const callbackFormId = 'mdoygyzz';


//секция, куда загружаются карточки проектов
export const projectsContainerSelector = '.projects__items';

//template карточки проекта
export const projectTemplateSelector = "#project-template";
export const projectHorizontalTemplateSelector = "#project-horizontal-template";


const blogPath = 'blog-proizvodstva'

export const tagsAliases = {
  'gkh' : 'ЖКХ',
  'project': 'Проект',
  'btp': 'БТП',
  'food': 'Пищевые',
  'example': 'Пример расчёта',
  'prod': 'Продукция',
}

export const initialHeatEx = {
  "ti-025": {
    name: "UT 5",
    img: ti025Img,
    desc: "UT5 – имеет широкую гамму подключения патрубков: Ду20, Ду25, Ду32, Ду40. Применение: небольшие промышленные помещения, коттеджи, здания детских садов, подогрев бассейнов, обогрев гаражных помещений.",
    link3d: "https://disk.yandex.ru/d/p4EH75u--S1Dzg",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-025.html",
  },
  "ti-077": {
    name: "UT 7",
    img: ti077Img,
    desc: `UT7 – имеет широкую гамму подключения патрубков: Ду25, Ду32, Ду40.
    Подходит для задач ЖКХ на типовые 5ти этажные дома.
    типоразмер также часто применяется в пищевой отрасли. (в т.ч. в многоступенчатом исполнении)`,
    link3d: "https://disk.yandex.ru/d/kEiGbHo7Fi8Uwg",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-077.html",
  },
  "ti-09": {
    name: "UT 11",
    img: ti077Img,
    desc: `UT11 – имеет широкую гамму подключения патрубков: Ду32, Ду40, Ду50.
    Новый теплообменник на базе гофрированной пластины нового типоразмера.
    типоразмер также часто применяется в пищевой отрасли. (в т.ч. в многоступенчатом исполнении)`,
    link3d: "https://disk.yandex.ru/d/kEiGbHo7Fi8Uwg",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-09.html",
  },
  "ti-12": {
    name: "UT 15",
    img: ti077Img,
    desc: `UT15 – имеет широкую гамму подключения патрубков: Ду32, Ду40, Ду50.
    Новый теплообменник на базе гофрированной пластины нового типоразмера.`,
    link3d: "https://disk.yandex.ru/d/kEiGbHo7Fi8Uwg",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-12.html",
  },
  "ti-13": {
    name: "UT 21",
    img: ti13Img,
    desc: `UT21 – имеет подключения патрубков: Ду50, Ду65.
    Применение: если ориентироваться на жилые дома, данный теплообменник подходит на типовой 4-6 подъездный 9-ти этажный жилой дом.`,
    link3d: "https://disk.yandex.ru/d/7C26Ov2CVbgl6w",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-13.html",
  },
  "ti-18": {
    name: "UT 25",
    img: ti18Img,
    desc: `UT25 – имеет гамму подключения патрубков: Ду50, Ду65.
    Применение: если ориентироваться на жилые дома, данный теплообменник зачастую используются в многоквартирных высотных домах.
    Теплообменный аппарат похож на UT13, но в отличие от него лучше справляется с более жесткими температурными режимами`,
    link3d: "https://disk.yandex.ru/d/O2lzhXAOWaA4ug",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-18.html",
  },
  "ti-16-5": {
    name: "UT 27",
    img: "",
    desc: `UT27 – имеет подключение патрубков ДУ50, ДУ65, ДУ80.
    Если температурные графики не типовые (не отопление и гвс), с небольшим перепадом температур,
    специфические среды, программа расчёта вероятно подберет данный теплообменник.
    Зачастую он подбирается, когда требуется охладить жидкость на 1-3 градуса при небольших тепловых нагрузках`,
    link3d: "",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-16-5.html",
  },
  "ti-28": {
    name: "UT 32",
    img: ti28Img,
    desc: "UT32 – имеет подключения патрубков: ДУ100, ДУ125.",
    link3d: "https://disk.yandex.ru/d/3lo5g4MpzvYFcA",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-28.html",
  },
  "ti-45": {
    name: "UT 34",
    img: ti45Img,
    desc: "UT34 – имеет подключения патрубков: ДУ100, ДУ125",

    link3d: "https://disk.yandex.ru/d/3lo5g4MpzvYFcA",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-45.html",
  },
  "ti-65": {
    name: "UT 37",
    img: ti65Img,
    desc: "UT37 – имеет подключения патрубков: ДУ100, ДУ125.",
    link3d: "https://disk.yandex.ru/d/1c62zYE1I9yvyA",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-65.html",
  },
  "ti-52": {
    name: "UT 44",
    img: ti52Img,
    desc: `UT44 – имеет подключение ДУ150.
    Применение: промышленные заводы, центральные тепловые пункты (ЦТП), центральные котельные.
    Масштаб обогрева - микрорайоны, большие торговые и бизнес центры (крупной квадратуры от 15 000 квадратных метров и более)`,
    link3d: "https://disk.yandex.ru/d/1c62zYE1I9yvyA",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-52.html",
  },
  "ti-82": {
    name: "UT 47",
    img: ti82Img,
    desc: `UT47 – имеет подключение ДУ150. В отличие от UT52 имеет более удлиненную пластину, что позволяет удерживать больший перепад температур.
    Применение аналогичное UT52: промышленные заводы, центральные тепловые пункты (ЦТП), котельные микрорайонов.
    Зачастую применяется также в больших торговых и бизнес центрах (крупной квадратуры от 15 000 квадратных метров и более).`,
    link3d: "https://disk.yandex.ru/d/1c62zYE1I9yvyA",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-82.html",
  },
  "ti-95": {
    name: "UT 53",
    img: ti95Img,
    desc: `UT53 – имеет подключения патрубков: ДУ200, ДУ250.
    Применение: ТЭЦ. (Обогревается совокупность микрорайонов)`,

    link3d: "",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-95.html",
  },
  "ti-116": {
    name: "UT 57",
    img: ti116Img,
    desc: `UT57 – имеет подключения патрубков: ДУ200, ДУ250.
    Применение: ТЭЦ. (Обогревается совокупность микрорайонов)`,
    link3d: "",
    baseUrl: "/plastinchatye-teploobmenniki/catalog/ti-116.html",
  },
};

//секция, куда загружаются карточки проектов
export const cardsContainerSelector = '.projects__items';

//template карточки проекта
export const cardTemplateSelector = "#project-template";

export const partnersSectionConfig = {
  containerSelector: '.map__list',
  itemTemplateSelelector: '#partner-item-template',
  activeClass: 'map__list-item_active',
}

//селекторы модальных окон
export const callBackPopupSelector = '.popup-callback';
export const popupWithToSelector = '.popup-to';
export const popupWithMenuSelector = '.popup-menu';

//конфиги
// конфиг селекторов в модальном окне с карUTной и подписью

export const dgPopupConfig = {
  imageSchemeSelector: '.dg__popup-image',
  schemeContainerSelector: '.dg__popup-image-slider',
  titleSelector: '.dg__popup-info-title',
  introSelector: '.dg__popup-info-text',
  listSelector: '.dg__popup-list',

  clickedItemSelector: '.dg__list-item',
}

export const popupPtoWithObjectSelector = '.popup-pto-obj';
export const ptoObjPopupConfig = {
  popupPosterSelector: '.popup-pto-obj-poster',
  popupRegionSelector: '.popup-pto-obj-region',
  popupTitleSelector: '.popup-pto-obj-title',
  popupLocationSelector: '.popup-pto-obj-location',
  popupSubtitleSelector: '.popup-pto-obj-subtitle',
  popupEquipmentSelector: '.popup-pto-obj-equip',
  popupDescSelector: '.popup-pto-obj-desc',
};
export const popupNewsSelector = '.popup-news-item';
export const newsPopupConfig = {
  popupPosterSelector: '.popup-news-poster',
  popupTitleSelector: '.popup-title',
  popupDescSelector: '.popup-desc',
  popupDateSelector: '.popup-news-date'
};

export const schemesDg = [
  {
    id: "vvoda",
    image: schVvoda,
    title: "Узел ввода и учёта",
    intro: "Узел ввода и учёта используется в следующих целях:",
    list: [
      "Ввод трубопроводов системы теплоснабжения в здание или сооружение;",
      "Очистка теплоносителя;",
      "Учёт поступающей тепловой энергии;",
      "Регулировка расхода в соответствии с заданным графиком температуры.",
    ],
    baseUrl: "/blochnye-teplovye-punkty/schemes/vvoda.html",
  },
  {
    id: "so-zav",
    image: schSoZav,
    title: "Узел отопления с зависимой схемой подключения",
    intro: `Зависимая схема системы отопления подразумевает подключение системы без теплообменника. Другими словами, система не
    разделяется на два независимых контура. Поддержание температур и управление насосом осуществляется с помощью
    автоматики.`,
    list: ["Экономный вариант теплового узла отопления", "Не допускается к использованию в новых проектах жилых домов"],
    baseUrl: "/blochnye-teplovye-punkty/schemes/so-zav.html",
  },
  {
    id: "so-nezav",
    image: schSoNezav,
    title: "Узел отопления с независимой схемой подключения",
    intro:
      "Присоединение системы отопления через теплообменник является предпочтительным, так как в этом случае осуществляется гидравлическое разделение внутренней системы здания и тепловой сети.",
    list: [
      "Улучшается процесс регулирования отпуска тепла, тем самым обеспечивается наивысшая надежность системы теплоснабжения",
      "Потребляемые ресурсы экономятся примерно на 10-40%",
    ],
    baseUrl: "/blochnye-teplovye-punkty/schemes/so-nezav.html",
  },
  {
    id: "gvs-one-step",
    image: schGvsOneStep,
    title: "Узел ГВС одноступенчатая схема",
    intro:
      "Одноступенчатая схема является наиболее простой для присоединения теплообменников горячего водоснабжения.",
    list: ["Самый распространенный вариант узла гвс", "Не используется тепло от системы отопления"],
    baseUrl: "/blochnye-teplovye-punkty/schemes/gvs-odn.html",
  },
  {
    id: "gvs-two-step",
    image: schGvsTwoStep,
    title: "Узел ГВС двухступенчатая схема",
    intro:
      "В такой схеме подключения ГВС используется тепло от обратки системы отопления. Обратка из СО подключается к первой ступени теплообменника.",
    list: [
      "Если соотношение нагрузок ГВС и отопления 0,2 ≤ Qгвс/Qсо ≤ 1, рекомендуется применять двухступенчатую смешанную схему",
      "Такая схема более экономичная в сравнение с одноступенчатой",
    ],
    baseUrl: "/blochnye-teplovye-punkty/schemes/gvs-two-step.html",
  },
  {
    id: "gvs-reserve-pto",
    image: schGvsReserve,
    title: "Узел ГВС с резервными теплообменниками",
    intro:
      "Узлы с резервными теплообменниками необходимы не всем, а лишь некоторым категориям потребителей.",
    list: [
      "Потребители, не допускающие перерывов в подаче расчётного количества теплоты и снижения температуры воздуха в помещениях ниже предусмотренных ГОСТ 30494",
      "Потребители, допускающие снижение температуры в отапливаемых помещениях на период ликвидации аварии, но не более 54 часов.",
      "Иные потребители",
    ],
    baseUrl: "/blochnye-teplovye-punkty/schemes/gvs-reserve.html",
  },
];


export const popupToConfig = {
  popupImageToSelector: '.popup__to-img',
  popupImageContainerSelector: '.popup__to-img-container',
  popupImageNameSelector: '.popup__to-name',
  popupImageDescSelector: '.popup__to-desc',
  popupImageLink3dSelector: '.popup__to-3dlink',
}

export const formValidatorConfig = {
  inputSelector: '.raschet-bem__input',
  submitButtonSelector: '.button-bem',
  inactiveButtonClass: 'popup__button-save_disabled',
  inputErrorClass: 'raschet-bem__input_type_error',
  errorClass: 'raschet-bem__input-error_visible'
}

export const raschetValidatorConfig = {
  inputSelector: '.raschet-bem__input',
  submitButtonSelector: '.raschet-bem__submit-button',
  inactiveButtonClass: 'raschet-bem__submit-button_disabled',
  inputErrorClass: 'raschet-bem__input_type_error',
  errorClass: 'raschet-bem__input-error_visible'
}

