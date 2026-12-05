import DynamicRenderer from './DynamicRenderer.js';
import Popup from './Popup.js';

export default class PopupWithDynamicObj extends Popup {
    constructor(config, popupSelector, {openedClass=null, closeButtonSelector=null, handleOpen=null, handleRender=null, handleClose=null} = {}, dynamicRenderer) {
        super(popupSelector);
        this._configFields = config.configFields;
        this._popupSelector = popupSelector;

        if (config.buttonCloseSelector) {
          console.log(config.buttonCloseSelector)
          this._buttonClose = this._modal.querySelector(config.buttonCloseSelector);
        }
        
        this._dynamicRenderer = dynamicRenderer || new DynamicRenderer(config.configFields);

        // временный обработчик закрытия
        this._temporaryCloseHandler = null;

        if (openedClass) {
          this._openedClass = openedClass;
        }
        //че эт такое
        if (closeButtonSelector) {
          this._closeButtonSelector = closeButtonSelector;
        }
        if (handleOpen) {
          this._handleOpen = handleOpen;
        }
        if (handleRender) {
          this._handleRender = handleRender;
        }
        if (handleClose) {
          this._handleClose = handleClose;
        }
    }

    // Метод для установки модального окна после загрузки
    setModalElement(modalElement) {
        this._modal = modalElement;
        this._isHtmlLoaded = true;
        //this._setEventListeners();
    }

    setEventListeners({overlay=true, esc=true, bodyfix=true} = {}) {
      super.setEventListeners({overlay, esc, bodyfix})
      this._dynamicRenderer._configElementsMap(this._modal);
    }

    open(data) {
      console.log(this);
      // Проходим по всем сохраненным конфигурациям
      this._dynamicRenderer._renderObj(data);
      super.open();
      if (this._handleOpen) this._handleOpen();
    }

    renderData(data) {
      this._dynamicRenderer._renderObj(data);
      if (this._handleRender) this._handleRender();
    }

    openWithoutRender() {
      super.open();
      if (this._handleOpen) this._handleOpen();
    }

  close() {

      this._dynamicRenderer._clearObj();
      // если есть временный обработчик закрытия
      if (this._temporaryCloseHandler) {
        this._temporaryCloseHandler();
        this._clearTemporaryHandler();
      }

      super.close();
      if (this._handleClose) this._handleClose();
  }

  setTemporaryHandleClose(callback) {
    this._temporaryCloseHandler = callback;
  }

  // Метод для очистки временного обработчика
  _clearTemporaryHandler() {
      this._temporaryCloseHandler = null;
  }

  getPopupEl() {
    return this._modal;
  }

}