import './tw.css';
import './contacts.css';


const { createForm } = require("../../../../shared/js/pages/form-factrory");

if (document.querySelector("#upFooterForm")) {
  createForm({
    formSelector: '#upFooterForm',
    formId: 'small-form',
    loadingText: 'Отправляем в Ютермо...'
  });
}
