export const configPopupProduct = {
  popupSelector: ".popup-product", // селектор модального окна
  buttonCloseSelector: ".popup-button-close",
  configFields: [
    {
      selector: ".popup-image",
      whatChange: "src",
      privateVarname: "_popupImage",
      key_in_dataobj: "imgSrc"
    },
    {
      selector: ".popup-image",
      whatChange: "alt",
      privateVarname: "_popupImageAlt",
      key_in_dataobj: "name"
    },
    {
      selector: ".popup-image-description",
      whatChange: "textContent",
      privateVarname: "_popupImageDesc",
      key_in_dataobj: "name"
    },
    {
      selector: ".popup-docpdf-link",
      whatChange: "href",
      privateVarname: "_popupLink",
      key_in_dataobj: "docPdfLink"
    }
  ],
  dataobj_test: { // пример объекта данных для модального окна
    name: "Название продукта",
    imgSrc: "/images/product-image.jpg",
    docPdfLink: "/documents/product-document.pdf"
  }
};

export const configPopupPozh = {
  popupSelector: ".popup-pozharnye",
  buttonCloseSelector: ".popup-button-close",
  "configFields": [
    {
        "selector": "#h1",
        "whatChange": "textContent",
        "privateVarname": "_h1Element",
        "key_in_dataobj": "h1"
    },
    {
        "selector": "#h1_sm",
        "whatChange": "textContent",
        "privateVarname": "_h1SmElement",
        "key_in_dataobj": "h1_sm"
    },
    {
        "selector": "#h1_sm_2",
        "whatChange": "textContent",
        "privateVarname": "_h1Sm2Element",
        "key_in_dataobj": "h1_sm"
    },
    {
        "selector": "#main_image_fileName",
        "whatChange": "src",
        "privateVarname": "_mainImageElement",
        "key_in_dataobj": "resized_path_page",
        formatter: (url) => `https://www.rezervuar22.ru/${url}`
    },
    {
        "selector": "#razrez_image_fileName",
        "whatChange": "src",
        "privateVarname": "_razrezImageElement",
        "key_in_dataobj": "resized_path_page_razrez",
        formatter: (url) => `https://www.rezervuar22.ru/${url}`
    },
    {
        "selector": "#title_my",
        "whatChange": "textContent",
        "privateVarname": "_titleMyElement",
        "key_in_dataobj": "title_my"
    },
    {
        "selector": "#categoryTextId",
        "whatChange": "textContent",
        "privateVarname": "_categoryTextIdElement",
        "key_in_dataobj": "categoryTextId"
    },
    {
        "selector": "#textId",
        "whatChange": "textContent",
        "privateVarname": "_textIdElement",
        "key_in_dataobj": "textId"
    },
    {
        "selector": "#linkPath",
        "whatChange": "textContent",
        "privateVarname": "_linkPathElement",
        "key_in_dataobj": "linkPath"
    },
    {
        "selector": "#price",
        "whatChange": "textContent",
        "privateVarname": "_priceElement",
        "key_in_dataobj": "price",
        formatter: (price) => `${price} руб.`
    },
    {
        "selector": "#acronymRu",
        "whatChange": "textContent",
        "privateVarname": "_acronymRuElement",
        "key_in_dataobj": "acronymRu"
    },
    {
        "selector": "#acronym_exp",
        "whatChange": "textContent",
        "privateVarname": "_acronymExpElement",
        "key_in_dataobj": "acronym_exp"
    },
    {
        "selector": "#sizeUtf",
        "whatChange": "textContent",
        "privateVarname": "_sizeUtfElement",
        "key_in_dataobj": "sizeUtf"
    },
    {
        "selector": "#thinAll",
        "whatChange": "textContent",
        "privateVarname": "_thinAllElement",
        "key_in_dataobj": "thinAll"
    },
    {
        "selector": "#product_diameter",
        "whatChange": "textContent",
        "privateVarname": "_productDiameterElement",
        "key_in_dataobj": "product_diameter"
    },
    {
        "selector": "#product_width",
        "whatChange": "textContent",
        "privateVarname": "_productWidthElement",
        "key_in_dataobj": "product_width"
    },
    {
        "selector": "#product_height",
        "whatChange": "textContent",
        "privateVarname": "_productHeightElement",
        "key_in_dataobj": "product_height"
    },
    {
        "selector": "#product_massa",
        "whatChange": "textContent",
        "privateVarname": "_productMassaElement",
        "key_in_dataobj": "product_massa"
    },
    {
        "selector": "#product_steel",
        "whatChange": "textContent",
        "privateVarname": "_productSteelElement",
        "key_in_dataobj": "product_steel",
        formatter: (steelarr) => JSON.parse(steelarr).map(i=>i)
    },
    {
        "selector": "#product_corrosion_temp",
        "whatChange": "textContent",
        "privateVarname": "_productCorrosionTempElement",
        "key_in_dataobj": "product_corrosion_temp"
    }
  ]
}