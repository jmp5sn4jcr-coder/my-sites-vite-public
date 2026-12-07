const ROUTES = {
    calc: '/raschet-teplovogo-punkta/',
    calcBtp: '/raschet-teplovogo-punkta/',
    calcPto: '/raschet-i-podbor-teploobmennika/',

    pto: '/plastinchatye-teploobmenniki/',
    ptoCatalog: '/plastinchatye-teploobmenniki/catalog/',
    ptoRaschets: '/plastinchatye-teploobmenniki/raschets/',
    
    btp: '/blochnye-teplovye-punkty/',
    btpSchemes: '/blochnye-teplovye-punkty/schemes/',
    btpPro: '/blochnye-teplovye-punkty/proektirovshchikam/',
    ///blochnye-teplovye-punkty/proektirovshchikam/poyasnitelnaya-zapiska-k-proektu-teplovogo-punkta.html
    ///blochnye-teplovye-punkty/proektirovshchikam/principialnaya-skhema-teplovogo-punkta.html
    ///blochnye-teplovye-punkty/proektirovshchikam/rasstanovka-blokov-teplovogo-punkta.html
    ///blochnye-teplovye-punkty/proektirovshchikam/specifikaciya-oborudovaniya-teplovogo-punkta.html
    ///blochnye-teplovye-punkty/proektirovshchikam/listy-podbora-teploobmennikov-i-nasosov.html

    oprosBtpDownload: '/documents/oprosnyy-list-dlya-btp-teplovogo-punkta.docx',
    oprosPtoDownload: '/documents/oprosnyy-list-dlya-podbora-teploobmennika.doc',

    catalogBtpDownload: '/documents/katalog-blochnyh-teplovyh-punktov.pdf',

    about: '/about/',
    contacts: '/contacts.html',
    sonsent: '/sonsent/',
};


const standartClasses = {
  popupImageClass: 'popup-image-item',
  ctaButtonClass: 'cta-button',
}

const sch_items = [
  {
    "id": 6,
    "id_sort": 1,
    "text_id": "vvoda",
    "image": "api-images/gallery/mary/uzel-vvoda-i-ucheta-skhematichno.png",
    "alt": "Узел ввода и учета схематично",
    "title": "Узел ввода и учёта",
    "intro": "Узел ввода и учёта используется в следующих целях:",
    "list": ["Ввод трубопроводов системы теплоснабжения в здание или сооружение;","Очистка теплоносителя;","Учёт поступающей тепловой энергии;","Регулировка расхода в соответствии с заданным графиком температуры."],
    "baseUrl": "/blochnye-teplovye-punkty/schemes/vvoda.html",
    "titleNumber": "01"
  },
  {
    "id": 5,
    "id_sort": 2,
    "text_id": "so-zav",
    "image": "api-images/gallery/mary/uzel-otopleniya-zavisimaya-skhema-skhematichno.png",
    "alt": "Узел отопления зависимая схема схематично",
    "title": "Узел отопления с зависимой схемой подключения",
    "intro": "Зависимая схема системы отопления подразумевает подключение системы без теплообменника. Другими словами, система не разделяется на два независимых контура. Поддержание температур и управление насосом осуществляется с помощью автоматики.",
    "list": ["Экономный вариант теплового узла отопления","Не допускается к использованию в новых проектах жилых домов"],
    "baseUrl": "/blochnye-teplovye-punkty/schemes/so-zav.html",
    "titleNumber": "02"
  },
  {
    "id": 4,
    "id_sort": 3,
    "text_id": "so-nezav",
    "image": "api-images/gallery/mary/uzel-otopleniya-nezavisimaya-skhema-skhematichno.png",
    "alt": "Узел отопления независимая схема схематично",
    "title": "Узел отопления с независимой схемой подключения",
    "intro": "Присоединение системы отопления через теплообменник является предпочтительным, так как в этом случае осуществляется гидравлическое разделение внутренней системы здания и тепловой сети.",
    "list": ["Улучшается процесс регулирования отпуска тепла, тем самым обеспечивается наивысшая надежность системы теплоснабжения","Потребляемые ресурсы экономятся примерно на 10-40%"],
    "baseUrl": "/blochnye-teplovye-punkty/schemes/so-nezav.html",
    "titleNumber": "03"
  },
  {
    "id": 2,
    "id_sort": 4,
    "text_id": "gvs-one-step",
    "image": "api-images/gallery/mary/uzel-gvs-odnostupenchatyj-skhematichno.png",
    "alt": "Узел ГВС одноступенчатый схематично",
    "title": "Узел ГВС одноступенчатая схема",
    "intro": "Одноступенчатая схема является наиболее простой для присоединения теплообменников горячего водоснабжения.",
    "list": ["Самый распространенный вариант узла гвс","Не используется тепло от системы отопления"],
    "baseUrl": "/blochnye-teplovye-punkty/schemes/gvs-odn.html",
    "titleNumber": "04"
  },
  {
    "id": 1,
    "id_sort": 5,
    "text_id": "gvs-two-step",
    "image": "api-images/gallery/mary/uzel-gvs-dvukhstupenchiataya-skhema-skhematichno.png",
    "alt": "Узел ГВС двухступенчиатая схема схематично",
    "title": "Узел ГВС двухступенчатая схема",
    "intro": "В такой схеме подключения ГВС используется тепло от обратки системы отопления. Обратка из СО подключается к первой ступени теплообменника.",
    "list": ["Если соотношение нагрузок ГВС и отопления 0,2 ≤ Qгвс/Qсо ≤ 1, рекомендуется применять двухступенчатую смешанную схему","Такая схема более экономичная в сравнение с одноступенчатой"],
    "baseUrl": "/blochnye-teplovye-punkty/schemes/gvs-two-step.html",
    "titleNumber": "05"
  },
  {
    "id": 3,
    "id_sort": 6,
    "text_id": "gvs-reserve-pto",
    "image": "api-images/gallery/mary/uzel-gvs-s-rezervnym-teplloobmennikom-skhematichno.png",
    "alt": "Узел ГВС с резервным тепллообменником схематично",
    "title": "Узел ГВС с резервными теплообменниками",
    "intro": "Узлы с резервными теплообменниками необходимы не всем, а лишь некоторым категориям потребителей.",
    "list": ["Потребители, не допускающие перерывов в подаче расчётного количества теплоты и снижения температуры воздуха в помещениях ниже предусмотренных ГОСТ 30494","Потребители, допускающие снижение температуры в отапливаемых помещениях на период ликвидации аварии, но не более 54 часов.","Иные потребители"],
    "baseUrl": "/blochnye-teplovye-punkty/schemes/gvs-reserve.html",
    "titleNumber": "06"
  }
]


export {
  ROUTES,
  standartClasses,
  sch_items
}