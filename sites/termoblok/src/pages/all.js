import './tw.css';

import './all.css';
import '../images/favicon.svg';


import { createPopupWithMenu } from '../../../../shared/js/pages/popup-factory';
import Popup from '../../../../shared/js/components/Popup';

const popupPreloader = new Popup('.popup-preloader');

createPopupWithMenu({
  menuConfig: {
    containerSelector: '.popup__container_menu',
    animateClasses: ['translate-x-10'],
    buttonCloseSelector: '.popup__button-close_menu'
  }
});

popupPreloader.open();
function ready() {
  popupPreloader.close();
}

document.addEventListener("DOMContentLoaded", ready);
