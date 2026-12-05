import { useWindowSize } from "../utils/utils-hexie.js";
import Section from "./Section.js";

export default class SectionPaginator extends Section {
    constructor({moreButtonClass,moreButtonHiddenClass, ...props}, cardsContainerSelector) {
        super(props, cardsContainerSelector);
        super.clear();
        if (useWindowSize() > 1024) {
          this._countBase = 3;
        }
        if (useWindowSize() <= 1024) {
          this._countBase = 4;
        }
        this._buttonMore = document.querySelector(`.${moreButtonClass}`);
        this._buttonMoreHiddenClass = moreButtonHiddenClass;

        if (props.callbackmore) {
          console.log('callbackmore найден')
          this._callbackmore = props.callbackmore;
        }

        // проверяем необходимость MoreButton
        this._checkMoreButtonState();

        this._buttonMore.addEventListener("mousedown", () => {
          this._countBase += this.additionalCount();
      
          // проверяем необходимость MoreButton
          this._checkMoreButtonState();
          this.clear();
          this.renderItems();
      });
    }

    additionalCount() {
      const widthScreen = useWindowSize();
      if (widthScreen > 1024) {
        return 3;
      }
      if (widthScreen <= 1024) {
        return 2;
      }

    }
    renderFiltered(filteredData) {
      this._container.classList.add('section-loading');
      setTimeout(()=> {
        this._renderedItems = filteredData;
        this._countBase = 3;

        this._checkMoreButtonState();

        this.clear();
        if (filteredData.length === 0) {
          const findedNo = document.createElement('p');
          findedNo.setAttribute('style', 'color:#f2f2f2; font-size:24px; margin-left: 10px');
          findedNo.textContent = 'По Вашему условию поиска статей пока нет.';
          this._container.append(findedNo);
          //this._container.textContent = 'По Вашему условию поиска статей пока нет.'
        }
        this.renderItems();
        this._container.classList.remove('section-loading');
      }, 800)
    }




    _showMoreButtonState() {
      if (this._buttonMore.classList.contains(this._buttonMoreHiddenClass)) {
        this._buttonMore.classList.remove(this._buttonMoreHiddenClass);
      }
    }

    _hideMoreButtonState() {
      this._buttonMore.classList.add(this._buttonMoreHiddenClass);
    }

    _checkMoreButtonState() {
      if (this._countBase < this._renderedItems.length) {
            this._showMoreButtonState();
      } else {
        this._hideMoreButtonState();
      }
      if (this._callbackmore) {
        this._callbackmore();
      }
    }

    renderItems() {
        this._renderedItems.slice(0, this._countBase).forEach(item => {
          this._renderer(item);
        });
        this._checkMoreButtonState();
    }
}