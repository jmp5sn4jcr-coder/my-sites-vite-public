import Card from "./Card.js";

export default class CardObjectMiniUtermo extends Card {
  constructor({ handleObjectClick,cardTemplateSelector,cardSelector, ...item}, config) {
    super({cardTemplateSelector, cardSelector});
    this._staticInfo = item;
    this._handleObjectClick = handleObjectClick;
    this._selectors = config;
  }

  generateCard() {
    this._element = super._getTemplate();
    this._posterElem = this._element.querySelector(this._selectors.image);
    this._posterElem.src = this._staticInfo.poster;
    this._titleElem = this._element.querySelector(this._selectors.title);
    this._titleElem.textContent = this._staticInfo.title;
    this._setEventListeners();
    return this._element;
  }

  _setEventListeners() {
    //передадим из индекс коллбэк открытия попапа
    this._element.addEventListener("mousedown", (evt) => {
      evt.preventDefault();
      this._handleObjectClick(this._staticInfo);
    });
  }
}