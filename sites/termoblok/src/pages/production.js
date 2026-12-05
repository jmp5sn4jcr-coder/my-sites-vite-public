import '../pages/production.css';

import {
  popupCallBack
} from './popup-callback.js'

document.querySelector('.oblasti__button')?.addEventListener('mousedown', ()=> {
  popupCallBack.open('Проконсультироваться с инженером');
});
