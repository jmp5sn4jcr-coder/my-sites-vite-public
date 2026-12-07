import PopupWithDynamicObj from "../../../../shared/js/components/PopupWithDynamicObj.js";
import { reduceArrayOfObjectsByKeyValue } from "../../../../shared/js/utils/utils-hexie.js";
import { configPopupPozh } from "../js/configs/dyn-vik-configs.js";
import { vikingDataServiceCreate } from "../js/services/vikingDataService.js";

const dataService = vikingDataServiceCreate();

const configOfConfig = {
  "/catalog/reviews/pozharnye-rezervuary/" : {
    popupConfig: configPopupPozh,
    dataServiceKey: 'pozh'
  }
}

async function initPopupAndReview() {

  const path = window.location.pathname;
  const { dataServiceKey, popupConfig } = configOfConfig[path];

  const reviewPozh = await dataService.reviews[dataServiceKey]();

  const collections = reduceArrayOfObjectsByKeyValue(
    reviewPozh[0]
      .collections
      .reduce((acc,curr)=> [...acc, ...curr.items], []),
    'textId'
  );

  const popup = new PopupWithDynamicObj(
    popupConfig,
    popupConfig.popupSelector,
    //{ handleOpen: () => smoother?.paused(true), handleClose: () => smoother?.paused(false) }
  );

  Array.from(document.querySelectorAll('.popup-pozh-card'))
    .map( c =>
      c.addEventListener('click', (evt)=> {
        evt.stopPropagation();
        console.log(evt.target)
        popup.open(collections[evt.target.closest('.popup-pozh-card').id])
      })
    );
  popup.setEventListeners();
  //popup.open(collections['rezervuar-rgs-10-m3'])
};

initPopupAndReview();