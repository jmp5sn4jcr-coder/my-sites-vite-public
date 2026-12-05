/*
  Слайдер каталога: стрелки листают .catalog__list на одну карточку.
  Работает для всех блоков .catalog на странице (продукция и проекты).
  Если листать некуда (например, на десктопе все карточки видны), кнопка выключается.
*/
document.querySelectorAll('.catalog').forEach(function (catalog) {
  var list = catalog.querySelector('.catalog__list');
  var prev = catalog.querySelector('[data-slider="prev"]');
  var next = catalog.querySelector('[data-slider="next"]');
  if (!list || !prev || !next) return;

  // Шаг прокрутки = ширина карточки + отступ между карточками
  function getStep() {
    var item = list.querySelector('.catalog__item');
    var gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    return item ? item.offsetWidth + gap : list.clientWidth;
  }

  function updateButtons() {
    var maxScroll = list.scrollWidth - list.clientWidth;
    prev.disabled = list.scrollLeft <= 1;
    next.disabled = list.scrollLeft >= maxScroll - 1;
  }

  prev.addEventListener('click', function () {
    list.scrollBy({ left: -getStep(), behavior: 'smooth' });
  });

  next.addEventListener('click', function () {
    list.scrollBy({ left: getStep(), behavior: 'smooth' });
  });

  list.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);
  updateButtons();
});
