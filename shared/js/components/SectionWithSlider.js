import Section from "./Section";


export default class SectionWithSlider extends Section {
  constructor({data, renderer}, cardlistSelector, delayTime = 0) {
      super({data, renderer}, cardlistSelector, delayTime);
      this._resizeTimeout = null; // Таймер для debounce
      this.handleWindowResize = this.handleWindowResize.bind(this);

      window.addEventListener('resize', this.handleWindowResize);


      // Touch event variables
      this._touchStartX = 0;
      this._touchEndX = 0;
      this._minSwipeDistance = 50; // минимальное расстояние для срабатывания свайпа


      // Новые поля для слайдера
      //this._baseSlideSize = 3; // Базовое количество элементов
      this._baseSlideSize = this._calculateItemsPerSlide();
      //this._container.classList.add(`grid-cols-${this._baseSlideSize}`);
      this._container.style.setProperty('grid-template-columns', `repeat(${this._baseSlideSize}, 1fr)`);
      this._currentItems = []; // Текущие отображаемые элементы
      this._currentIndex = 0; // Индекс текущего элемента


      // Добавляем обработчики touch-событий
      this._container.addEventListener('touchstart', this._handleTouchStart.bind(this), {passive: true});
      this._container.addEventListener('touchend', this._handleTouchEnd.bind(this), {passive: true});
  }


  _handleTouchStart(e) {
    this._touchStartX = e.changedTouches[0].screenX;
    this._touchEndX = 0; // Сбрасываем конечную позицию
  }

  _handleTouchEnd(e) {
      this._touchEndX = e.changedTouches[0].screenX;
      this._handleSwipe();
  }

  _handleSwipe() {
    const distance = this._touchStartX - this._touchEndX;

    // Свайп влево (next slide)
    if (distance > this._minSwipeDistance) {
        this.nextSlide();
    }

    // Свайп вправо (prev slide)
    if (distance < -this._minSwipeDistance) {
        this.prevSlide();
    }

    // Сбрасываем значения
    this._touchStartX = 0;
    this._touchEndX = 0;
  }

  _calculateItemsPerSlide() {
    const width = window.innerWidth;
    if (width < 768) return 1;
    if (width < 1280) return 2;
    return 3;
  }



  renderInitialSlide() {
      // Рендерим базовое количество элементов при инициализации
      const initialItems = this._renderedItems.slice(0, this._baseSlideSize);
      this._currentItems = initialItems;
      initialItems.forEach(item => {
          this._renderer(item);
      });
  }

  // Метод для перехода к следующему слайду
  nextSlide() {
      if (this._currentIndex + this._baseSlideSize < this._renderedItems.length) {
          // Удаляем первый элемент
          this._container.querySelector('.news-small-card').remove();
          this._currentItems.shift();

          // Добавляем следующий элемент
          const nextItem = this._renderedItems[this._currentIndex + this._baseSlideSize];
          this._currentItems.push(nextItem);
          this._renderer(nextItem);

          this._currentIndex++;
      }
  }

  // Метод для перехода к предыдущему слайду
  prevSlide() {
      if (this._currentIndex > 0) {
          // Удаляем последний элемент
          this._container.querySelector('.news-small-card:last-child').remove();
          this._currentItems.pop();

          // Добавляем предыдущий элемент
          const prevItem = this._renderedItems[this._currentIndex - 1];
          this._currentItems.unshift(prevItem);
          this._renderer(prevItem, true); //isPrepend = true

          this._currentIndex--;
      }
  }

  handleWindowResize() {

    if (this._resizeTimeout) {
      clearTimeout(this._resizeTimeout);
    }

    // Устанавливаем новый таймаут (300мс - оптимальная задержка)
    this._resizeTimeout = setTimeout(() => {
      const newItemsCount = this._calculateItemsPerSlide();


      if (newItemsCount !== this._baseSlideSize) {
        this.clear();
        this._baseSlideSize = newItemsCount;
        //this._container.classList.add(`grid-cols-${newItemsCount}`);
        this._container.style.setProperty('grid-template-columns', `repeat(${this._baseSlideSize}, 1fr)`);
        this._currentIndex = 0;
        this.renderInitialSlide();
      }

      this._resizeTimeout = null; // Сбрасываем таймер после выполнения
    }, 300);
  }

}
