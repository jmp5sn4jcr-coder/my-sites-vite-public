
import '../pages/index.css';
import '../videos/tm_test_video.mp4';

/*
import '../userfiles/Oprosnii_list_podbora_teplovogo_punkta.doc';
import '../userfiles/Oprosnii_list_podbora_teploobmennika.doc';
import '../userfiles/Termoblok_reference_teploobmenniki.pdf';
import '../userfiles/Katalozhnii_list_BTP_Termoblok.pdf';
import '../userfiles/termoblok_catalog.pdf';
import '../userfiles/btp-certificate.pdf';
import '../userfiles/Rekviziti_OOO_Termoblok.doc';
import '../userfiles/Plastinchatye_ohladiteli_ool_sssr.pdf';
import '../userfiles/Termoblok_Sout.pdf';

import '../btp-examples/Блочный-тепловой-пункт-102-кВт-вентиляция.pdf';
import '../btp-examples/Блочный-тепловой-пункт-122-кВт-вентиляция.pdf';
import '../btp-examples/Блочный-тепловой-пункт-1289-кВт-на-отопление.pdf';
import '../btp-examples/Блочный-тепловой-пункт-130-кВт-на-отопление.pdf';
import '../btp-examples/Блочный-тепловой-пункт-137-кВт-на-отопление.pdf';
import '../btp-examples/Блочный-тепловой-пункт-1695-кВт-на-отопление.pdf';
import '../btp-examples/Блочный-тепловой-пункт-1695-кВт-узел-ввода.pdf';
import '../btp-examples/Блочный-тепловой-пункт-1752-кВт-узел-ввода.pdf';
import '../btp-examples/Блочный-тепловой-пункт-20-кВт-на-отопление.pdf';
import '../btp-examples/Блочный-тепловой-пункт-207-кВт-вентиляция.pdf';
import '../btp-examples/Блочный-тепловой-пункт-2352-кВт-на-отопление.pdf';
import '../btp-examples/Блочный-тепловой-пункт-2352-кВт-узел-ввода.pdf';
import '../btp-examples/Блочный-тепловой-пункт-275-кВт-на-отопление.pdf';
import '../btp-examples/Блочный-тепловой-пункт-276-кВт-узел-ввода.pdf';
import '../btp-examples/Блочный-тепловой-пункт-337-кВт-на-отопление.pdf';
import '../btp-examples/Блочный-тепловой-пункт-436-кВт-узел-ввода.pdf';
import '../btp-examples/Блочный-тепловой-пункт-462-кВт-гвс-горячее-водоснабжение.pdf';
import '../btp-examples/Блочный-тепловой-пункт-520-кВт-гвс-горячее-водоснабжение.pdf';
import '../btp-examples/Блочный-тепловой-пункт-61-кВт-на-отопление.pdf';
import '../btp-examples/Блочный-тепловой-пункт-788-кВт-узел-ввода.pdf';
*/
import '../robots.txt';

import {
  initialHeatEx,
  raschetValidatorConfig,
} from '../js/utils/constants.js';

import { configPopupHeatExchange } from '../js/configs/cards-configs.js';
import { createPopupWithForm } from '../../../../shared/js/pages/popup-factory.js';
import { useWindowSize } from '../../../../shared/js/utils/utils-hexie';
import PopupWithDynamicObj from '../../../../shared/js/components/PopupWithDynamicObj';

//интеактивные пластины
const platesSvg = document.querySelector('.plates__svg');

const popupHeatEx = new PopupWithDynamicObj(configPopupHeatExchange, configPopupHeatExchange.popupSelector);
popupHeatEx.setEventListeners();

platesSvg.addEventListener("click", (evt) => {
  if (evt.target.dataset.to) {
    popupHeatEx.open(initialHeatEx[evt.target.dataset.to]);
    console.log(initialHeatEx[evt.target.dataset.to]);
  }
});

