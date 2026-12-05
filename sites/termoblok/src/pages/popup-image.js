import PopupWithImage from '../../../../shared/js/components/PopupWithImage.js';
import { popupImageSelector, popupImageSelectorsCongig } from '../../../../shared/js/utils/constants.js';


export const popupImage = new PopupWithImage({
  ...popupImageSelectorsCongig,
  buttonCloseSelector: '.popup__button-close'
 },
 popupImageSelector
);

popupImage.setEventListeners();