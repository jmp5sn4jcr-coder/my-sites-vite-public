import { createPopupWithForm } from '../../../../shared/js/pages/popup-factory';
import './popup-callback.css';



export const popupCallBack = createPopupWithForm({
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