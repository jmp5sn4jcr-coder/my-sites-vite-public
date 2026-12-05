import DynamicRenderer from './DynamicRenderer.js';
import Popup from './Popup.js';

export default class PopupWithDynamicObj extends Popup {
    constructor(configFields, popupSelector) {
        super(popupSelector);
        this._configFields = configFields;
        this._popupSelector = popupSelector;

        this._dynamicRenderer = new DynamicRenderer(configFields);
        // временный обработчик закрытия
        this._temporaryCloseHandler = null;

    }

    // Метод для установки модального окна после загрузки
    setModalElement(modalElement) {
        this._modal = modalElement;
        this._isHtmlLoaded = true;
        //this._setEventListeners();
    }

    setEventListeners({overlay=true, esc=true, bodyfix=true} = {}) {
      this._dynamicRenderer._configElementsMap(this._modal);
      super.setEventListeners({overlay, esc, bodyfix})
    }

    open(data) {
      console.log(this);
      // Проходим по всем сохраненным конфигурациям
      this._dynamicRenderer._renderObj(data);
      super.open();
  }

  close() {

      this._dynamicRenderer._clearObj();
      // если есть временный обработчик закрытия
      if (this._temporaryCloseHandler) {
        this._temporaryCloseHandler();
        this._clearTemporaryHandler();
      }

      super.close();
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