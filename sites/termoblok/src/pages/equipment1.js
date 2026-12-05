import './equipment.css'
import 'animate.css';

import { configMessageWithRaschet, configUserCardWithAvatar } from '../js/configs/cards-configs';
import { createSectionWithPopup } from '../../../../shared/js/pages/section-factory';
import Tabs from '../../../../shared/js/components/Tabs';
import { createForm } from '../../../../shared/js/pages/form-factrory';
import logo_dialog from '../images/svg-elems/logo_dialog.png';

import {
  raschetValidatorConfig,
  formValidatorConfig,
  testMessageList
} from '../js/utils/constants.js';

import {
  changeForm,
} from'../js/utils/utils.js';

try {
  if (!localStorage.getItem('clientId')) {
    ym(56583337, 'getClientID', function(clientID) {
      localStorage.setItem('clientId', clientID)
    });

    ym(56583337, 'userParams', {
      UserID: localStorage.getItem('clientId'),
    });
  }
} catch(err) {
  console.log(err);
}

const tabs = new Tabs({
  tabSelector: '.tab'
});

const formChoice = document.forms.formChoice;
formChoice.addEventListener("change" , ()=>{
    setTimeout(2000, changeForm(formChoice.elements.radio.value, tabs));
});

const messageListMapped = testMessageList.map(m=>({
  ...m,
  cardConfig: m.type === 'raschet' ? configMessageWithRaschet : configUserCardWithAvatar,
}));

const {section: messageListSection} = createSectionWithPopup({
  //initialData: messageListMapped,
  initialData: [],
  cardConfig: configUserCardWithAvatar, //считаем за базовый конфиг
  sectionSelector: '.card-list'
});

// отрисовка карточек
messageListSection.renderItems();

createForm({
  formId: 'big-form',
  formSelector: '#formRaschetPopup',
  newFormConfig: raschetValidatorConfig,
  loadingText: 'Отправляем данные для расчёта...',
  handleSuccessSendedCallback: (response, callBackData) => {
    messageListSection.renderItem({
      ...callBackData,
      cardConfig: configMessageWithRaschet,
      intro: 'Мы получили от Вас запрос на расчёт:',
      image: logo_dialog
    });
  }
});

createForm({
  formId: 'small-form',
  formSelector: '#formFreePopup',
  newFormConfig: formValidatorConfig,
  handleSuccessSendedCallback: (response, callBackData) => {
    messageListSection.renderItem({
      ...callBackData,
      cardConfig: configUserCardWithAvatar,
      intro: 'Мы получили от Вас запрос:',
      image: logo_dialog
    });
  }
});