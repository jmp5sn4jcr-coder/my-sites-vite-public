export const fancyCardConfig = {
  cardTemplateSelector: '#card-fancy-template',
  cardSelector: '.card-fancy',
  configFields: [
    {
      selector: '.card-fancy-img',
      whatChange: 'src',
      privateVarname: '_fancyImgSrc',
      key_in_dataobj: 'fileName_mini',
      formatter: (name) => `https://termoblok.ru/api-images/gallery/${name}`
    },
    {
      selector: '.card-fancy-img',
      whatChange: 'alt',
      privateVarname: '_fancyImgAlt',
      key_in_dataobj: 'title',
    },
    {
      selector: '.card-fancy-description',
      whatChange: 'textContent',
      privateVarname: '_fancyDescEl',
      key_in_dataobj: 'title'
    },
    {
      selector: "this",
      whatChange: "dataset",
      privateVarname: "_card",
      key_in_dataobj: "id"
    }
  ],
}

export const configPopupFancy = {
  popupSelector: ".popup-viewport-fancy", // селектор модального окна
  buttonCloseSelector: ".popup-button-close",
  configFields: [
    {
      selector: ".popup-fancy-img",
      whatChange: "srcAsync",
      privateVarname: "_popupImage",
      key_in_dataobj: "fileName",
      formatter: (name) => `https://termoblok.ru/api-images/gallery/${name}`
    },
    {
      selector: ".popup-fancy-img",
      whatChange: "alt",
      privateVarname: "_popupImageAlt",
      key_in_dataobj: "title"
    },
    {
      selector: ".popup-fancy-desc",
      whatChange: "textContent",
      privateVarname: "_popupImgTitle",
      key_in_dataobj: "title"
    },

    /*,
    {
      selector: ".popup-fancy-section",
      whatChange: "array",
      privateVarname: "_list",
      key_in_dataobj: "list",
      configForInnerSection: fancyCardConfig // ссылка на конфиг для элементов массива
    },*/
  ]
}