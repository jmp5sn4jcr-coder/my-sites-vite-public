import './tw.css';
import './all.css';


import FieldSetGeneratorTrans from '../../../../shared/js/components/Quiz/FieldSetGenerator-test-trans';
import FieldGenerator from '../../../../shared/js/components/Quiz/FieldGenerator';

import PopupWithQuiz from '../js/components/PopupWithQuiz';
import { createPopupWithMenu } from '../../../../shared/js/pages/popup-factory';
import { quizStepsMapper } from '../../../../shared/js/utils/mappers';
import { uapi } from '../js/services/uDataService';

//----Конфиги----------------//

//----Форма----UPFOOTER-----//
const upFooterFormConfig = {
  inputSelector: '.form__input',
  submitButtonSelector: '.form__submit-button',
  inactiveButtonClass: 'form__submit-button_disabled',
  inputErrorClass: 'form__input_type_error',
  errorClass: 'form__input-error_visible'
}

// тут была форма коллбэка и ее валидатор

createPopupWithMenu({
  buttonOpenSelector :'.nav-mobile-icon',
});

// тут была upFooterForm и ее валидаторы

const fieldGenerator = new FieldGenerator();
/* POPUP QUIZ FORM */
const quizFormInPopup = new FieldSetGeneratorTrans(
  fieldGenerator,
  'quiz-popup-container',
  'prev-popup-btn',
  'next-popup-btn',
  {
    handleDataSend: async (data) => {
      console.log(data);
      const res = await uapi.sendForm('quiz-form', data);
      popupQuiz.close();
    }
  }
);

const popupQuizOpenButton = document.querySelector('.popup-podbor-button');

const popupQuiz = new PopupWithQuiz(
  '.popup-quiz',
  {
    handlePopupOpen: () => {
      quizFormInPopup.loadSteps(
        'https://api.termoblok.ru/custom/uquiz-steps',
        'https://api.termoblok.ru/custom/uquiz-transitions',
        quizStepsMapper
      );
    }
  }
);
popupQuiz.setEventListeners();

popupQuizOpenButton.addEventListener('click', (evt)=> {
  popupQuiz.open();
});