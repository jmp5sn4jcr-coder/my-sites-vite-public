import { Parser } from 'expr-eval';
import { FieldStepValidator } from './FieldStepValidator';

export default class FieldSetGeneratorTrans {
  constructor(fieldGenerator, containerId, prevButtonId, nextButtonId, {handleDataSend}) {
    this.container = document.getElementById(containerId);
    this._preloader =  this.container.querySelector('.quiz-preloader');

    this.fieldGenerator = fieldGenerator;

    // относится к кнопкам
    this._prevButton = document.getElementById(prevButtonId);
    this._nextButton = document.getElementById(nextButtonId);

    this.parser = new Parser();
    this.parser.functions.indexOf = (arr, value) => {
      if (!Array.isArray(arr)) return -1;
      return arr.indexOf(value);
    };

    // Инициализация состояния
    this.state = {
      steps: [],          // Все шаги из API
      transitions: [],    // Все переходы из API
      currentStepId: null,
      visitedSteps: {},   // { stepId: { answers: {}, fromTransition: textId } }
      path: [],           // История пройденных stepId
      answers: {}         // Все ответы пользователя
    };

    // относится к кнопкам
    this._prevButton.hidden = true;
    this._nextButton.hidden = true;

    if (handleDataSend) {
      this._handleDataSend = handleDataSend;
    } else {
      this._handleDataSend = (data)=> {
        return;
      }
    }

    // Инициализация валидатора - тоже кастати передаем кнопку "Далее"
    this.validator = new FieldStepValidator(this._nextButton);

  }

  _initButtons() {
    this._prevButton.hidden = false;
    this._nextButton.hidden = false;

    this._prevButton.addEventListener('click', () => {
        if (!this._prevButton.disabled)  { console.log('mi tut norm'); this.prevStep()};
    });
    this._nextButton.addEventListener('click', () => {
        if (this._nextButton.disabled) return;

        if (this._nextButton.type === 'submit') {
            this.submitForm();
        } else {
            this.nextStep();
        }
    });
  }


  _updateButtons() {
    // Управление кнопкой "Назад" - используется this.state.currentStepId и this.state.path
    const hasBackTransition = this.state.transitions.some(
        t => t.to_step_textid === this.state.currentStepId &&
             this.state.path.includes(t.from_step_textid)
    );

    this._prevButton.style.display = hasBackTransition ? 'block' : 'none';
    this._prevButton.disabled = !hasBackTransition;

    // Управление кнопкой "Далее"
    const availableTransitions = this.getAvailableTransitions();
    const isFinalStep = this.state.currentStepId === 'result';

    if (isFinalStep) {
        this._nextButton.textContent = 'Отправить';
        this._nextButton.type = 'submit';
        this._nextButton.classList.add('submit-btn');
    } else {
        this._nextButton.textContent = 'Далее';
        this._nextButton.type = 'button';
        this._nextButton.classList.remove('submit-btn');
    }

    // Проверяем, есть ли доступные переходы (кроме финального шага)
    this._nextButton.disabled = !isFinalStep && availableTransitions.length === 0;
    // Специальные случаи:
    // 1. На стартовом шаге всегда показываем "Далее"
    if (this.state.currentStepId === 'start') {
        this._nextButton.disabled = false;
    }

    // 2. Если это последний шаг перед финалом, проверяем валидацию
    if (this._isPreFinalStep()) {
      this.validator.checkStepValidation();
    }
  }

  showErrorMessage() {
    this.container.innerHTML = '';
    const errorField = this.fieldGenerator.generateField({
      type: 'info',
      text: 'Произошла ошибка при загрузке формы. Пожалуйста, попробуйте позже.'
    });
    this.container.appendChild(errorField);
    // относится к кнопкам
    this._prevButton.style.display = 'none';
    this._nextButton.style.display = 'none';
  }

  async _renderCurrentStep(direction = 'forward') {

    // Очищаем контейнер
    //this.container.innerHTML = '';

    // Проверяем наличие шагов
    if (this.state.steps.length === 0 || !this.state.currentStepId) {
      this.showErrorMessage('Шаги опроса не загружены');
      return;
    }

    // Анимация скрытия предыдущего шага
    if (this.container.querySelector('fieldset')) {
      await this._animateStepOut(direction);
      this.container.innerHTML = '';
    }

    // Находим текущий шаг
    const stepData = this.state.steps.find(step => step.textId === this.state.currentStepId);
    if (!stepData) {
      this.showErrorMessage(`Шаг ${this.state.currentStepId} не найден`);
      return;
    }
    // Создание и добавление нового шага
    const fieldset = this.generateFieldset(stepData);
    //const fieldset = this.generateFieldset(stepData); // в generateFieldset мы проверяем  this._evaluateCondition(field.condition)


    const hiddenClasses = ['quiz-opacity-0',
    direction === 'forward' ? 'quiz-translate-x-4' : '-quiz-translate-x-4'];
    fieldset.classList.add(...hiddenClasses);

    this.container.appendChild(fieldset);
    this._restoreStepAnswers(stepData.textId);        //можем ли мы здесь как то проверить?
    this._forceReflow(fieldset);
    console.log('мы тут перед промисом')
    const animationPromise = this._waitForTransitionEnd(fieldset);

    requestAnimationFrame(() => {
      fieldset.classList.remove(...hiddenClasses);
      //fieldset.classList.add('quiz-opacity-100', 'quiz-translate-x-0');
    });

    await animationPromise;
    console.log('мы тут после промиса')

    this._updateButtons();
  }

