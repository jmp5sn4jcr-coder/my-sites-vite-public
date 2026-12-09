import { gsap } from "gsap";
import ScrollToPlugin from "gsap/ScrollToPlugin";
gsap.registerPlugin(ScrollToPlugin);

import './category.css';
import './category_new.css';

const mainCatImg = document.querySelector('.main-category-img');

const initialSrc = mainCatImg?.src;
const hoverSrc = mainCatImg?.dataset.hover;

if (hoverSrc) {
  mainCatImg.addEventListener('mouseenter', ()=> {
    mainCatImg.src=hoverSrc;
  });
  mainCatImg.addEventListener('mouseleave', ()=> {
    mainCatImg.src=initialSrc;
  })
}


const productsRgsSection = document.querySelector('.products-rgs');
const buttonMore = document.querySelector('.products-rgs-more-button');
let isHidden;

if (productsRgsSection) {
  const items = Array.from(productsRgsSection.querySelectorAll('.products-rgs-item'));

  const hide = (items) => {
    items.forEach(item => {
      if (item.dataset.visible === 'false') {
        item.style.display = 'none';
      }
    });
    isHidden = true;
    updateButton();
  }

  const show = (items) => {
    items.forEach(item => {
      if (item.dataset.visible === 'false') {
        item.style.display = 'grid';
      }
    });
    isHidden = false;
    updateButton();
  }

  const updateButton = () => {
    buttonMore.setAttribute('aria-expanded', String(!isHidden));
    if (isHidden) {
      buttonMore.textContent = `Показать все (${items.length})`
    } else {
      buttonMore.textContent = 'Скрыть'
    }
  };

  buttonMore.addEventListener('click', ()=> {
    if (isHidden) {
      show(items);
      gsap.to(window, {
        duration: 0.8,
        scrollTo: productsRgsSection,
        ease: 'power2.inOut',
        offsetY: -50 // отступ сверху
      })
    } else {
      hide(items);
      gsap.to(window, {
        duration: 0.8,
        scrollTo: productsRgsSection,
        ease: 'power2.inOut',
        offsetY: -50 // отступ сверху
      })
    }
  })

  hide(items);

}