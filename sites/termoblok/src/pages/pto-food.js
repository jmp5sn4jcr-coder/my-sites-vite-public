import './pto-food.css';
import simpleParallax from 'simple-parallax-js';

import {
  popupCallBack
} from './popup-callback.js';

document.querySelector('.introgrid__button')?.addEventListener('mousedown', (evt)=> {
  evt.preventDefault();
  popupCallBack.open('Проконсультироваться с инженером');
});

let itemPics = document.querySelectorAll('.food-grid__image');
new simpleParallax(itemPics, {
	delay: .4,
  overflow: true,
  scale: 1.2,
  /*orientation: 'down',*/
	transition: 'ease-out',
  /*customWrapper: '.flexburton__right-side',*/
});