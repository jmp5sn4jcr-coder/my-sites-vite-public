import { createForm } from '../pages/form-factrory.js';
import Popup from './Popup.js';

export default class PopupWithForm extends Popup {
    constructor({ handleClose, formConfig, headingSelector, commentSelector, buttonCloseSelector }, popupSelector) {
        super(popupSelector);
        
        if (buttonCloseSelector) {
          this._buttonClose = this._modal.querySelector(buttonCloseSelector);
        }
        // Создаем форму через фабрику
        this._formInstance = createForm({
          ...formConfig,
          formSelector: `${popupSelector} form`, // ← форма внутри попапа
          handleCloseCallback: () => {
            this.close();
          }
        });
        
        this._formElement = this._formInstance.form;
        this._formValidator = this._formInstance.formValidator;

        this._heading = this._modal.querySelector(headingSelector);
        this._comment = this._modal.querySelector(commentSelector);

        if (handleClose) {
          this._handleCloseFunc = handleClose;
        }

        this._step = 0;
    }

    increaseStep() {
      this._step = 1;
    }
    decreaseStep() {
      this._step = 0;
    }
    
    open(heading, comment) {
      if (this._heading) {
        this._heading.textContent = heading ? heading : 'Отправить заявку';
      }
      if (this._comment) {
        this._comment.textContent = comment ? comment : '';
      }
      super.open();
    }

    close() {
        super.close();
        if (this._handleCloseFunc) {
          this._handleCloseFunc();
        }
        this._formElement.reset();
        this._formValidator.cleanAllErrors(); // ← используем валидатор из фабрики
    }

    setEventListeners(params) {
        super.setEventListeners(params);
        // Форма уже имеет слушатели от фабрики
    }

    // Дополнительные методы для работы с формой
    setSubmitHandler(handler) {
        this._formInstance.formStatic.setSubmitHandler(handler);
    }

    validate() {
        return this._formValidator.hasInvalidInput();
    }
}