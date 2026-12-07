import './tw.css';
import './docs.css';

import { popupImage } from './popup-image';

const docsSect = document.querySelector('.burton__subtitle');

function docsready() {
  docsSect.scrollIntoView({
    behavior: 'smooth'
  });
}

window.onload = docsready;

const viewdocs = document.querySelectorAll('.viewdoc__view_sert');

Array.from(viewdocs).forEach((item)=> {
  item.addEventListener('mousedown', (evt)=> {
    console.log(evt.target.querySelector('.viewdoc__view-img'));
    popupImage.open({
      link: evt.target.querySelector('.viewdoc__view-img').src,
      name: evt.target.querySelector('.viewdoc__view-img').alt,
    });
  })
})