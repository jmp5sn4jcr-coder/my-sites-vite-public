import '../pages/ti.css';
import 'animate.css';

import simpleParallax from 'simple-parallax-js';
import { popupImage } from './popup-image';

const drawing = document.querySelector('.khan__book-pic_page_heatex');
const openDrawingButton = document.querySelector('.khan__buy-link');

openDrawingButton.addEventListener("mousedown", ()=> {
  popupImage.open({
    link: drawing.src,
    desc: drawing.alt,
  })
})
popupImage.setEventListeners();

new simpleParallax(drawing, {
	delay: .6,
	transition: 'cubic-bezier(0,0,0,1)'
});