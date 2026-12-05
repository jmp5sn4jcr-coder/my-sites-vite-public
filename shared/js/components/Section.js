export default class Section {

    constructor({data, renderer, el}, cardlistSelector, delayTime=0) {
        this._renderedItems = data;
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

    setData(arrayData) {
      this._renderedItems = arrayData;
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
          this._container.textContent = 'По Вашему условию поиска статей пока нет.'
        }
      //  this._container.classList.remove('section-loading');
     // }, 800)
    }

    renderItems() {
        this._renderedItems.forEach(item => {
          //console.log('Пытается присвоить item[\'data-wow-delay\'] для', item);
          this.renderItem(item);
        });
    }

    renderItem(item) {
      this._renderer(item)
    }

    renderItemsSlice(a,b) {
      this.clear();
      this._renderedItems.slice(a,b).forEach(item => {
        this.renderItem(item);
      });
    }

    renderItemsFilteredByKey(key, value) {
      this.clear();
      this._renderedItems.filter(i => i[key]===value).forEach(item => {
        this.renderItem(item);
      });
    }
}