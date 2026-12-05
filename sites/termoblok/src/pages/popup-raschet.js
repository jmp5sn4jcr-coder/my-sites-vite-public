import { createPopupWithForm } from "../../../../shared/js/pages/popup-factory";
import { raschetValidatorConfig } from "../js/utils/constants";

export const popupRaschet = createPopupWithForm({
  popupSelector: '.popup-raschet',
  buttonOpenSelector: '.popup-raschet-button',
  formConfig: {
    formId: 'big-form',
    loadingText: 'Отправляем заявку с формы 2 степа...',
    newFormConfig: raschetValidatorConfig,
    isStepValidation: true,
  },
  popupConfig: {
    buttonCloseSelector: '.popup__button-close',
    handleClose: () => {
      console.log('Попап "в 2 шага" закрыт');
      // Дополнительная логика при закрытии
  }
  }
});

const backButton = document.querySelector(".form-back-button");
const nextButton = document.querySelector(".form-next-step");
const popupAbsolute = document.querySelector(".popup-absolute");
backButton.addEventListener("mousedown", (evt) => {
  popupAbsolute.classList.remove("popup__form-fio_opened");
  popupRaschet.decreaseStep();
  console.log(popupRaschet._step);
});

nextButton.addEventListener("mousedown", () => {
  //Проверяем шаг на валидность, показать ошибки если есть, заблокировать кнопку
  if (popupRaschet._formValidator.checkStep(0)) {
    popupAbsolute.classList.add("popup__form-fio_opened");
    popupRaschet.increaseStep();
    console.log(popupRaschet._step);
  }
});