import Swiper from 'swiper/bundle';
import 'swiper/swiper-bundle.css';
import simpleParallax from 'simple-parallax-js';
import './pto.css';

import {
  initialProjects,
  initialHeatEx,
  dataHeatexTransform,
} from '../js/utils/constants.js';

/* попапы */
import { popupCallBack } from './popup-callback.js'
import { popupRaschet } from './popup-raschet.js'
import { popupImage } from './popup-image';

import { configCardProjectHorizontal, configPopupHeatExchange } from '../js/configs/cards-configs';
import PopupWithDynamicObj from '../../../../shared/js/components/PopupWithDynamicObj';
import { createSectionWithPopup } from '../../../../shared/js/pages/section-factory';
import { updateProjectSection } from '../js/utils/utils';


document.querySelector('.up-footer__call').addEventListener('mousedown', ()=> {
  popupCallBack.open('Заявка на обратный звонок', 'Здравствуйте, перезвоните мне.');
});

document.querySelector('.khan__buy-link')?.addEventListener('mousedown', ()=> {
  popupRaschet.open();
});

document.querySelector('.up-footer__raschet')?.addEventListener('mousedown', ()=> {
  popupRaschet.open();
});

document.querySelector('.po-link-button')?.addEventListener('mousedown', ()=> {
  popupCallBack.open('Запрос программы расчёта', 'Здравствуйте, просьба разъяснить условия использование Вашей программы расчёта.');
})


const formProjectViewChange = document.forms.formProjectsViewChange;
const projectViewMoreButton = formProjectViewChange.querySelector('.ui-button');
const projectsItemsSect = document.querySelector('.projects__items');

let initialProjectsToRender = [].concat(initialProjects[0]);

const { section: projectHorizontalList } = createSectionWithPopup({
  cardConfig: configCardProjectHorizontal,
  initialData: initialProjectsToRender,
  sectionSelector: '.projects__items',
  type: 'base',
  handleItemClick: (card, el) => {
    popupImage.setTemporaryHandleClose(() => {
      el.classList.remove('bg-orange');
    });
    popupImage.open({
      link: card.link,
      desc: card.name,
    });
    el.classList.add('bg-orange')
  }
})

projectHorizontalList.clear();
projectHorizontalList.renderItems();

formProjectViewChange.addEventListener('change', (evt)=>{
  if (evt.target.checked) {
    updateProjectSection(projectHorizontalList, initialProjects, projectViewMoreButton, 'Скрыть')
  } else {
    projectsItemsSect.scrollIntoView({behavior: 'smooth'});
    updateProjectSection(projectHorizontalList, initialProjectsToRender, projectViewMoreButton, 'Смотреть ещё')
  }
});

//интеактивные пластины
const popupHeatEx = new PopupWithDynamicObj(configPopupHeatExchange, configPopupHeatExchange.popupSelector);
popupHeatEx.setEventListeners();

const platesSvg = document.querySelector('.plates__svg');
platesSvg.addEventListener("click", (evt) => {
  if (evt.target.dataset.to) {
    popupHeatEx.open(dataHeatexTransform(initialHeatEx[evt.target.dataset.to]));
  }
});

