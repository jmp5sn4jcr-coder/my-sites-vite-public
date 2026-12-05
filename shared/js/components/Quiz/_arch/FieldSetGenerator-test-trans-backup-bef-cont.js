import { Parser } from 'expr-eval';
import { FieldStepValidator } from './FieldStepValidator';
import { AnimationManager } from './managers/AnimationManager';
import { PrevNextButtonManager } from './managers/PrevNextButtonManager';

export default class FieldSetGeneratorTrans {
  constructor(fieldGenerator, containerId, prevButtonId, nextButtonId, {handleDataSend}) {
    this.container = document.getElementById(containerId);
    this._preloader =  this.container.querySelector('.quiz-preloader');

    this.fieldGenerator = fieldGenerator;
    this.buttonManager = new PrevNextButtonManager(prevButtonId, nextButtonId);
    this.animationManager = new AnimationManager(this.container);
    // Инициализация валидатора - тоже кастати передаем кнопку "Далее"
    this.validator = new FieldStepValidator(this.buttonManager.nextButton);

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

    if (handleDataSend) {
      this._handleDataSend = handleDataSend;
    } else {
      this._handleDataSend = (data)=> {
        return;
      }
    }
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

  _isPreFinalStep() {
    const nextSteps = this.getAvailableTransitions().map(t => t.to_step_textid);
    return nextSteps.includes('result');
  }

  _evaluateCondition(condition) {
    try {
      console.log('parser.parse("indexOf(language, ate({language: ["python"]})', this.parser.parse("indexOf(language, 'python') >=0").evaluate({language: ['python', 'js', 'python']}));
      return !condition || condition === 'true' || this.parser.parse(condition).evaluate(this.state.answers); // this.state.answers держим только для этого
    } catch {
      return false;
    }
  }

  getAvailableTransitions() {
    return this.state.transitions.filter(t => t.from_step_textid === this.state.currentStepId && this._evaluateCondition(t.condition));
  }

  submitForm() {
    // Собираем только ответы из пройденной ветки
    const pathAnswers = {};
    this.state.path.forEach(stepId => {
      Object.assign(pathAnswers, this.state.visitedSteps[stepId]?.answers || {});
    });

    console.log('Отправляем данные:', pathAnswers); 
    this._handleDataSend(pathAnswers); // Здесь логика отправки на сервер
  }

  _initButtons() {
    // Инициализируем кнопки через менеджер
    this.buttonManager.initButtons(
      () => this.prevStep(),      // onPrevClick
      (action) => {               // onNextClick
        if (action === 'submit') {
          this.submitForm();
        } else {
          this.nextStep();
        }
      }
    );
  }

  _updateButtons() {
    this.buttonManager.updateButtons(this.state, this.state.transitions, this.validator);
  }

  showErrorMessage() {
    this.container.innerHTML = '';
    const errorField = this.fieldGenerator.generateField({
      type: 'info',
      text: 'Произошла ошибка при загрузке формы. Пожалуйста, попробуйте позже.'
    });
    this.container.appendChild(errorField);
    // относится к кнопкам
    this.buttonManager.hideButtons();
  }

  /* метод для  generateFieldset */
  _renderAllFields(stepData, container) {
    const fields = Array.isArray(stepData.fields) ? stepData.fields : [stepData.fields];
    
    fields.forEach(field => {
      if (this._evaluateCondition(field.condition)) {
        const fieldElement = this.fieldGenerator.generateField(field);
        if (fieldElement) {
          if (field.required) {
            this.validator.setupFieldValidation(fieldElement, field);
          }
          container.appendChild(fieldElement);
        }
      }
    });
  }
  /* ------------------------------------------------ */

  generateFieldset(stepData) {
    const stepContainer = this.fieldGenerator.createStepContainer(stepData);
    this.validator.clear();
    this._renderAllFields(stepData, stepContainer);
    return stepContainer;
  }

  async _renderCurrentStep(direction = 'forward') {
    if (this.state.steps.length === 0 || !this.state.currentStepId) {
      this.showErrorMessage('Шаги опроса не загружены');
      return;
    }

    const stepData = this.state.steps.find(step => step.textId === this.state.currentStepId);
    if (!stepData) {
      this.showErrorMessage(`Шаг ${this.state.currentStepId} не найден`);
      return;
    }

    // 1. Анимируем уход текущего шага
    if (this.container.querySelector('fieldset')) {
      await this.animationManager.animateStepOut(direction);
      this.container.innerHTML = '';
    }

    // 2. Рендерим новый шаг и восстанавливаем ответы
    const fieldset = this.generateFieldset(stepData);  // ОСНОВНОЕ СОЗДАНИЕ ШАГА
    this.container.appendChild(fieldset);              // И ДОБАВЛЕНИЕ ЕГО В ФИЛДСЕТ
    this._restoreStepAnswers(stepData.textId);

    // 3. Анимируем появление нового шага
    await this.animationManager.animateStepIn(direction, fieldset);

    this._updateButtons();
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

  //массив id путей, которые мы просто держим в стеке 
  //stepId - "обновить путь" до stepId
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

  nextStep() {
    this._saveCurrentStepAnswers();
    const transitions = this.getAvailableTransitions();

    if (transitions.length === 0) return false;
    if (!this.validator.checkStepValidation())  return;
    
    const nextTransition = transitions[0]; // Выбираем первый подходящий переход (можно добавить логику выбора)

    let backUpTextId =  this.state.currentStepId;
    this.state.currentStepId = nextTransition.to_step_textid;
    this._renderCurrentStep('forward'); //рендерим текущий шаг справа налево
    this._updateVisitedSteps(this.state.currentStepId, backUpTextId); // помечаем переход  с backUpTextId на текущий шаг
    this._updateButtons();
    return true;
  }

  prevStep() {
    this._saveCurrentStepAnswers();
    
    const currentVisited = this.state.visitedSteps[this.state.currentStepId]; // Находим переход, по которому пришли на текущий шаг
    if (!currentVisited?.fromTransitionId) return false;

    const fromTransition = this.state.transitions.find(t => t.from_step_textid === currentVisited.fromTransitionId);
    if (!fromTransition) return false;

    this.state.currentStepId = fromTransition.from_step_textid;
    this._updatePathHistory(this.state.currentStepId);

    this._renderCurrentStep('backward'); //рендерим текущий шаг слева направо
    this._updateButtons();
    return true;
  }
}
