export default class Section {

    constructor({data, renderer , el}, cardlistSelector, delayTime=0) {
        this._renderedItems = data ? data : [];
        if (!el) {
          this._container = document.querySelector(cardlistSelector);
         } else {
           this._container = el.querySelector(cardlistSelector);
         }
        this._renderer = renderer;
        this._delay = 0;
        this._delayTime = delayTime;
    }

    hideParentEl() {
      this._container.closest('.parent-sect').style.display = 'none';
    }

    setItem(element) {
        this._container.prepend(element);
    }

    setItems(arr) {
      this._renderedItems = arr;
    }

    appendItem(element) {
        this._container.append(element);
    }

    clear() {
      this._container.innerHTML = '';
      this._delay = 0;
    }

    renderFiltered(filteredData) {
     // this._container.classList.add('section-loading');
     // setTimeout(()=> {

        this.clear();
        this._renderedItems = filteredData;
        this._renderedItems.forEach(item => {
           this._renderer(item);
        });
        if (filteredData.length === 0) {
          this._container.innerHTML = '<p style="color: white; font-size:24px">Тепловой пункт в пути или проходит пуско-наладку :) Скоро опубликуем!</p>'
        }
      //  this._container.classList.remove('section-loading');
     // }, 800)
    }

    renderItems() {
        this._renderedItems.forEach(item => {
            this._renderer(item);
        });
    }

    
}