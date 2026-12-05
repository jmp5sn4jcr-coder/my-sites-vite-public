import './about.css';
import { popupImage } from './popup-image';

document.querySelectorAll('.annotation__image').forEach((item) => {
  item.addEventListener("mousedown", (evt) => {
    popupImage.open({
      link: evt.target.src,
      desc: evt.target.alt,
    });
  });
});