  async _animateStepOut(direction) {
    const currentFieldset = this.container.querySelector('fieldset');
    if (!currentFieldset) return;

    const classesToRemove = ['quiz-opacity-100', 'quiz-translate-x-0'];
    const classesToAdd = ['quiz-opacity-0',
      direction === 'forward' ? '-quiz-translate-x-4' : 'quiz-translate-x-4'];

    const animationPromise = this._waitForTransitionEnd(currentFieldset);
    currentFieldset.classList.remove(...classesToRemove);
    currentFieldset.classList.add(...classesToAdd);

    await animationPromise;
  }

  // супер фикс после добавления классов сообщить об этом браузеру
  _forceReflow(element) {
    void element.offsetHeight;
  }

  async _waitForTransitionEnd(element) {
    return new Promise((resolve) => {
      // Обработчик для успешного завершения
      const handleTransitionEnd = (e) => {
        if (e.target !== element) return;
        cleanup();
        resolve();
      };

      // Фолбэк по таймауту
      const timeoutId = setTimeout(() => {
        console.warn('Transition fallback triggered');
        cleanup();
        resolve();
      }, 1500); // Чуть больше длительности анимации

      // Функция очистки
      const cleanup = () => {
        element.removeEventListener('transitionend', handleTransitionEnd);
        clearTimeout(timeoutId);
      };

      // Вешаем оба обработчика
      element.addEventListener('transitionend', handleTransitionEnd);
    });
  }

  async loadSteps(stepsUrl, transitionsUrl, mapper) {
    if (this.state.steps.length) {
      return;
    }
    try {
      console.log('loadSteps.....');
      const [stepsRes, transitionsRes] = await Promise.all([
        fetch(stepsUrl),
        fetch(transitionsUrl)
      ]);

      const [stepsData, transitionsData] = await Promise.all([
        stepsRes.json(),
        transitionsRes.json()
      ]);

      this.state.steps = mapper ? mapper(stepsData) : stepsData;
      this.state.transitions = transitionsData;

      // Начинаем с первого шага
      this.state.currentStepId = this.state.steps[0]?.textId || null;
      this._updateVisitedSteps(this.state.currentStepId, null);
      this._updateButtons();
      this._preloader.hidden = true;
      this._initButtons();
      this._renderCurrentStep();
    } catch (error) {
      console.error('Ошибка загрузки:', error);
      this.showErrorMessage();
    }
  }

  _updateVisitedSteps(stepId, fromTransitionId) {
    if (!stepId) {
      console.error('Не передан stepId');
      return;
    }

    // Инициализируем шаг если его нет
    if (!this.state.visitedSteps[stepId]) {
      this.state.visitedSteps[stepId] = { answers: {} };
    }

    // Обновляем переход
    this.state.visitedSteps[stepId].fromTransitionId = fromTransitionId;

    // Обновляем историю пути
    this._updatePathHistory(stepId);
  }

  _updatePathHistory(stepId) {
    const currentIndex = this.state.path.indexOf(stepId);
    console.log('this.path', this.state.path);
    if (currentIndex === -1) {
      // Новый шаг
      this.state.path.push(stepId);
    } else if (currentIndex < this.state.path.length - 1) {
      // Возврат - обрезаем историю
      this.state.path = this.state.path.slice(0, currentIndex + 1);
    }
    console.log('this.path updated', this.state.path);
  }

