import { QuizContext } from './context/QuizContext';
import { FieldStepValidator } from './FieldStepValidator';
import { AnimationManager } from './managers/AnimationManager';
import { DataManager } from './managers/DataManager';
import { PrevNextButtonManager } from './managers/PrevNextButtonManager';
import { RenderManager } from './managers/RenderManager';
import { StepManager } from './managers/StepManager';

export default class FieldSetGeneratorTrans {
  constructor(fieldGenerator, containerId, prevButtonId, nextButtonId, {handleDataSend}) { 
    this.context = new QuizContext();

    this.fieldGenerator = fieldGenerator;

    this.buttonManager = new PrevNextButtonManager(this.context, prevButtonId, nextButtonId);
    this.validator = new FieldStepValidator(this.buttonManager.nextButton);  // Инициализация валидатора - тоже кастати передаем кнопку "Далее"
    this.buttonManager.setValidator(this.validator);
    
    this.stepManager = new StepManager(this.context, this.validator);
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
      
      this.stepManager._updateVisitedSteps(this.context.getState().currentStepId, null);         //this._updateVisitedSteps(this.context.getState().currentStepId, null);
      this.buttonManager.updateButtons();
      this.renderManager.unsetPreloader();  //this._preloader.hidden = true;
      this._initButtons();
      this.renderManager.renderCurrentStep();  // this._renderCurrentStep();
    } catch (error) {
      console.error('Ошибка загрузки:', error);
      this.renderManager.showErrorMessage();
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

  nextStep() {
    return this.stepManager.nextStep(
      () => this.dataManager.saveCurrentStepAnswers(this.renderManager.container),  // saveAnswersCallback
      (direction) => this.renderManager.renderCurrentStep(direction), // renderCallback  
      () => this.buttonManager.updateButtons()                        // updateButtonsCallback
    );
  }

  prevStep() {
    return this.stepManager.prevStep(
      () => this.dataManager.saveCurrentStepAnswers(this.renderManager.container),    // saveAnswersCallback
      (direction) => this.renderManager.renderCurrentStep(direction), // renderCallback  
      () => this.buttonManager.updateButtons()                     // updateButtonsCallback
    );
  }
}
