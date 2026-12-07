const raschetData = JSON.parse(document.getElementById('jsraschet').textContent);

const needSimilarPtoButton = document.querySelector('.listchoices__link_similar');

const similarMessage = `Нужен теплообменник наподобие данного (расчёт № ${raschetData.tiNumberFromTm}) мощностью  ${raschetData.moshnostNumber} ${raschetData.moshnostMeasure}`;
const textAreaUpf = document.forms.upFooterForm.querySelector('textarea');
const upf = document.querySelector('.form-is-form');
needSimilarPtoButton.addEventListener('click', (evt)=> {
  evt.preventDefault();
  textAreaUpf.textContent = similarMessage;

  upf.scrollIntoView({
    behavior: 'smooth'
  });
})

const { createForm } = require("../../../../shared/js/pages/form-factrory");

if (document.querySelector("#upFooterForm")) {
  createForm({
    formSelector: '#upFooterForm',
    formId: 'small-form',
    loadingText: 'Отправляем в Ютермо...'
  });
}