  _restoreStepAnswers(stepId) {
    const savedAnswers = this.state.visitedSteps[stepId]?.answers || {};
    // Для каждого поля в
    const fields = this.container.querySelectorAll('input, select, textarea');

    const actualFieldNamesForStep = Array.from(fields).map(i=> i.name);

    const newSavedAnswersForSter =
      Object.keys(savedAnswers).filter(i=> actualFieldNamesForStep.includes(i))
        .reduce((res, curr)=> ({
          ...res,
          [curr]: savedAnswers[curr]
        }), {});
    console.log('Правильный объект шага', newSavedAnswersForSter);
    console.log('Неравильный объект шага', savedAnswers);
    if (this.state.visitedSteps[stepId]) {
      this.state.visitedSteps[stepId].answers = newSavedAnswersForSter; /////// ОСНОВНОЕ ОБНОВЛЕНИЕ ЕСЛИ РЕШИЛ ВЕРНУТЬСЯ И ИЗМЕНИТЬ ТЕ ПОЛЯ, НА КОТОРЫЕ ССЫЛАЮТСЯ CONDITIONS ДАННОГО ШАГА
    }
    // _restoreStepAnswers

    // здесь мы имеем поля, которые отрендерены с учетом условий conditions
    // и объект this.state.visitedSteps[stepId]?.answers откуда надо отсечь ключики, имен которых нет в newSavedAnswersForSter= Object.keys(savedAnswers).map(i=>); Array.from(fields).map(i=> i.name)
    fields.forEach(field => {
      // -- полная дичь
      if (field.name && savedAnswers[field.name] !== undefined) {
        switch (field.type) {
          case 'checkbox': {
            if (savedAnswers[field.name].includes(field.value)) {
              field.checked = true;
            }
            break;
          }
          case 'radio': {
            if (savedAnswers[field.name] === field.value) {
              field.checked = true;
            }
            break;
          }
          case 'text': {
            field.value = savedAnswers[field.name];
            break;
          }
          default:
            break;
        }
      }
    });
  }

