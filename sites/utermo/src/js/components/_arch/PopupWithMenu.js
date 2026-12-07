import Popup from './Popup.js';

export default class PopupWithMenu extends Popup {
    constructor(popupSelector)  {
        super(popupSelector);
        this._container = this._modal.querySelector('.popup-menu-container');
    }
    open() {
        super.open();
        this._container.classList.remove('translate-x-20');
        console.log(this._container)
    }
    close() {
      super.close();
       this._container.classList.add('translate-x-20')
    }
}