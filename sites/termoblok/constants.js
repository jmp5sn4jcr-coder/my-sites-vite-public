const ROUTES1 = {
    catalog: '/catalog/',
    calc: '/equipment-selection/',
    productuion: '/production.html',
    blog: '/blog-proizvodstva/',

    pto: '/plastinchatye-teploobmenniki/',
    ptoRaschets: '/plastinchatye-teploobmenniki/raschets/',
    ptoOtopAgr: '/plastinchatye-teploobmenniki/otoplenie/',
    ptoGvsAgr: '/plastinchatye-teploobmenniki/goryachee-vodosnabzhenie-gvs/',
  
    ptoFood: '/pishchevye-teploobmenniki.html',

    btp: '/blochnye-teplovye-punkty/',
    pou: '/pasterizatsionno-okhladitelnye-ustanovki.html',
    about: '/about/',
    service: '/service.html',
    contacts: '/contacts.html',
    //vacs: '/about/vakansii/',
};

const ROUTES_SPEC = {

  ptoNewGofr: '/plastinchatye-teploobmenniki/novaya-rossijskaya-plastina-teploobmennika.html',
  ptoTeploizol: '/plastinchatye-teploobmenniki/teploizolyaciya.html',
  ptoPayan: '/plastinchatye-teploobmenniki/plastinchatye-payanye-teploobmenniki/',
  ptoPoddony: '/plastinchatye-teploobmenniki/poddony-iz-nerzhaveyushchej-stali.html'
}

export const featuresForCats = {
}

export const standartClasses = {
  popupImageClass: 'popup-image-item',
  ctaButtonClass: 'cta-button',
}

export const ROUTES = {
  ...ROUTES1,
  ...ROUTES_SPEC
};

export const ROUTES_SITEMAP = ROUTES1;

const charsSequence = ["h1_sm", "acronymRu", "acronym_exp", "sizeUtf", "thinAll", "product_diameter", "product_width", "product_height", "product_massa", "product_steel", "product_corrosion_temp", "product_medium_density"]

const charsTitleDict = {
  tiNumberFromTm: 'Типоразмер',
  
  naznach: 'Назначение теплообменника',
  sreda1: 'Среда по греющему контуру',
  sreda2: 'Среда по нагреваемому контуру',

  grSredaParameters: {
    in: 'Температура греющей среды на входе',
    out: 'Температура греющей среды на выходе',
    consumption: 'Расход среды по греющему контуру',
    pressureLoss: 'Потери давления по греющему контуру'
  },
  nagrSredaParameters: {
    in: 'Температура нагреваемой среды на входе',
    out: 'Температура нагреваемой среды на выходе',
    consumption: 'Расход по нагреваемому контуру',
    pressureLoss: 'Потери давления по нагреваемому контуру'
  },
  
  grSredaConnection: {
    du: '',
    type: '',
    kanalsNumber: '',
    kanalsRaskladka: '',
  },
  nagrSredaConnection: {
    du: '',
    type: '',
    kanalsNumber: '',
    kanalsRaskladka: '',
  },

  moshnostMeasure: 'единица измерения мощности',
  moshnostNumber: 'Мощность теплообменника',
  sOfHeatexchange: 'Площадь поверхности теплообмена',
  zapasPoverhnosti: 'Запас поверхности',
  plastinKolich: 'Количество пластин',
  hodov: 'Количество ходов',

  massa: 'Вес теплообменника',

  path: 'teploobmennik-gvs-50-kvt-no-001s',
  categoryPath: 'goryachee-vodosnabzhenie-gvs',
  categoryName: 'Теплообменники для горячего водоснабжения',
}

const charsMeasureDict = {
  "sizeUtf": "м³",
  "sizeNum": "м³",
  "thinAll": "мм",
  "product_diameter": "мм",
  "product_width": "мм",
  "product_height": "мм",
  "product_massa": "кг",
  "product_corrosion_temp": "мм/год",
  "product_medium_density": "Плотность рабочей среды",
}
