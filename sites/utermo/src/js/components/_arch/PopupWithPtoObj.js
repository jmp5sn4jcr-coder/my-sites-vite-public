import Popup from './Popup.js';

export default class PopupWithPtoObj extends Popup {
    constructor({popupPosterSelector, popupRegionSelector, popupTitleSelector, popupLocationSelector, popupSubtitleSelector, popupEquipmentSelector, popupDescSelector}, popupSelector) {
        super(popupSelector)
        this._popupPoster = this._modal.querySelector(popupPosterSelector);
        this._popupRegion = this._modal.querySelector(popupRegionSelector);
        this._popupTitle = this._modal.querySelector(popupTitleSelector);
        this._popupLocation = this._modal.querySelector(popupLocationSelector);
        this._popupSubtitle = this._modal.querySelector(popupSubtitleSelector);
        this._popupEquipment = this._modal.querySelector(popupEquipmentSelector);
        this._popupDesc = this._modal.querySelector(popupDescSelector);
        this._staticPageLink = this._modal.querySelector('.popup__static-page-link');
    }

    open({posterLink, title, subtitle, description, region, location, equipment, isStaticPage}) {
        this._popupPoster.src = posterLink;
        this._popupPoster.alt = title;
        this._popupRegion.textContent = region;
        this._popupTitle.textContent = title;
        this._popupLocation.textContent = location;
        this._popupSubtitle.textContent = subtitle;
        this._popupEquipment.textContent = equipment;
        this._popupDesc.textContent = description;

        if (isStaticPage) {
          this._staticPageLink.href = isStaticPage;
          this._staticPageLink.style.display = 'flex';
        } else {
          this._staticPageLink.style.display = 'none';
        }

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