import './btp.css';

import Swiper from 'swiper/bundle';
import 'swiper/swiper-bundle.css';
import simpleParallax from 'simple-parallax-js';

import {
  popupCallBack
} from './popup-callback.js'

var swiperBigBtp = new Swiper(".btpBigSwiper", {
  spaceBetween: 0,

  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});

var mySwiper1 = new Swiper('.btp-schemes', {
  // Optional parameters
  direction: 'vertical',
  //loop: true,
  parallax: true,
  effect: 'slide',
  keyboard: {
    enabled: true,
    onlyInViewport: false,
  },
  cssMode: false,
  mousewheel: false,
  // If we need pagination
  pagination: {
    type: 'bullets',
    el: '.btp-schemes__pagination-container',
    clickable: true,
    bulletClass: 'btp-schemes__bullet',
    bulletActiveClass: 'btp-schemes__bullet_active',
    renderBullet: function (index, className) {
        let a = '';
        let b = '';
        if (index==0) {
          a = 'Узел ввода и учета тепловой энергии';
          b = 'Узел ввода';
        }
        if (index==1) {
          a = 'Узел на отопление зависимое';
          b = 'Зависимая схема подключения отопления';
        }
        if (index==2) {
          a = 'Узел отопления с независимой схемой подключения';
          b = 'Независимое отопление';
        }
        if (index==3) {
          a = 'Тепловой узел горячего водоснабжения с одноступенчатым теплообменником гвс';
          b = 'Одноступенчатое ГВС';
        }
        if (index==4) {
          a = 'Узел ГВС с моноблоком';
          b = 'Двухступенчатое ГВС моноблок';
        }
        if (index==5) {
          a = 'Узел ГВС с двухступенчатой схемой подключения';
          b = 'Двухступенчатое ГВС с двумя теплообменниками';
        }
        return '<li class= ' + className + '><h3 class="btp-schemes__bullet-title">' + a + '</h3><p class="btp-schemes__bullet-desc">'+ b+ '</p></li>';
    }
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    //el: '.swiper-scrollbar',
  },
  breakpoints: {
    // when window width is >= 320px
    320: {
      allowTouchMove: false,
    },
    780: {

    },
    1024: {
      allowTouchMove: true,
    }
  },
})


import FreqDynamic from '../js/components/FreqDynamic.js';

/*

const freqElements = Array.from(document.querySelectorAll('.table__cell_type_grid')).map((element) =>
  new FreqDynamic({
    headingSelector: 'table__heading',
    descSelector: 'table__text',
  }, element)
);

freqElements.forEach((element) => {
  element.setEventListeners();
});
*/

document.querySelector('.introgrid__button')?.addEventListener('mousedown', ()=> {
  popupCallBack.open('Проконсультироваться по расчёту теплового пункта', 'Здравствуйте! Необходимо рассчитать стоимость теплового пункта.');
});
document.querySelector('.popup-mini')?.addEventListener('mousedown', ()=> {
  popupCallBack.open();
});

document.querySelector('.btp-adv__link')?.addEventListener('mousedown', ()=> {
  popupCallBack.open('Проконсультироваться по расчёту теплового пункта', 'Здравствуйте! Необходимо рассчитать стоимость теплового пункта.');
});

let pictic = document.querySelector('.techniques__after_before');
new simpleParallax(pictic, {
	delay: 0.2,
  overflow: true,
  scale: 600,
  orientation: 'right',
	transition: 'ease-out',
  customWrapper: '.techniques__after',
});
