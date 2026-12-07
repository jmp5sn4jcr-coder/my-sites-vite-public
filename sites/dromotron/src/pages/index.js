import './tw.css';
import './index.css';
import '../images/favicon.svg';


//import Cart from '../js/components/Cart';

import { createPopupWithForm, createPopupWithMenu } from '../../../../shared/js/pages/popup-factory';
import Cart from '../../../../shared/js/components/Cart';


const popupCallBack = createPopupWithForm({
  popupSelector: '.popup-callback',
  buttonOpenSelector: '.popup-callback-button',
  formConfig: {
      formId: 'call-form',
      loadingText: 'Отправляем заявку в дромотрон 2...',
      newFormConfig: {
        inputSelector: '.raschet-bem__input',
        submitButtonSelector: '.button-bem_submit',
        inactiveButtonClass: 'ui-button_disabled',
        inputErrorClass: 'ui-button__type_error',
        errorClass: 'raschet-bem__input-error_visible'
      }
  },
  popupConfig: {
      buttonCloseSelector: '.popup__button-close',
      heading: 'Оставьте свой номер и мы Вам перезвоним2',
      headingSelector: ".title-form",
      handleClose: () => {
          console.log('Попап "Перезвоните мне" закрыт');
          // Дополнительная логика при закрытии
      }
  }
});

createPopupWithMenu({
  menuConfig: {
    containerSelector: '.popup__container_menu',
    buttonCloseSelector: '.popup__button-close'
  }
});

export const cart = new Cart();
const cartHeaderLink = document.querySelector('.header-cart-link');

export function checkCartLinkState() {
  const count = cart.getTotalQuantity();
  if (count > 0) {
    cartHeaderLink.querySelector('.header-cart-link-count').textContent = `(${count})`;
    cartHeaderLink.style.display = 'flex';
  } else {
    cartHeaderLink.querySelector('.header-cart-link-count').textContent = ``;
    //cartHeaderLink.style.display = 'none';
  }
}

checkCartLinkState();