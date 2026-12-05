import { Parser } from 'expr-eval';
import { QuizContext } from './context/QuizContext';
import { FieldStepValidator } from './FieldStepValidator';
import { AnimationManager } from './managers/AnimationManager';
import { PrevNextButtonManager } from './managers/PrevNextButtonManager';
import { StepManager } from './managers/StepManager';

export default class FieldSetGeneratorTrans {
  constructor(fieldGenerator, containerId, prevButtonId, nextButtonId, {handleDataSend}) {
    this.container = document.getElementById(containerId);
    this._preloader =  this.container.querySelector('.quiz-preloader');

    this.fieldGenerator = fieldGenerator;
    this.buttonManager = new PrevNextButtonManager(prevButtonId, nextButtonId);
    this.animationManager = new AnimationManager(this.container);
    // Инициализация валидатора - тоже кастати передаем кнопку "Далее"
    this.validator = new FieldStepValidator(this.buttonManager.nextButton);

    // теперь у нас контекст
    this.context = new QuizContext();
    this.stepManager = new StepManager(this.context);

    this.parser = new Parser();
    this.parser.functions.indexOf = (arr, value) => {
      if (!Array.isArray(arr)) return -1;
      return arr.indexOf(value);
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

    const state = this.context.getState();
    console.log('мы в loadSteps и state=', state)
    if (state.steps.length) {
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

      ///this.state.steps = mapper ? mapper(stepsData) : stepsData;
      //this.state.transitions = transitionsData;
      //this.state.currentStepId = this.state.steps[0]?.textId || null; // Начинаем с первого шага
      const steps = mapper ? mapper(stepsData) : stepsData
      this.context.setState({
        steps: steps,
        transitions: transitionsData,
        currentStepId: steps[0]?.textId || null
      });
      console.log('мы в loadSteps и state.currentStepId=', state.currentStepId)
      //this._updateVisitedSteps(this.context.getState().currentStepId, null);
      this.stepManager._updateVisitedSteps(this.context.getState().currentStepId, null);
      this._updateButtons();
      this._preloader.hidden = true;
      this._initButtons();
      this._renderCurrentStep();
    } catch (error) {
      console.error('Ошибка загрузки:', error);
      this.showErrorMessage();
    }
  }

  // _isPreFinalStep() перенесли в степменеджер
  // getAvailableTransitions()  перенесли в степменеджер

  _evaluateCondition(condition) { // задублировали в степменеджере
    try {
      console.log('parser.parse("indexOf(language, ate({language: ["python"]})', this.parser.parse("indexOf(language, 'python') >=0").evaluate({language: ['python', 'js', 'python']}));
      const { answers } = this.context.getState();
      return !condition || condition === 'true' || this.parser.parse(condition).evaluate(answers); // this.state. answers держим только для этого
    } catch {
      return false;
    }
  }

  submitForm() {
    // Собираем только ответы из пройденной ветки
    const { path, visitedSteps } = this.context.getState();
    const pathAnswers = {};
    path.forEach(stepId => {
      Object.assign(pathAnswers, visitedSteps[stepId]?.answers || {});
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
    const state = this.context.getState();
    this.buttonManager.updateButtons(state, state.transitions, this.validator);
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

    const { steps, currentStepId } = this.context.getState();

    if (steps.length === 0 || !currentStepId) {
      this.showErrorMessage('Шаги опроса не загружены');
      return;
    }

    const stepData = steps.find(step => step.textId === currentStepId);
    if (!stepData) {
      this.showErrorMessage(`Шаг ${currentStepId} не найден`);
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




  _restoreStepAnswers(stepId) {
    const state = this.context.getState();
    const savedAnswers = state.visitedSteps[stepId]?.answers || {};
    // Для каждого поля в
    const fields = this.container.querySelectorAll('input, select, textarea');
    const actualFieldNamesForStep = Array.from(fields).map(i=> i.name);

    const newSavedAnswersForStep = Object.keys(savedAnswers)
      .filter(i=> actualFieldNamesForStep.includes(i))
      .reduce((res, curr)=> ({
        ...res,
        [curr]: savedAnswers[curr]
      }), {});

    console.log('Правильный объект шага', newSavedAnswersForStep);
    console.log('Неравильный объект шага', savedAnswers);
    if (state.visitedSteps[stepId]) {
      // updatedVisitedSteps[stepId].answers = newSavedAnswersForSter; /////// ОСНОВНОЕ ОБНОВЛЕНИЕ ЕСЛИ РЕШИЛ ВЕРНУТЬСЯ И ИЗМЕНИТЬ ТЕ ПОЛЯ, НА КОТОРЫЕ ССЫЛАЮТСЯ CONDITIONS ДАННОГО ШАГА
      const updatedVisitedSteps = {
        ...state.visitedSteps,
        [stepId]: {
          ...state.visitedSteps[stepId],
          answers: newSavedAnswersForStep
        }
      };
      
      this.context.setState({ visitedSteps: updatedVisitedSteps });
    }

    // здесь мы имеем поля, которые отрендерены с учетом условий conditions
    // и объект updatedVisitedSteps[stepId]?.answers откуда надо отсечь ключики, имен которых нет в newSavedAnswersForSter= Object.keys(savedAnswers).map(i=>); Array.from(fields).map(i=> i.name)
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
    const state = this.context.getState();
    const currentStep = state.steps.find(s => s.textId === state.currentStepId);
    if (!currentStep) return;

    const inputs = this.container.querySelectorAll('input, select, textarea');
    let updatedAnswers = { ...state.answers };
    let updatedVisitedSteps = { ...state.visitedSteps };

    inputs.forEach(input => {
      if (input.name) {
        //let value;
        switch (input.type) {
          //выглядит как полная дичь, но мы пробегаем по всем полям и обновлять стейт надо сразу когда находимся в поле
          case 'checkbox': {
            if (input.checked) {
              console.log('we are in _saveCurrentStepAnswers checked and updatedVisitedSteps=', updatedVisitedSteps[state.currentStepId])
              updatedAnswers[input.name] = updatedAnswers[input.name] ? [...updatedAnswers[input.name], input.value] : [].concat(input.value); //ПОПОЛНЯЕМ ВЫБРАННЫЕ ЗНАЧЕНИЯ, однако надо заново перезаписать!!! при восстановлении оказывается что остается когда то выбранный флажок
              updatedVisitedSteps[state.currentStepId].answers[input.name] =  updatedVisitedSteps[state.currentStepId].answers[input.name] ? [...updatedVisitedSteps[state.currentStepId].answers[input.name], input.value] : [].concat(input.value)
            } else {
              console.log('we are in _saveCurrentStepAnswers not checked and state.currentStepId=', state.currentStepId)
              updatedAnswers[input.name] = updatedAnswers[input.name] && updatedAnswers[input.name].filter(i=> i!==input.value)
              updatedVisitedSteps[state.currentStepId].answers[input.name] =  updatedVisitedSteps[state.currentStepId].answers[input.name] && updatedVisitedSteps[state.currentStepId].answers[input.name].filter(i=> i!==input.value)
            }
            break;
          }
          case 'radio': {
            if (input.checked) {
              updatedAnswers[input.name] = input.value;
              updatedVisitedSteps[state.currentStepId].answers[input.name] = input.value;
            }
            break;
          }
          case 'text': {
            updatedAnswers[input.name] = input.value;
            updatedVisitedSteps[state.currentStepId].answers[input.name] = input.value;
          }
          default:
            break;
        }
      }
    });

    this.context.setState({
      answers: updatedAnswers,
      visitedSteps: updatedVisitedSteps
    });
  }

  nextStep() {
    const currentState = this.context.getState();
    
    // 1. Сохраняем ответы ТЕКУЩЕГО шага
    this._saveCurrentStepAnswers();
    
    const transitions = this.getAvailableTransitions();
    if (transitions.length === 0) return false;
    if (!this.validator.checkStepValidation()) return;
    
    const nextTransition = transitions[0];
    let backUpTextId = currentState.currentStepId;

    // 2. Переходим на НОВЫЙ шаг
    this.context.setState({
        currentStepId: nextTransition.to_step_textid
    });
    
    // 3. Рендерим новый шаг
    this._renderCurrentStep('forward');
    
    // 4. Обновляем visitedSteps для НОВОГО шага, указывая откуда пришли
    this._updateVisitedSteps(nextTransition.to_step_textid, backUpTextId);

    this._updateButtons();
    return true;
}

  prevStep() {
    this._saveCurrentStepAnswers();
    const state = this.context.getState();

    const currentVisited = state.visitedSteps[state.currentStepId]; // Находим переход, по которому пришли на текущий шаг
    if (!currentVisited?.fromTransitionId) return false;
    
    const fromTransition = state.transitions.find(t => t.from_step_textid === currentVisited.fromTransitionId);
    if (!fromTransition) return false;

 
    this.context.setState({
      currentStepId: fromTransition.from_step_textid,
      path: this._updatePathHistory(fromTransition.from_step_textid, state.path)
    });

    this._renderCurrentStep('backward'); //рендерим текущий шаг слева направо
    this._updateButtons();
    return true;
  }
}
