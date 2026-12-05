import FormValidatorNew from '../components/FormValidatorNew.js';
import Api from '../components/Api.js';
import FormStatic from '../components/FormStatic.js';
import { renderLoading } from '../utils/utils-hexie.js';

const upFooterFormConfig = {
    inputSelector: '.form__input',
    submitButtonSelector: '.form__submit-button',
    inactiveButtonClass: 'form__submit-button_disabled',
    inputErrorClass: 'form__input_type_error',
    errorClass: 'form__input-error_visible'
}

const formApi = new Api({
    baseUrl: __GATEWAY_URL__,
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json;charset=utf-8',
    },
  });

const upFooterForm = document.querySelector('#formFreePopup');
const upFooterFormSubmitButton = upFooterForm.querySelector(upFooterFormConfig.submitButtonSelector);
const upFooterFormValidator = new FormValidatorNew(upFooterFormConfig, upFooterForm);
upFooterFormValidator.enableValidation();

const upFooterFormStatic = new FormStatic({
    formSubmitHandler: (callBackData) => {
      renderLoading('loading', upFooterFormSubmitButton, 'Оставить заявку', __FORM_TEXT_LOADING__ || 'Отправляем...', 'Отправлено успешно!');

      formApi.sendForm('base-form', callBackData) // вот тут конечно интересно, для всех остальных форм в данном файле заменится только 'base-form' и id чуть выше, можем ли мы создать несколько чанков тогда на базе этого файла?
        .then((response) => {
          renderLoading('sended', upFooterFormSubmitButton, 'Оставить заявку',  __FORM_TEXT_LOADING__ || 'Отправляем...', 'Отправлено успешно!');
        }) // тут если __FORM_TEXT_LOADING__ будет undefinded, не вылетит?
        .catch((err) => console.log(err))
        .finally(() => {
          upFooterForm.reset();
          setTimeout(()=> {
            renderLoading('default', upFooterFormSubmitButton, 'Оставить заявку', 'Отправляем...', 'Отправлено успешно');
          },900)
        });
    },
    formCleanError: () => {},
    checherValidation: (formElement) => {
      if (!upFooterFormValidator.hasInvalidInput()) {
        return true;
      } else {
        upFooterFormValidator.showErrors();
        return false;
      }
    }
  }, upFooterForm, upFooterFormConfig.inputSelector);

  upFooterFormStatic.setEventListeners();
