const { createForm } = require("../../../../shared/js/pages/form-factrory");

createForm({
  formSelector: '#formFreePopup',
  formId: 'base-form',
  loadingText: 'Отправляем в Дромотрон...'
});
