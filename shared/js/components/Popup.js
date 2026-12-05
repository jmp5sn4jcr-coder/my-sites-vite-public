export default class Popup {
    constructor(popupSelector, popup) {
        this._modal = document.querySelector(popupSelector);
        console.log(document.querySelector(popupSelector))
        this._buttonClose = this._modal?.querySelector('.popup-button-close');
        this._closeButtonSelector = '.popup-button-close';
        this._openedClass = 'popup_opened';

        this._handleEscButton = (evt) => {
            if (evt.key === 'Escape') {
                this.close();
            }
        }

        this._handleOverlayClick = (evt) => {
            if (evt.target.classList.contains('popup_opened')) {
                this.close();
            }
        }
        this._isOpened = false;
    }

    open() {
        this._modal.classList.add(this._openedClass);
        this._isOpened = true;
        if (this._isEscHandleEnabled) {
          document.addEventListener('keydown',  this._handleEscButton);
        }
        if (this._isOverlayEnabled) {
          this._modal.addEventListener("mousedown", this._handleOverlayClick);
        }
        if (this._isBodyFixWhenOpen) {
          document.querySelector('body').classList.add('body-fixed');
        }
    }

    close() {
        this._modal.classList.remove(this._openedClass);
        this._isOpened = false;
        if (this._isEscHandleEnabled) {
          document.removeEventListener('keydown',  this._handleEscButton);
        }
        if (this._isOverlayEnabled) {
          this._modal.removeEventListener("mousedown", this._handleOverlayClick);
        }
        if (this._isBodyFixWhenOpen) {
          document.querySelector('body').classList.remove('body-fixed');
        }
    }

    setEventListeners({overlay=true, esc=true, bodyfix=true} = {}){
      this._isOverlayEnabled = overlay;
      this._isEscHandleEnabled = esc;
      this._isBodyFixWhenOpen = bodyfix;
      this._buttonClose 
          .addEventListener('mousedown', () => {
              this.close();
        })
      // Array.from(this._modal.querySelectorAll(this._closeButtonSelector)).map((closeButton) => {
      //  closeButton.addEventListener('mousedown', () => {
      //    this.close();
      //  })
      // })
    }
}