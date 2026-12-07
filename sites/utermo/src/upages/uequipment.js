import './lppto.css';
import './uequipment.css';
const { createForm } = require("../../../../shared/js/pages/form-factrory");

if (document.querySelector("#formRaschet")) {
  createForm({
    formSelector: '#formRaschet',
    formId: 'big-form',
    loadingText: 'Отправляем в Ютермо...'
  });
}


if (document.querySelector("#formRaschetBtp")) {
  createForm({
    formSelector: '#formRaschetBtp',
    formId: 'small-form',
    loadingText: 'Отправляем в Ютермо...'
  });
}

/*

{
    "t_typesr": "Вода",
    "temperature_of_the_heating_in": "34",
    "temperature_of_the_heating_out": "ee",
    "temperature_of_the_heated_out": "345",
    "temperature_of_the_heated_in": "345",
    "moshnost": "er",
    "rashod": "er",
    "nameof": "Тест слава",
    "emailof": "34@er",
    "telof": "4342",
    "comment-free": "",
    "page": "/raschet-i-podbor-teploobmennika/"
}

*/