  _saveCurrentStepAnswers() {
    const currentStep = this.state.steps.find(s => s.textId === this.state.currentStepId);
    if (!currentStep) return;

    const inputs = this.container.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      if (input.name) {
        //let value;
        switch (input.type) {
          //выглядит как полная дичь, но мы пробегаем по всем полям и обновлять стейт надо сразу когда находимся в поле
          case 'checkbox': {
            if (input.checked) {
              this.state.answers[input.name] = this.state.answers[input.name] ? [...this.state.answers[input.name], input.value] : [].concat(input.value); //ПОПОЛНЯЕМ ВЫБРАННЫЕ ЗНАЧЕНИЯ, однако надо заново перезаписать!!! при восстановлении оказывается что остается когда то выбранный флажок
              this.state.visitedSteps[this.state.currentStepId].answers[input.name] =  this.state.visitedSteps[this.state.currentStepId].answers[input.name] ? [...this.state.visitedSteps[this.state.currentStepId].answers[input.name], input.value] : [].concat(input.value)
            } else {
              this.state.answers[input.name] = this.state.answers[input.name] && this.state.answers[input.name].filter(i=> i!==input.value)
              this.state.visitedSteps[this.state.currentStepId].answers[input.name] =  this.state.visitedSteps[this.state.currentStepId].answers[input.name] && this.state.visitedSteps[this.state.currentStepId].answers[input.name].filter(i=> i!==input.value)
            }
            break;
          }
          case 'radio': {
            if (input.checked) {
              this.state.answers[input.name] = input.value;
              this.state.visitedSteps[this.state.currentStepId].answers[input.name] = input.value;
            }
            break;
          }
          case 'text': {
            this.state.answers[input.name] = input.value;
            this.state.visitedSteps[this.state.currentStepId].answers[input.name] = input.value;
          }
          default:
            break;
        }
      }
    });
  }

  _evaluateCondition(condition) {
    try {
      console.log('parser.parse("indexOf(language, ate({language: ["python"]})', this.parser.parse("indexOf(language, 'python') >=0").evaluate({language: ['python', 'js', 'python']}));
      return !condition || condition === 'true' || this.parser.parse(condition).evaluate(this.state.answers);
    } catch {
      return false;
    }
  }

  getAvailableTransitions() {
    return this.state.transitions.filter(t => t.from_step_textid === this.state.currentStepId && this._evaluateCondition(t.condition));
  }

  nextStep() {
    this._saveCurrentStepAnswers();
    console.log(this.state.answers);
    const transitions = this.getAvailableTransitions();
    console.log('getAvailableTransitions смотрим после того как сохранили данные формы', this.getAvailableTransitions());
    console.log('state', this.state);
    if (transitions.length === 0) return false;
    if (!this.validator.checkStepValidation())  return;

    // Выбираем первый подходящий переход (можно добавить логику выбора)
    const nextTransition = transitions[0];
    let backUpTextId =  this.state.currentStepId;
    console.log('backUpTextId', backUpTextId);
    this.state.currentStepId = nextTransition.to_step_textid;
    this._renderCurrentStep('forward');
    //this._updateVisitedSteps(this.state.currentStepId, nextTransition.from_step_textid); // КОСЯК вроде решил Нет, при переходе назад с шага EXPIRIENCЕ возвращаемся к LANGUAGE, хотя должны были бы вернуться к TS!!!
    this._updateVisitedSteps(this.state.currentStepId, backUpTextId);


   // this._restoreStepAnswers(this.state.currentStepId);   -- временно, так как кажись это деалается и в _renderCurrentStep
  
    this._updateButtons();
    return true;
  }

  prevStep() {
    console.log('mi tut norm');
    this._saveCurrentStepAnswers();

    // Находим переход, по которому пришли на текущий шаг
    const currentVisited = this.state.visitedSteps[this.state.currentStepId];
    console.log('mi tut norm no currentVisited', currentVisited);
    if (!currentVisited?.fromTransitionId) return false;

    const fromTransition = this.state.transitions.find(t => t.from_step_textid === currentVisited.fromTransitionId);
    console.log('fromTransition', fromTransition)
    if (!fromTransition) return false;

    this.state.currentStepId = fromTransition.from_step_textid;
    this._updatePathHistory(this.state.currentStepId);
    this._renderCurrentStep('backward');
    //this._restoreStepAnswers(this.state.currentStepId);   -- временно
    this._updateButtons();
    return true;
  }

  submitForm() {
    // Собираем только ответы из пройденной ветки
    const pathAnswers = {};
    this.state.path.forEach(stepId => {
      Object.assign(pathAnswers, this.state.visitedSteps[stepId]?.answers || {});
    });

    console.log('Отправляем данные:', pathAnswers);
    // Здесь будет логика отправки на сервер
    this._handleDataSend(pathAnswers);
  }

  _isPreFinalStep() {
      const nextSteps = this.getAvailableTransitions().map(t => t.to_step_textid);
      return nextSteps.includes('result');
  }
  
  _validateCurrentStep() {
      const currentStep = this.state.steps.find(s => s.textId === this.state.currentStepId);
      if (!currentStep?.fields) return true;

      // Проверяем обязательные поля
      if (Array.isArray(currentStep.fields)) {
          return currentStep.fields.every(field => {
              if (field.required) {
                  const value = this.state.answers[field.name];
                  return value !== undefined && value !== '' && value !== null;
              }
              return true;
          });
      }
      return true;
  }

  

  generateFieldset(stepData) {
    const stepContainer = document.createElement('fieldset');
    stepContainer.className = `quiz__step-container step-content quiz-transition-all quiz-duration-500 ease-in-out`;

    stepContainer.dataset.stepId = stepData.textId || '';

    if (stepData.title) {
      const heading = document.createElement('h3');
      heading.className = 'quiz__step-title';
      heading.textContent = stepData.title;
      stepContainer.appendChild(heading);
    }

    // Очищаем предыдущие поля валидатора
    this.validator.clear();

    if (Array.isArray(stepData.fields)) {
      stepData.fields.forEach(field => {
        if (this._evaluateCondition(field.condition)) {
          const fieldElement = this.fieldGenerator.generateField(field);
          if (fieldElement) {
            // СНАЧАЛА настраиваем валидацию, ПОТОМ добавляем в DOM
            if (field.required) {
              this._setupFieldValidation(fieldElement, field);
            }
            
            // Теперь добавляем в DOM
            stepContainer.appendChild(fieldElement);
          }
        }
      });
    } else if (stepData.fields) {
      const fieldElement = this.fieldGenerator.generateField(stepData.fields);
      if (fieldElement) {
        // СНАЧАЛА валидация
        if (stepData.fields.required) {
          this._setupFieldValidation(fieldElement, stepData.fields);
        }
        
        // ПОТОМ добавление в DOM
        stepContainer.appendChild(fieldElement);
      }
    }

    return stepContainer;
  }

  _setupFieldValidation(fieldElement, fieldConfig) {
    if (fieldElement instanceof DocumentFragment) {
        // Ищем именно input с классом text-field-input
        const inputElement = fieldElement.querySelector('.text-field-input');
        
        if (inputElement) {
            console.log('Found text input:', inputElement);
            inputElement.dataset.validators = 'required';
            this.validator.enableValidationToField(inputElement);
        } else {
            console.warn('Text input not found, searching for any input...');
            
            // Фолбэк: ищем любой input
            const anyInput = fieldElement.querySelector('input, select, textarea');
            if (anyInput) {
                anyInput.dataset.validators = 'required';
                this.validator.enableValidationToField(anyInput);
            }
        }
    } else {
        fieldElement.dataset.validators = 'required';
        this.validator.enableValidationToField(fieldElement);
    }
}

  
}
