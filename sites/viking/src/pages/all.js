import './index.css';
import './tw.css';
import '../images/favicon.svg';

import { gsap, ScrollTrigger, smoother } from './smoother.js';
import { createPopupWithForm, createPopupWithMenu } from '../../../../shared/js/pages/popup-factory';
import Cart from '../../../../shared/js/components/Cart.js';

createPopupWithMenu({
  menuConfig: {
    containerSelector: '.popup__container',
    animateClasses: ['translate-x-0'],
    buttonCloseSelector: '.popup-button-close'
  }
});

const buttonToOpenPopupWithForm = document.querySelector('.popup-callback-button');

const modal = createPopupWithForm({
  popupSelector: '.popup-with-form',
  buttonOpenSelector: '.popup-callback-button1', // пока что откл, потому что у меня нет handleOpen в компоненте
  formConfig: {
    formId: 'small-form',
    formSelector: '.form-in-popup',
    loadingText: 'Отправляем заявку в Викинг...',
  },
  popupConfig: {
    buttonCloseSelector: '.popup-button-close',
    handleClose: () => {
      console.log('Попап "Перезвоните мне" закрыт');
      smoother?.paused(false);
    }
  }
})

buttonToOpenPopupWithForm.addEventListener('click', ()=>{
    modal.open();
    console.log('smoother buttonToOpenPopupWithForm', smoother )
    if (smoother) {
      smoother.paused(true);
    }
})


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