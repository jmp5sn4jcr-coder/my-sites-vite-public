// managers/RenderManager.js
export class RenderManager {
    constructor(context, containerId, fieldGenerator, validator, stepManager, dataManager, animationManager, buttonManager) {
      this.context = context;

      this.container = document.getElementById(containerId);
      this._preloader =  this.container.querySelector('.quiz-preloader');

      this.fieldGenerator = fieldGenerator;
      this.validator = validator;
      this.stepManager = stepManager;
      this.dataManager = dataManager;
      this.animationManager = animationManager;
      this.buttonManager = buttonManager;
    }
  
    unsetPreloader() {
        this._preloader.hidden = true;
    }

    async renderCurrentStep(direction = 'forward') {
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
      const fieldset = this.generateFieldset(stepData);
      this.container.appendChild(fieldset);
      this.dataManager.restoreStepAnswers(stepData.textId, this.container);
  
      // 3. Анимируем появление нового шага
      await this.animationManager.animateStepIn(direction, fieldset);

      this.buttonManager.updateButtons();
    }
  
    generateFieldset(stepData) {
      const stepContainer = this.fieldGenerator.createStepContainer(stepData);
      this.validator.clear();
      this._renderAllFields(stepData, stepContainer);
      return stepContainer;
    }
  
    _renderAllFields(stepData, container) {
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
    }
  
    showErrorMessage(message = 'Произошла ошибка при загрузке формы. Пожалуйста, попробуйте позже.') {
      this.container.innerHTML = '';
      const errorField = this.fieldGenerator.generateField({
        type: 'info',
        text: message
      });
      this.container.appendChild(errorField);
      this.buttonManager.hideButtons();
    }
  }