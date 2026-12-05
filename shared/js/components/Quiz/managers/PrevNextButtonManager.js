// PrevNextButtonManager.js
export class PrevNextButtonManager {
    constructor(context, prevButtonId, nextButtonId) {
      this._prevButton = document.getElementById(prevButtonId);
      this._nextButton = document.getElementById(nextButtonId);
      
      // Изначально скрываем кнопки
      this._prevButton.hidden = true;
      this._nextButton.hidden = true;
      this.context = context;
      
    }
    
    setValidator(validator) {
      this.validator = validator;
    }
    initButtons(onPrevClick, onNextClick) {
      this._prevButton.hidden = false;
      this._nextButton.hidden = false;
  
      this._prevButton.addEventListener('click', () => {
        if (!this._prevButton.disabled) {
          onPrevClick();
        }
      });
  
      this._nextButton.addEventListener('click', () => {
        if (this._nextButton.disabled) return;
  
        if (this._nextButton.type === 'submit') {
          // Если кнопка в режиме submit, вызываем колбэк отправки
          onNextClick('submit');
        } else {
          // Обычный переход
          onNextClick('next');
        }
      });
    }
  
    updateButtons() {
      const state = this.context.getState();
      const { currentStepId, path, transitions } = state;
     
      // Управление кнопкой "Назад"
      const hasBackTransition = transitions.some(
        t => t.to_step_textid === currentStepId && path.includes(t.from_step_textid)
      );
  
      this._prevButton.style.display = hasBackTransition ? 'block' : 'none';
      this._prevButton.disabled = !hasBackTransition;
  
      // Управление кнопкой "Далее"
      const availableTransitions = this._getAvailableTransitions(state, transitions);
      const isFinalStep = currentStepId === 'result';
  
      this._updateNextButtonAppearance(isFinalStep);
      this._updateNextButtonState(currentStepId, availableTransitions, isFinalStep);
    }
  
    _getAvailableTransitions(state, transitions) {
      return transitions.filter(t => 
        t.from_step_textid === state.currentStepId && 
        this._evaluateCondition(t.condition, state.answers)
      );
    }
  
    _evaluateCondition(condition, answers) {
      // Это временно - потом вынесем в отдельный парсер менеджер
      if (!condition || condition === 'true') return true;
      // TODO: Вынести парсер в отдельный менеджер
      return true;
    }
  
    _updateNextButtonAppearance(isFinalStep) {
      if (isFinalStep) {
        this._nextButton.textContent = 'Отправить';
        this._nextButton.type = 'submit';
        this._nextButton.classList.add('submit-btn');
      } else {
        this._nextButton.textContent = 'Далее';
        this._nextButton.type = 'button';
        this._nextButton.classList.remove('submit-btn');
      }
    }
  
    _updateNextButtonState(currentStepId, availableTransitions, isFinalStep) {
      // Базовое состояние
      this._nextButton.disabled = !isFinalStep && availableTransitions.length === 0;
      
      // Специальные случаи:
      if (currentStepId === 'start') {
        this._nextButton.disabled = false;
      }
  
      // Если это последний шаг перед финалом, проверяем валидацию
      if (this._isPreFinalStep(availableTransitions)) {
        this.validator?.checkStepValidation();
      }
    }
  
    _isPreFinalStep(availableTransitions) {
      return availableTransitions.some(t => t.to_step_textid === 'result');
    }
  
    hideButtons() {
      this._prevButton.style.display = 'none';
      this._nextButton.style.display = 'none';
    }
  
    // Геттеры для доступа к кнопкам извне (если нужно)
    get nextButton() {
      return this._nextButton;
    }
  
    get prevButton() {
      return this._prevButton;
    }
  }