import { createForm } from '../../../../shared/js/pages/form-factrory';
import './vakansii.css';

const vacancyFormConfig = {
  inputSelector: '.formx__input',
  submitButtonSelector: '.formx__submit-button',
  inactiveButtonClass: 'formx__submit-button_disabled',
  inputErrorClass: 'formx__inputt_type_error',
  errorClass: 'formx__input-error_visible',
}

createForm({
  formSelector: '#vacancyForm',
  formId: 'small-form',
  newFormConfig: vacancyFormConfig,
})