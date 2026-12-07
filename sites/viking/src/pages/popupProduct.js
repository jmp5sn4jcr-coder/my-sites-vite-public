import PopupWithDynamicObj from '../../../../shared/js/components/PopupWithDynamicObj.js';
import { configPopupProduct } from '../js/configs/dyn-vik-configs.js';
import { getSmoother } from './smoother.js';

const smoother = getSmoother();

const popupImageWithDoc = new PopupWithDynamicObj(
  configPopupProduct,
  configPopupProduct.popupSelector,
  {
    handleOpen: () => smoother?.paused(true),
    handleClose: () => smoother?.paused(false)
  }
);

popupImageWithDoc.setEventListeners();

document.querySelectorAll('.popup-image-item').forEach((item) => {
    item.addEventListener("mousedown", (evt) => {
      evt.stopPropagation();
      popupImageWithDoc.open({
        imgSrc: evt.target.querySelector('img') ? evt.target.querySelector('img').src : evt.target.src,
        desc: evt.target.querySelector('img') ? evt.target.querySelector('img').alt : evt.target.alt,
        docPdfLink: evt.target.querySelector('img') ? evt.target.querySelector('img').dataset.pdf : evt.target.dataset.pdf,
      });
    });
  });
