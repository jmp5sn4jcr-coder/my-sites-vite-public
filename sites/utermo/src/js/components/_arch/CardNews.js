import Card from "./Card.js";

export default class CardNews extends Card {
  constructor({dateTime, title, intro, desc,images, poster,textId, handleObjectClick, ...props}) {
    super(props);
    this._staticInfo = {dateTime, title, intro, desc, poster};
    this._posterLink = poster;
    this._handleObjectClick = handleObjectClick;
    this._imagesArray = images ? JSON.parse(images).map(imgName => `https://www.utermo.ru/api-images/anews/${textId}/${imgName}`) : [];

    const date = new Date(dateTime);
    const month = date.getMonth() + 1;
    this._dateString = `${date.getDate()}.${month < 10 ? '0' : ''}${month}.${date.getFullYear()}`
  }

  generateCard() {
    this._element = super._getTemplate();

    this._posterElem = this._element.querySelector('.card-news__image');
    this._titleElem = this._element.querySelector('.card-news__title');
    this._introElem = this._element.querySelector('.card-news__intro');
    this._dateElem = this._element.querySelector('.card-news__date');

    this._posterElem.src= this._staticInfo.poster;
    this._titleElem.textContent = this._staticInfo.title;
    this._introElem.textContent = this._staticInfo.intro;
    this._dateElem.textContent = this._staticInfo.date;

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