const popupCallBack = createPopupWithForm({
    popupSelector: '.popup-callback',
    buttonOpenSelector: '.popup-callback-button',
    formConfig: {
        formId: 'small-form',
        loadingText: 'Отправляем заявку в термоблок 2...',
        newFormConfig: {
          inputSelector: '.raschet-bem__input',
          submitButtonSelector: '.button-bem_submit',
          inactiveButtonClass: 'popup__button-save_disabled',
          inputErrorClass: 'raschet-bem__input_type_error',
          errorClass: 'raschet-bem__input-error_visible'
        }
    },
    popupConfig: {
        buttonCloseSelector: '.popup__button-close',
        heading: 'Заказать обратный звонок ПФФ',
        comment: 'Мы перезвоним в течение 15 минут',
        headingSelector: ".raschet-bem__title",
        commentSelector: "#comment-free-input",
        handleClose: () => {
            console.log('Попап "Перезвоните мне" закрыт');
            // Дополнительная логика при закрытии
        }
    }
});

const popupRaschet = createPopupWithForm({
  popupSelector: '.popup-raschet',
  buttonOpenSelector: '.popup-raschet-button',
  formConfig: {
    formId: 'big-form',
    loadingText: 'Отправляем заявку с формы 2 степа...',
    newFormConfig: raschetValidatorConfig,
    isStepValidation: true,
  },
  popupConfig: {
    buttonCloseSelector: '.popup__button-close',
    handleClose: () => {
      console.log('Попап "в 2 шага" закрыт');
      // Дополнительная логика при закрытии
  }
  }
});

const backButton = document.querySelector(".form-back-button");
const nextButton = document.querySelector(".form-next-step");
const popupAbsolute = document.querySelector(".popup-absolute");
backButton.addEventListener("mousedown", (evt) => {
  popupAbsolute.classList.remove("popup__form-fio_opened");
  popupRaschet.decreaseStep();
  console.log(popupRaschet._step);
});

nextButton.addEventListener("mousedown", () => {
  //Проверяем шаг на валидность, показать ошибки если есть, заблокировать кнопку
  if (popupRaschet._formValidator.checkStep(0)) {
    popupAbsolute.classList.add("popup__form-fio_opened");
    popupRaschet.increaseStep();
    console.log(popupRaschet._step);
  }
});

document.querySelector('.mainmodels__raschet').addEventListener("mousedown", () => {
  popupRaschet.open();
});

document.querySelector('.header-index-cta')?.addEventListener('mousedown', ()=> {
  popupCallBack.open('Отправить запрос', '');
});

const turnModelsButton = document.querySelector('.mainmodels__turnbutton');
turnModelsButton.addEventListener('mousedown', (evt) => {
  const wrapper = evt.target.closest('.mainmodels__wrapper');
  if (wrapper.classList.contains('mainmodels__wrapper_food')) {
    turnModelsButton.textContent = 'Смотреть в пищевом исполнении';
  } else {
    turnModelsButton.textContent = 'Смотреть в типовом исполнении';
  }
  wrapper.classList.toggle('mainmodels__wrapper_food');
})


const videoContainer = document.querySelector('.header-index__video-container');
const widthScreen = useWindowSize();
if (widthScreen > 768) {
  const videoEl = document.createElement("video");
  /// ... some setup like poster image, size, position etc. goes here...
  videoEl.preload = "false";
  videoEl.autoplay = true;
  videoEl.muted = true;
  videoEl.src = "videos/tm_test_video.mp4";
  videoEl.setAttribute("playsinline", "playsinline");
  videoEl.onloadeddata = function () {
    //myVideo.play();
  };
  videoEl.classList.add("myvideo");
  /*const sourceMp4 = document.createElement('source');
  sourceMp4.type = 'video/mp4';
  sourceMp4.src = ;
  videoEl.append(sourceMp4);*/
  videoContainer.append(videoEl);
}
