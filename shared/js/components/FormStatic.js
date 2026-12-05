

export default class FormStatic {
  constructor({formSubmitHandler, formCleanError, checherValidation}, formElement, formInputSelector) {
      this._formSubmitHandler = formSubmitHandler;
      this._formCleanError = formCleanError;
      this._formElement = formElement; //.popup__form
      this._inputSelector = formInputSelector;
      this._checker = checherValidation;
  }

  //собираем поля формы
  _getInputValues() {
      this._inputList = this._formElement.querySelectorAll(this._inputSelector); //'.popup__input'
      this._formValues = {};

      this._inputList.forEach(input => {
        if (input.type === 'checkbox') {
          // Для чекбоксов создаем массив значений
          if (!this._formValues[input.name]) {
              this._formValues[input.name] = [];
          }
          if (input.checked) {
              this._formValues[input.name].push(input.value);
          }
        } else if (input.type === 'radio') {
            // Для радио-кнопок берем только выбранную
            if (input.checked) {
                this._formValues[input.name] = input.value;
            }
        } else {
            // Для обычных полей
            this._formValues[input.name] = input.value;
        }
           
      });

      if (localStorage.getItem('clientId')) {
        this._formValues['clientId'] = localStorage.getItem('clientId');
      }
      this._formValues['page'] = window.location.pathname;

      console.log('Поля формы на отправку', this._formValues);
      return this._formValues;
  }


  cleanAll() {
      this._formElement.reset();
      this._formCleanError();
  }

  setEventListeners() {
      this._formElement.addEventListener('submit', (evt) => {
          evt.preventDefault();
          if (this._checker()) {
            this._formSubmitHandler(this._getInputValues());
          }
      });
  }
}