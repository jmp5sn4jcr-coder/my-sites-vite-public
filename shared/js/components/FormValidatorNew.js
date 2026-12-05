export default class FormValidatorNew {
  constructor(params, formElement) {

    this._inputSelector = params.inputSelector;

    this._inputErrorClass = params.inputErrorClass;
    this._errorClass = params.errorClass;

    this._submitButtonSelector = params.submitButtonSelector;
    this._inactiveButtonClass = params.inactiveButtonClass;

    this._formElement = formElement;
    

    this._inputList = Array.from(this._formElement.querySelectorAll(`${this._inputSelector}:not([type="radio"])`)); // как исплючить отсюда type="checkbox"
    //console.log('как исплючить отсюда type="checkbox"', this._inputList);
    this._buttonElement = this._formElement.querySelector(this._submitButtonSelector);
    //console.log('this._buttonElement', this._buttonElement)
    this._showErrorsAnimationClasses = ['translate-x-5', 'opacity-0'];
    this._showErrorsTransitionsClasses = ['transition-all', 'duration-300'];

    Array.from(this._formElement.querySelectorAll('.form__input-error')).map(i=> i.classList.add(...this._showErrorsAnimationClasses, ...this._showErrorsTransitionsClasses));
  }

  _animateErrMessage(el) {
    //console.log('пытаемся анимировать', el)
    el.classList.add(...this._showErrorsAnimationClasses); // cкрываем
    requestAnimationFrame(() => {
      // Добавляем transition и убираем начальные классы
      el.classList.add(...this._showErrorsTransitionsClasses);
      el.classList.remove(...this._showErrorsAnimationClasses);

      // Ждем завершения анимации и убираем transition
      const onTransitionEnd = () => {
        el.removeEventListener('transitionend', onTransitionEnd);
        el.classList.remove(...this._showErrorsTransitionsClasses);
      };

      el.addEventListener('transitionend', onTransitionEnd);
      setTimeout(onTransitionEnd, 350); // fallback
    });
  }

  _showInputError(inputElement, errorMessage) {
    const errorElement = this._formElement.querySelector(`.${inputElement.id}-error`);
    inputElement.classList.add(this._inputErrorClass);
    errorElement.textContent = errorMessage;
    errorElement.classList.add(this._errorClass);
    this._animateErrMessage(errorElement);
  };

  _hideInputError(inputElement) {
    const errorElement = this._formElement.querySelector(`.${inputElement.id}-error`);
    inputElement.classList.remove(this._inputErrorClass);
    errorElement.classList.remove(this._errorClass);
    errorElement.classList.add(...this._showErrorsAnimationClasses);
    errorElement.textContent = '';
  };

  _checkInputValidity(inputElement) {
    if (!inputElement.validity.valid) {
      this._showInputError(inputElement, inputElement.validationMessage);
    } else {
      this._hideInputError(inputElement);
    }
  };

  //проверяем все поля на ошибку, если хоть одно есть, возвращаем true
  _hasInvalidInput(inputList) {
    return inputList.some((inputElement) => {
      return !inputElement.validity.valid;
    });
  }

  _toggleButtonState(inputList, buttonElement) {
    //console.log('buttonElement', buttonElement);
    if (this._hasInvalidInput(inputList)) {
      buttonElement.classList.add(this._inactiveButtonClass);
      buttonElement.setAttribute('disabled', true);
    } else {
      buttonElement.classList.remove(this._inactiveButtonClass);
      buttonElement.removeAttribute('disabled');
    }
  };


  _showErrors(inputList, buttonElement) {
    inputList.forEach((inputElement) => {
      this._checkInputValidity(inputElement);
      //this._toggleButtonState(inputList, buttonElement);
  });
  }

  toggleButtonState() {
    this._toggleButtonState(this._inputList, this._buttonElement);
  }

  hasInvalidInput() {
    return this._hasInvalidInput(this._inputList);
  }

  disableSaveButton() {
    this._buttonElement.classList.add(this._inactiveButtonClass);
    this._buttonElement.setAttribute('disabled', true);
  }

  cleanAllErrors () {                                 //.popup-input
    //Array.from(this._formElement.querySelectorAll(this._inputSelector)).forEach((inputElement) => {
    this._inputList.forEach((inputElement) => {
      this._hideInputError(inputElement);
    });
  }

  showErrors() {
    this._inputList.forEach((inputElement) => {
        this._checkInputValidity(inputElement);
        //this.toggleButtonState(this._inputList, this._buttonElement);
    });
  }

  _setEventListeners() {
    this._inputList.forEach((inputElement) => {
      let timeoutId = null;
      inputElement.addEventListener('input', () => {
        if (timeoutId) clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          this._checkInputValidity(inputElement);
        }, 400);
      });
    });
  }
  
 _setStepEventListeners(someFormSets) {
    someFormSets.forEach((inputListAndButton) => {
      const inputStepList = inputListAndButton.inputs;
      const buttonForList = inputListAndButton.button;
      console.log(`123 ${buttonForList}`);
      inputStepList.forEach((inputElement) => {
        inputElement.addEventListener('input', () => {
          this._checkInputValidity(inputElement);
          this._toggleButtonState(inputStepList, buttonForList);
        });
      });
    })
  }

  checkStep(number) {
    const inputStepList = this._sets[number].inputs;
    const buttonForList = this._sets[number].button;
    if (this._hasInvalidInput(inputStepList)) {
  
        this._showErrors(inputStepList, buttonForList);
        this._toggleButtonState(inputStepList, buttonForList);
        return false;
    }
    return true;
  }
  
  enableStepValidation() {
    this._sets = [];
  
    const firstStepFieldset = this._formElement.querySelector('.first-step');
    const firstStepButton = firstStepFieldset.querySelector('.first-step-button');
    const firstStepInputList = Array.from(firstStepFieldset.querySelectorAll(this._inputSelector));
    this._sets.push({inputs: firstStepInputList, button: firstStepButton});
  
    const secondStepFieldset = this._formElement.querySelector('.second-step');
    const secondStepButton = secondStepFieldset.querySelector('.second-step-button');
    const secondtepInputList = Array.from(secondStepFieldset.querySelectorAll(this._inputSelector));
    this._sets.push({inputs: secondtepInputList, button: secondStepButton});
  
    this._setStepEventListeners(this._sets);
  }
  

  enableValidation() {
    this._formElement.addEventListener('submit', (evt) => {
        evt.preventDefault();
    });
    this._setEventListeners();
  };
}


