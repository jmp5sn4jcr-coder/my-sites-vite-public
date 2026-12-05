import Swiper from 'swiper/bundle';
import 'swiper/swiper-bundle.css';
import './blog-page.css'

import {
  raschetValidatorConfig,
} from '../js/utils/constants.js';

import { createForm } from '../../../../shared/js/pages/form-factrory';
import { popupImage } from './popup-image';


const openRaschetButton = document.querySelector('.info__aside-button');
const raschetSection = document.querySelector('.inforaschet');

openRaschetButton.addEventListener('click', ()=>{
  if (!raschetSection.classList.contains('inforaschet_active')) {
    raschetSection.scrollIntoView({
      behavior: 'smooth'
    });
  }
  raschetSection.classList.toggle('inforaschet_active');
  raschetSection.classList.toggle('animate__animated');
  raschetSection.classList.toggle('animate__slow');
  raschetSection.classList.toggle('animate__fadeIn');
});

createForm({
  formId: 'big-form',
  formSelector: '#formRaschetPopup',
  newFormConfig: raschetValidatorConfig,
  loadingText: 'Отправляем данные для расчёта...',
  handleSuccessSendedCallback: (response, callBackData) => {
    console.log('Форма большая с блога отправлена');
  }
});

document.querySelectorAll('.popup-image-item').forEach((item) => {
  item.addEventListener("mousedown", (evt) => {
    evt.stopPropagation();
    console.log(evt.target);
    popupImage.open({
      link: evt.target.src ? evt.target.src : evt.target.querySelector('img').src,
      desc: evt.target.alt ? evt.target.alt : evt.target.querySelector('img').alt,
    });
  });
});
