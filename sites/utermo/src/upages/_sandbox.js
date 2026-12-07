import './_sandbox.css';
import FieldSetGeneratorTrans from '../../../../shared/js/components/Quiz/FieldSetGenerator-test-trans';
import FieldGenerator from '../../../../shared/js/components/Quiz/FieldGenerator';

import PopupWithQuiz from '../js/components/PopupWithQuiz';
import { quizStepsMapper } from '../../../../shared/js/utils/mappers';


const fieldGenerator = new FieldGenerator();

/* STATIC quizForm
const quizForm = new FieldSetGeneratorTrans(
  fieldGenerator,
  'quiz-container',
  'prev-btn',
  'next-btn',
  {
    handleDataSend: null
  }
);

quizForm.loadSteps(
  'https://api.termoblok.ru/custom/uquiz-steps',
  'https://api.termoblok.ru/custom/uquiz-transitions',
  quizStepsMapper,
);
*/

/* POPUP QUIZ FORM */
const quizFormInPopup = new FieldSetGeneratorTrans(
  fieldGenerator,
  'quiz-popup-container',
  'prev-popup-btn',
  'next-popup-btn',
  {
    handleDataSend: (data) => {
      console.log(data);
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
})