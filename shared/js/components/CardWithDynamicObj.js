import DynamicRenderer from "./DynamicRenderer.js";
import Section from "./Section.js";

export default class CardWithDynamicObj {
    constructor({cardTemplateSelector, cardSelector, configFields, cardObj, handleCardClick }, dynamicRenderer=null) {

        this._handleCardClick = handleCardClick;
        this._cardTemplateSelector = cardTemplateSelector;
        this._cardSelector = cardSelector; // cardSelector - карточка, которая лежит внутри <template id=_cardTemplateSelector>
        //this._dynamicRenderer = new DynamicRenderer(configFields);
        this._dynamicRenderer = dynamicRenderer || new DynamicRenderer(configFields);
        this._cardObj = cardObj;
        this._element = null; // добавим для хранения элемента
        this._boundClickHandler = null; // для правильного удаления
    }

    _getTemplate() {
        const cardElement = document
          .querySelector(this._cardTemplateSelector)
          .content
          .querySelector(this._cardSelector)
          .cloneNode(true);
        return cardElement;
    }


    generateCard() {
        this._element = this._getTemplate();
        //console.log(this._configBySelector);

        this._dynamicRenderer._configElementsMap(this._element); // сгенерировали карту
        //console.log(this._elementsMap);
        this._dynamicRenderer._renderObj(this._cardObj); // отрендерели по карте данные

        this._setEventListeners()
        return this._element;
    }


    // Основной сеттер
    setHandleClick(funcHandleClick) {
      // Удаляем старый обработчик если был
      if (this._boundClickHandler && this._element) {
          this._element.removeEventListener("mousedown", this._boundClickHandler);
      }
      
      // Обновляем колбэк
      this._handleCardClick = funcHandleClick;
      
      // Добавляем новый обработчик если есть элемент и колбэк
      if (this._handleCardClick && this._element) {
          this._boundClickHandler = () => {
              this._handleCardClick(this._cardObj, this._element);
          };
          this._element.addEventListener("mousedown", this._boundClickHandler);
      }
    }

    _setEventListeners() {
      //передадим из индекс коллбэк открытия попапа
      if (this._handleCardClick && this._element) {
        this._boundClickHandler = () => {
            this._handleCardClick(this._cardObj, this._element);
        };
        this._element.addEventListener("mousedown", this._boundClickHandler);
      }
    }
  }
