import { QuizContext } from './context/QuizContext';
import { FieldStepValidator } from './FieldStepValidator';
import { AnimationManager } from './managers/AnimationManager';
import { DataManager } from './managers/DataManager';
import { PrevNextButtonManager } from './managers/PrevNextButtonManager';
import { RenderManager } from './managers/RenderManager';
import { StepManager } from './managers/StepManager';

export default class FieldSetGeneratorTrans {
  constructor(fieldGenerator, containerId, prevButtonId, nextButtonId, {handleDataSend}) {
    //this.container = document.getElementById(containerId);
    //this._preloader =  this.container.querySelector('.quiz-preloader');
    
    this.context = new QuizContext();

    this.fieldGenerator = fieldGenerator;
    this.buttonManager = new PrevNextButtonManager(this.context, prevButtonId, nextButtonId);
    this.validator = new FieldStepValidator(this.buttonManager.nextButton);  // Инициализация валидатора - тоже кастати передаем кнопку "Далее"

    this.buttonManager.setValidator(this.validator);

    // теперь у нас контекст
    
    this.stepManager = new StepManager(this.context);
    this.dataManager = new DataManager(this.context);
  
    this.animationManager = new AnimationManager(this.container);

    this.renderManager = new RenderManager(
      this.context,
      containerId,
      this.fieldGenerator,
      this.validator,
      this.stepManager,
      this.dataManager,
      this.animationManager,
      this.buttonManager,
    );

    this.animationManager.setContainer(this.renderManager.container);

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
      this.buttonManager.updateButtons();
      //this._preloader.hidden = true;
      this.renderManager.unsetPreloader();
      this._initButtons();
      // this._renderCurrentStep();
      this.renderManager.renderCurrentStep();
    } catch (error) {
      console.error('Ошибка загрузки:', error);
      this.renderManager.showErrorMessage();
    }
  }

  // _isPreFinalStep() перенесли в степменеджер
  // getAvailableTransitions()  перенесли в степменеджер
  // _evaluateCondition вынесли в степменеджер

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
/*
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
*/
  /* метод для  generateFieldset */
 /* _renderAllFields(stepData, container) {
    const fields = Array.isArray(stepData.fields) ? stepData.fields : [stepData.fields];
    
    fields.forEach(field => {
      if (this.stepManager._evaluateCondition(field.condition)) {
        const fieldElement = this.fieldGenerator.generateField(field);
        if (fieldElement) {
          if (field.required) {
            this.validator.setupFieldValidation(fieldElement, field);
          }
          container.appendChild(fieldElement);
        }
      }
    });
  }*/

  /* ------------------------------------------------ */
/*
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
    const fieldset = this.generateFieldset(stepData);  // ОСНОВНОЕ СОЗДАНИЕ ШАГА generateFieldset
    this.container.appendChild(fieldset);              // И ДОБАВЛЕНИЕ ЕГО В ФИЛДСЕТ
    this.dataManager.restoreStepAnswers(stepData.textId, this.container);

    // 3. Анимируем появление нового шага
    await this.animationManager.animateStepIn(direction, fieldset);

    this.buttonManager.updateButtons();
  }
*/
  nextStep() {
    return this.stepManager.nextStep(
      this.validator,
      () => this.dataManager.saveCurrentStepAnswers(this.renderManager.container),           // saveAnswersCallback
      //(direction) => this._renderCurrentStep(direction), // renderCallback  
      (direction) => this.renderManager.renderCurrentStep(direction), // renderCallback  
      () => this.buttonManager.updateButtons()                     // updateButtonsCallback
    );
  }

  prevStep() {
    return this.stepManager.prevStep(
      () => this.dataManager.saveCurrentStepAnswers(this.renderManager.container),           // saveAnswersCallback
      (direction) => this.renderManager.renderCurrentStep(direction), // renderCallback  
      () => this.buttonManager.updateButtons()                     // updateButtonsCallback
    );
  }
}
