import { ESC_CODE } from "../../../../../shared/js/utils/constants";


export default class ModalXY{

  constructor({modalSelector, modalOverlaySelector, modalContainerSelector, callBackRender, callBackSectClear}) {

    this._modal = document.querySelector(modalSelector);
    this._modalOverlay =  this._modal.querySelector(modalOverlaySelector);
    this._modalContainer = this._modal.querySelector(modalContainerSelector);

    this._callBackRender = callBackRender;
    this._callBackSectClear = callBackSectClear;

    this._handleOverlayClick = (evt) => {
          this.close();
    }
  }

  open(regionNumber, x, y) {
    this._modalContainer.style.transform = `translateX(${x}px) translateY(${y}px)`;
    //замена  classList.add('popup_open')
    this._modal.style.visibility = 'visible';
    this._modal.style.opacity = '1';

    this._modalOverlay.addEventListener('click',  this._handleOverlayClick)

    this._callBackRender(regionNumber);
  }

  close() {
    this._callBackSectClear();
     //замена  classList.remove('popup_open')
    this._modal.style.visibility = 'hidden';
    this._modal.style.opacity = '0';
    this._modalOverlay.removeEventListener('click',  this._handleOverlayClick)
  }

  setEventListeners() {
    Array.from(this._modal.querySelectorAll('.popup__button-close')).map((closeButton) => {
          closeButton.addEventListener('mousedown', () => {
            this.close();
          })
      })
  }
}