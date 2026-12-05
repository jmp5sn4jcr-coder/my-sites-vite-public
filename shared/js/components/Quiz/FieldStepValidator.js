export class FieldStepValidator {
    constructor(nextButton) {
      this.nextButton = nextButton;
      this.fieldElements = [];
      this.validators = new Map();
      
      this._registerDefaultValidators();
      this._initButtonHandler();
    }
  
    _registerDefaultValidators() {
      this.registerValidator('required', (value, element) => {
        if (element.type === 'checkbox' || element.type === 'radio') {
          return element.checked;
        }
        return value !== undefined && value !== '' && value !== null && 
               (!Array.isArray(value) || value.length > 0);
      });
    }
  
    _initButtonHandler() {
      this.nextButton.addEventListener('click', () => {
        if (!this.nextButton.disabled) {
          this.showErrors();
        }
      });
    }
  
    registerValidator(validatorName, validatorFn) {
      this.validators.set(validatorName, validatorFn);
    }
  
    enableValidationToField(fieldElement) {
      // Очищаем предыдущие ошибки при вводе
      fieldElement.addEventListener('input', (evt) => {
        this._clearFieldError(fieldElement);
        //this._updateButtonState();
      });
  
      // Для чекбоксов и радио тоже отслеживаем изменения
      if (fieldElement.type === 'checkbox' || fieldElement.type === 'radio') {
        fieldElement.addEventListener('change', (evt) => {
          this._clearFieldError(fieldElement);
          //this._updateButtonState();
        });
      }
  
      this.fieldElements.push(fieldElement);
      //this._updateButtonState();
    }
  
    setupFieldValidation(fieldElement, fieldConfig) {
      if (fieldElement instanceof DocumentFragment) {
          // Ищем именно input с классом text-field-input
          const inputElement = fieldElement.querySelector('.text-field-input');
          
          if (inputElement) {
              console.log('Found text input:', inputElement);
              inputElement.dataset.validators = 'required';
              this.enableValidationToField(inputElement);
          } else {
              console.warn('Text input not found, searching for any input...');
              
              // Фолбэк: ищем любой input
              const anyInput = fieldElement.querySelector('input, select, textarea');
              if (anyInput) {
                  anyInput.dataset.validators = 'required';
                  this.enableValidationToField(anyInput);
              }
          }
      } else {
          fieldElement.dataset.validators = 'required';
          this.enableValidationToField(fieldElement);
      }
    }


    _validateField(fieldElement) {
      const validators = fieldElement.dataset.validators?.split(',') || [];
      const value = this._getFieldValue(fieldElement);
      
      console.log(`Мы тут пытаемся валидировать ${fieldElement} со значением ${value}`)

      for (const validatorName of validators) {
        const validatorFn = this.validators.get(validatorName);
        console.log(`Зарегистрированным коллбэком`, validatorFn)
        if (validatorFn && !validatorFn(value, fieldElement)) {
            console.log(`И почему то получаем `, validatorFn(value, fieldElement))
          return false;
        }
      }
      
      return true;
    }
  
    _getFieldValue(fieldElement) {
      switch (fieldElement.type) {
        case 'checkbox':
          return fieldElement.checked ? fieldElement.value : null;
        case 'radio':
          return fieldElement.checked ? fieldElement.value : null;
        case 'select-multiple':
          return Array.from(fieldElement.selectedOptions).map(opt => opt.value);
        default:
          return fieldElement.value;
      }
    }
  
    showErrors() {
      let hasErrors = false;
      
      this.fieldElements.forEach(fieldElement => {
        const isValid = this._validateField(fieldElement);
        if (!isValid) {
          this._showFieldError(fieldElement, 'Это поле обязательно для заполнения');
          hasErrors = true;
        }
      });
      
      return !hasErrors;
    }
  
    checkStepValidation() {
      const isValid = this.fieldElements.every(fieldElement => 
        this._validateField(fieldElement)
      );
      
      //this._updateButtonState();
      return isValid;
    }
  
    _updateButtonState() {
      const isValid = this.fieldElements.every(fieldElement => 
        this._validateField(fieldElement)
      );
      
      this.nextButton.disabled = !isValid;
    }
  
    _showFieldError(fieldElement, message) {

      if (fieldElement.classList.contains('quiz-field-error')) {
        this._clearFieldError(fieldElement);
      }

      fieldElement.classList.add('quiz-field-error');
      
      const errorElement = document.createElement('div');
      errorElement.className = 'quiz-field-error-message';
      errorElement.textContent = message;
      errorElement.style.color = '#e53e3e';
      errorElement.style.fontSize = '0.875rem';
      errorElement.style.marginTop = '0.25rem';
      
      fieldElement.parentNode.insertBefore(errorElement, fieldElement.nextSibling);
    }
  
    _clearFieldError(fieldElement) {
      fieldElement.classList.remove('quiz-field-error');
      
      const errorElement = fieldElement.parentNode.querySelector('.quiz-field-error-message');
      if (errorElement) {
        errorElement.remove();
      }
    }
  
    clear() {
      this.fieldElements.forEach(fieldElement => {
        this._clearFieldError(fieldElement);
      });
      this.fieldElements = [];
    }
  }