var mySwiper1 = new Swiper('.khan__book-container', {
  direction: 'horizontal',
  effect: 'coverflow',
  speed: 700,
  keyboard: {
    enabled: true,
    onlyInViewport: false,
  },
  preloadImages: false,
  // Enable lazy loading
  lazy: true,
  zoom: true,
  cssMode: false,
  mousewheel: false,

  pagination: {
    type: 'bullets',
    el: '.khan__pagination-list',
    clickable: true,
    bulletClass: 'khan__pagination-list-item',
    bulletActiveClass: 'khan__pagination-list-item_active',
    renderBullet: function (index, className) {
        let a = '';
        if (index==0) {
          a = 'Коммерческое предложение'
        }
        if (index==1) {
          a = 'Спецификация'
        }
        if (index==2) {
          a = 'Тех. данные'
        }
        return '<li class=' + className + '>' + a + '</li>';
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
});


const advantages = {
  1: 'Общие',
  2: 'Пластины и уплотнения',
  3: 'Опции',
  4: 'Конструкция',
  5: 'Партнерам'
}

var swiper_text_on_sborka = new Swiper('.slider-text-sborka', {
    type: 'bullets',
    speed: 1500,
    mousewheel: true,
    autoplay: false,
    effect: 'fade',
  fadeEffect: {
    crossFade: true
  },
    //spacebetween: 350,
    //direction: 'horizontal',
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

    pagination: {
    bulletClass: 'slider-text-sborka__bullet',
    bulletActiveClass: 'slider-text-sborka__bullet_active',
    el: '.swiper-pagination-1',
    clickable: true,
    renderBullet: function (index, className) {
      return '<span class="' + className + '">' + advantages[index + 1] + '</span>';
    },
  },

});

try {
  var pathCircle = document.querySelector('.circle_wow');
  var len_dash = pathCircle.getTotalLength();
}
catch (err) {
}

var slider_sborka = new Swiper('.slider-sborka', {
  direction: 'horizontal',
  effect: 'fade',
  speed: 1500,
  keyboard: {
    enabled: true,
    onlyInViewport: false,
  },
  cssMode: false,
  mousewheel: true,
  autoplay: true,
  pagination: {
    type: 'custom',
    el: '.slider-sborka_pagination',
    renderCustom: function (slider_sborka, current, total) {
        let a = current + ' of ' + total;
        const dash_current = (1- current/total)*len_dash;
        pathCircle.style.strokeDashoffset = `${dash_current}px`;
        /*anime({targets: '.circle_wow', strokeDashoffset: [anime.setDashoffset, dash_current], duration: 100,});*/
        return a;
    }
  },
});

slider_sborka.controller.control = swiper_text_on_sborka;
swiper_text_on_sborka.controller.control = slider_sborka;

const animateCSS1 = (element, animation, prefix = 'animate__') =>
    new Promise((resolve, reject) => {
      const imgToAnime = element.querySelector('.wow1');
      const animationName = imgToAnime?.getAttribute("data-class-animaton");
      imgToAnime?.classList.add(`${prefix}animated`, animationName);

      function handleAnimationEnd(event) {
        event.stopPropagation();
        imgToAnime.classList.remove(`${prefix}animated`, animationName);
        resolve('Animation ended');
      }

      imgToAnime?.addEventListener('animationend', handleAnimationEnd, {once: true});
    });

slider_sborka.on('slideChange', function () {
   console.log(slider_sborka.slides[slider_sborka.activeIndex]);
   animateCSS1(slider_sborka.slides[slider_sborka.activeIndex], 'animate__fadeInRight')
});


/* HONEYS */

const honeys = Array.from(document.querySelectorAll('.honeycomb path'));
const partLength = honeys.length/4;

function generatePart() {
  return Array.from({length: partLength}, function(value, index) {
    return honeys[Math.floor(Math.random() * honeys.length)];
  });
}

function generateParts(num) {
  return Array.from({length: num}, function() {
    return generatePart();
  })
}

function highLightPart(someElementsArray) {
  someElementsArray.forEach((item) => {
    item.setAttribute('style', 'fill:rgb(255, 94, 58)')
  })
}

function turnOffHighLightPart(someElementsArray) {
  someElementsArray.forEach((item) => {
    item.setAttribute('style', 'fill:rgb(50, 50, 52)');
  })
}

const numberOfParts = 5;
const generatedParts = generateParts(numberOfParts);
let i = 0;
setInterval(()=> {
  highLightPart(generatedParts[i]);
  setTimeout(()=> {
    turnOffHighLightPart(generatedParts[i]);
    i = (i===numberOfParts-1) ?  0 : i+1;
  }, 2600);
}, 3000);


let imageMain = document.querySelector('.flexburton__main-image');
new simpleParallax(imageMain, {
	delay: .4,
  overflow: true,
  scale: 1.6,
	transition: 'ease-out',
  customWrapper: '.flexburton__right-side',
});

let plastPresent = document.querySelector('.plastdetail__image');
new simpleParallax(plastPresent, {
	delay: .3,
  overflow: true,
  scale: 1.3,
	transition: 'cubic-bezier(0,0,0,1)',
  /*customWrapper: '.flexburton__right-side',*/
});

let itemPics = document.querySelectorAll('.plastdetail__iimage');
new simpleParallax(itemPics, {
	delay: .3,
  overflow: true,
  scale: 1.2,
  orientation: 'down',
	transition: 'cubic-bezier(0,0,0,1)',
  /*customWrapper: '.flexburton__right-side',*/
});

let principImage = document.querySelector('.princip__image-svg');
new simpleParallax(principImage, {
	delay: 0.2,
  overflow: true,
  scale: 1.05,
  orientation: 'left',
	transition: 'cubic-bezier(0,0,0,1)',
  customWrapper: '.princip__image',
});

let poImage = document.querySelector('.po__image');
new simpleParallax(poImage, {
	delay: 0.2,
  overflow: true,
  scale: 1.05,
  orientation: 'up',
	transition: 'cubic-bezier(0,0,0,1)',
  /*customWrapper: '.flexburton__right-side',*/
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

/*
Array.from(document.querySelectorAll('.smooth-scroll-link')).map((item, index) =>{
  item.addEventListener('click', (evt)=> {
    evt.preventDefault();
    document.querySelector(evt.target.dataset.scroll).scrollIntoView({
      behavior: 'smooth'
    });
  })
});
*/