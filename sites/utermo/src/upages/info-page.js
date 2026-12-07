
import Swiper from 'swiper/bundle';
import 'swiper/swiper-bundle.css';

import './info-page.css';

const posterImg = document.querySelector('.info__aside-img');

const metaCards = document.querySelectorAll('.meta__photo');
console.log(metaCards);
Array.from(metaCards).map((c) => {
  c.addEventListener('mouseover', (evt)=> {
    posterImg.src = evt.target.src;
  })
})