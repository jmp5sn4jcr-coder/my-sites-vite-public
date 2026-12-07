import { configProductCard } from '../js/configs/card-configs.js';
import CardWithCartManage from '../../../../shared/js/components/CardWithCartManage.js';

import {cart, checkCartLinkState} from './all.js';

import Section from '../../../../shared/js/components/Section.js';
import DynamicRenderer from '../../../../shared/js/components/DynamicRenderer.js';
import { createForm } from '../../../../shared/js/pages/form-factrory.js';
import { vikingDataServiceCreate } from '../js/services/vikingDataService.js';


const preloader = document.querySelector('.cart-preloader');
const totalPriceEl = document.querySelector('.cart-total-price')

let plates;

function mapperCartToRender(arrayReducedByUniqueId) {
  const elInCarts = cart.getItems();
  return Object.keys(elInCarts).map(i=> ({
    ...arrayReducedByUniqueId[i],
    count: elInCarts[i].quantity,
    i: i
  }))
}

function updateCartSection() {
  cartSection.setItems(mapperCartToRender(plates));
  cartSection.clear();
  cartSection.renderItems();
}

function updateTotalPriceAndWeight() {
  const totalPrice = cart.getTotalPrice(plates);
  console.log('total_price',totalPrice)
  totalPriceEl.textContent = totalPrice;
}

const dynamicRendererCardInCart = new DynamicRenderer(configProductCard.configFields);
//cart.clear();
const cartSection = new Section({
  data: [],
  renderer: (cardObj) => {
    const card = new CardWithCartManage({
      ...configProductCard,
      cardObj: cardObj,
      handleIncreaseInCart: (cardObj)=> {
        cart.addItem(cardObj.textId);
        card.updateCard();
        checkCartLinkState();
        updateTotalPriceAndWeight();
      },
      handleDecreaceInCart: (cardObj) => {
        cart.removeItem(cardObj.textId);
        card.updateCard();
        checkCartLinkState();
        updateTotalPriceAndWeight();
      },
      handleSomeElementNull: () =>{
        updateCartSection();

      }
    }, dynamicRendererCardInCart, cart);
    const cardEl  = card.generateCard();

    cartSection.appendItem(cardEl);
  }
}, '.cart');


const vDataService = vikingDataServiceCreate();

async function initCart() {
  const priceItems = await vDataService.getPrice();
  plates = priceItems.reduce((res, item)=> ({...res, [item.textId]: item}), {}); //linkPath - это и будет uniqueId
  console.log(plates);
  if (preloader) { preloader.style.display='none'; }
  //console.log(plates["komplektuyushchie-dlya-teploobmennikov/plates/ti025/ti025-aisi316-h-1234-0_4-mm.html"]);
  /*platesArr.slice(0,20).map((i, index)=> {
    cart.addItem(i.linkPath)
  })*/

  const mappedFromCart = mapperCartToRender(plates);
  console.log('mappedFromCart', mappedFromCart);

  cartSection.setItems(mappedFromCart);
  cartSection.renderItems();
  updateTotalPriceAndWeight();
}

initCart();

/*
{"errorMessage":"8 RESOURCE_EXHAUSTED: ResourceExhausted","errorType":"Error","stackTrace":[{"function":"callErrorFromStatus","file":"/function/code/node_modules/@grpc/grpc-js/build/src/call.js","line":32,"column":19},{"function":"Object.onReceiveStatus","file":"/function/code/node_modules/@grpc/grpc-js/build/src/client.js","line":193,"column":76},{"function":"Object.onReceiveStatus","file":"/function/code/node_modules/@grpc/grpc-js/build/src/client-interceptors.js","line":361,"column":141},{"function":"Object.onReceiveStatus","file":"/function/code/node_modules/@grpc/grpc-js/build/src/client-interceptors.js","line":324,"column":181},{"function":null,"file":"/function/code/node_modules/@grpc/grpc-js/build/src/resolving-call.js","line":135,"column":78},{"function":"process.processTicksAndRejections","file":"node:internal/process/task_queues","line":85,"column":11},{"line":"for call at"},{"function":"Client.makeUnaryRequest","file":"/function/code/node_modules/@grpc/grpc-js/build/src/client.js","line":161,"column":32},{"function":"Proxy.rpcImpl","file":"/function/code/node_modules/ydb-sdk/build/esm/src/utils.js","line":146,"column":36},{"function":"Proxy.<anonymous>","file":"/function/code/node_modules/ydb-sdk/build/esm/src/utils.js","line":127,"column":41},{"function":"process.processTicksAndRejections","file":"node:internal/process/task_queues","line":105,"column":5}]}
*/

const cartFormConfig = {
  inputSelector: '.form__input',
  submitButtonSelector: '.cart-submit-button',
  inactiveButtonClass: 'form__submit-button_disabled',
  inputErrorClass: 'form__input_type_error',
  errorClass: 'form__input-error_visible'
}

// Создаем форму корзины с кастомным обработчиком данных
const cartForm = createForm({
  formSelector: '#cartForm',
  formId: 'cart-form',
  loadingText: 'Отправляем корзину в Викинг...',
  newFormConfig: cartFormConfig,
  dataTransformCallback: (callBackData) => {
      const order = cart.getItemsForSend(plates);
      const totalPrice = cart.getTotalPrice(plates);
      return {
          ...callBackData,
          order,
          totalPrice
      };
  },
  handleCloseCallback: () => {
      // Дополнительные действия после закрытия
      console.log('Форма корзины отправлена');
  }
});