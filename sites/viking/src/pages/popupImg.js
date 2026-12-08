import './popup.css';

import PopupWithImage from '../../../../shared/js/components/PopupWithImage.js';
import {
  popupImageSelector, //попап с картинкой (селектор)
  popupImageSelectorsCongig
} from '../../../../shared/js/utils/constants.js';

if (document.querySelector(popupImageSelector)) {

  const popupImage = new PopupWithImage({
      ...popupImageSelectorsCongig,
      popupImageSelector: '.popup-shared__image',
      popupImageDescSelector: '.popup-shared__image-description',
      buttonCloseSelector: '.popup__button-close'
    },
    popupImageSelector
  );
  popupImage.setEventListeners();

  // в сск у нас на всех страницах единый стандарт публикации картинок
  document.querySelectorAll('.popup-image-item').forEach((item) => {
    console.log(item)
      item.addEventListener("mousedown", (evt) => {

        const block = evt.target.closest('.popup-image-item');
        popupImage.open({
          link: block.querySelector('img')
          ? block.querySelector('img').dataset.src
            ?  block.querySelector('img').dataset.src
            :  block.querySelector('img').src
          : block.dataset.src
            ? block.dataset.src
            : block.src,
          desc: block.querySelector('img') ? block.querySelector('img').alt : block.alt,
        });
      });
    });

}
