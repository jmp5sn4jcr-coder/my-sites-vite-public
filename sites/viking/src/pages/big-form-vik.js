import { createForm } from "../../../../shared/js/pages/form-factrory";

createForm({
  formSelector: "#quizForm",
  formId: 'big-form',
  loadingText: 'Отправляем квиз-форму...',
  dataTransformCallback: (data) => ({
    name: data.name,
    firm:  data.firm,
    tel: data.tel,
    email: data.email,
    rezervuartype: data.rezervuartype,
    staff: data.rezervuartype ? data[`staff-${data.rezervuartype}`] ?? null : null,
    volume: data.rezervuartype ? data[`sizes-${data.rezervuartype}`] ?? null : null
  })
});