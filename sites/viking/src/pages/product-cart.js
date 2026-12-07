import DynamicRenderer from '../../../../shared/js/components/DynamicRenderer.js';
import { configProductCard } from '../js/configs/card-configs.js';
import CardWithCartManage from '../../../../shared/js/components/CardWithCartManage.js';

import {cart, checkCartLinkState} from './all.js';
import Section from '../../../../shared/js/components/Section.js';

const dynamicRendererCardInCart = new DynamicRenderer(configProductCard.configFields);

const dataElement = document.querySelector('#item-data');
if (dataElement) {
  console.log('Мы тут')
  const productItemObj = JSON.parse(dataElement.textContent);
  const uniqueId = productItemObj.textId;
  console.log(productItemObj);

  console.log(uniqueId);
  const fromCart = cart.getItem(uniqueId); //дописал метод который забирает из стейта корзины объект по id
  //console.log(fromCart);


  const buttonAddToCart = document.querySelector('.cart-button');
  const linkToCart = document.querySelector('.cart-link');


  const cartSection = new Section({
    data: [],
    renderer: (cardObj) => {
      const card = new CardWithCartManage({
        ...configProductCard,
        cardObj: cardObj,
        handleIncreaseInCart: (cardObj)=> {
          console.log(uniqueId, cardObj.textId);
          cart.addItem(cardObj.textId);
          card.updateCard();
          checkCartLinkState();
        },
        handleDecreaceInCart: (cardObj) => {
          cart.removeItem(cardObj.textId);
          card.updateCard();
          checkCartLinkState();
        },
        handleSomeElementNull: () =>{
          buttonAddToCart.textContent = 'В корзину';
          buttonAddToCart.disabled = false;
          checkStatusInCart();
        }
      }, dynamicRendererCardInCart, cart);
      const cardEl  = card.generateCard();
      cartSection.appendItem(cardEl);
    }
  }, '.cart-main-control');


  function checkStatusInCart() {
    const fromCart = cart.getItem(uniqueId);
    console.log('fromCart in checkStatusInCart', fromCart);

    cartSection.setItems(fromCart ? [{
        ...productItemObj,
        count: fromCart.quantity // необходимый ключик key_in_data
    }]: []);

    if (fromCart) {
      buttonAddToCart.textContent = 'В корзине';
      buttonAddToCart.disabled = true;
      linkToCart.style.visibility = 'visible';
      cartSection.clear();
      cartSection.renderItems();
    } else {
      buttonAddToCart.textContent = 'В корзину';
      buttonAddToCart.disabled = false;
      linkToCart.style.visibility = 'hidden';
      cartSection.clear();
    }
  }

  checkStatusInCart();

  buttonAddToCart.addEventListener('click', ()=> {
    cart.addItem(productItemObj.textId);
    checkStatusInCart();
    checkCartLinkState();
  });
}