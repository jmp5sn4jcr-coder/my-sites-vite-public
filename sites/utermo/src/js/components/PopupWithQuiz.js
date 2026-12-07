import Popup from "../../../../../shared/js/components/Popup";


export default class PopupWithQuiz extends Popup {
    constructor(popupSelector, {handlePopupOpen})  {
        super(popupSelector);
        // отключаем выход по ESC
        this._handleEscButton = (evt) => {
          return;
        }
        this._handleOverlayClick = (evt) => {
          return;
      }
        this._handlePopupOpen = handlePopupOpen;
    }
    open() {
        super.open();
        this._handlePopupOpen();
    }
    close() {
      super.close();
    }
}