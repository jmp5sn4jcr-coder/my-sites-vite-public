// shared/form-factory.js
import FormValidatorNew from '../components/FormValidatorNew.js';
import Api from '../components/Api.js';
import FormStatic from '../components/FormStatic.js';
import { renderLoading } from '../utils/utils-hexie.js';

// Конфиг валидации (общий для всех форм)
const defaultFormConfig = {
    inputSelector: '.form__input',
    submitButtonSelector: '.form__submit-button',
    inactiveButtonClass: 'form__submit-button_disabled',
    inputErrorClass: 'form__input_type_error',
    errorClass: 'form__input-error_visible'
};

// Фабрика форм
export function createForm(config) {
    const {
        formSelector,           // '#formFreePopup'
        formId,                // 'base-form' какой id встречает на сервере
        handleCloseCallback, 
        handleSuccessSendedCallback,
        buttonText = 'Оставить заявку',
        loadingText = 'Отправляем...',
        successText = 'Отправлено успешно!',
        newFormConfig,
        isStepValidation = false,
        dataTransformCallback //трансформация объекта данных перед отправкой
    } = config;

    const configForm = newFormConfig || defaultFormConfig;

    console.log('configForm', configForm)
    // Ищем форму в DOM - ВАЖНО: выполняется при вызове функции!
    const form = document.querySelector(formSelector);
    if (!form) {
        console.warn(`Форма ${formSelector} не найдена`);
        return;
    }

    const submitButton = form.querySelector(configForm.submitButtonSelector);
    
    const formApi = new Api({
        baseUrl: __GATEWAY_URL__,
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json;charset=utf-8',
        },
    });

    const formValidator = new FormValidatorNew(configForm, form);
    
    if (!isStepValidation) 
        formValidator.enableValidation(); 
    else 
        formValidator.enableStepValidation();

    const formStatic = new FormStatic({
        formSubmitHandler: (callBackData) => {
            let finalData = callBackData;
            if (dataTransformCallback) {
                finalData = dataTransformCallback(callBackData);
            }
            
            renderLoading('loading', submitButton, buttonText, loadingText, successText);
            
            formApi.sendForm(formId, finalData)
                .then((response) => {
                    renderLoading('sended', submitButton, buttonText, loadingText, successText);
                    handleSuccessSendedCallback?.(response, callBackData);
                })
                .catch((err) => console.log(err))
                .finally(() => {
                    form.reset();
                    setTimeout(() => {
                        renderLoading('default', submitButton, buttonText, loadingText, successText);
                    }, 900);

                    //вот тут надо коллбэк сделать
                    if (handleCloseCallback) {
                        handleCloseCallback();
                    }
                });
        },
        formCleanError: () => {},
        checherValidation: (formElement) => {
            if (!formValidator.hasInvalidInput()) {
                return true;
            } else {
                formValidator.showErrors();
                return false;
            }
        }
    }, form, configForm.inputSelector);

    formStatic.setEventListeners();
    
    return { form, formValidator, formStatic };
}