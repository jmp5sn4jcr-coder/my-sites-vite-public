import Popup from './Popup.js';

export default class PopupWithNews extends Popup {
    constructor({popupPosterSelector, popupDateSelector, popupTitleSelector,  popupDescSelector}, popupSelector) {
        super(popupSelector)
        this._popupPoster = this._modal.querySelector(popupPosterSelector);
        this._popupDate = this._modal.querySelector(popupDateSelector);
        this._popupTitle = this._modal.querySelector(popupTitleSelector);
        this._popupDesc = this._modal.querySelector(popupDescSelector);
    }

    open({posterLink, date, title, desc}) {
        this._popupPoster.src = posterLink;
        this._popupPoster.alt = title;
        this._popupTitle.textContent = title;
        this._popupDate.textContent = date;
        this._popupDesc.textContent = desc;
        /*
        if (isStaticPage) {
          this._staticPageLink.href = isStaticPage;
          this._staticPageLink.style.display = 'flex';
        } else {
          this._staticPageLink.style.display = 'none';
        }*/
        super.open();
    }

    close() {
        setTimeout(()=> {
          this._popupPoster.src = "";
        }, 500)

        this._popupPoster.alt = "";
        super.close();
    }
}