import Popup from './Popup.js';

export default class PopupWithMenu extends Popup {
    constructor(popupSelector, popupMenuConfig)  {
        super(popupSelector);

        const {
            containerSelector,
            animateClasses,
            buttonCloseSelector,
        } = popupMenuConfig;

        this._animateClasses = animateClasses || [];
        this._container = this._modal.querySelector(containerSelector || '.popup-menu-container');

        this._container.classList.add(...animateClasses, 'transition-all', 'duration-200');
        if (buttonCloseSelector) {
            this._buttonClose = this._modal.querySelector(buttonCloseSelector);
        }
    }
    
    open() {
        super.open();
        this._container.classList.remove(...this._animateClasses);
    }

    close() {
      super.close();
      this._container.classList.add(...this._animateClasses)
    }
}