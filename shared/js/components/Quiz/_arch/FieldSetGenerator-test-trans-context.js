import { Parser } from 'expr-eval';
import { FieldStepValidator } from './FieldStepValidator';
import { AnimationManager } from './managers/AnimationManager';
import { PrevNextButtonManager } from './managers/PrevNextButtonManager';
import { QuizContext } from './context/QuizContext'; // ✅ Добавляем импорт

export default class FieldSetGeneratorTrans {
  constructor(fieldGenerator, containerId, prevButtonId, nextButtonId, {handleDataSend}) {
    this.container = document.getElementById(containerId);
    this._preloader = this.container.querySelector('.quiz-preloader');

    this.fieldGenerator = fieldGenerator;
    
    // ✅ Заменяем локальный state на QuizContext
    this.context = new QuizContext();
    
    this.buttonManager = new PrevNextButtonManager(prevButtonId, nextButtonId);
    this.animationManager = new AnimationManager(this.container);
    this.validator = new FieldStepValidator(this.buttonManager.nextButton);

    this.parser = new Parser();
    this.parser.functions.indexOf = (arr, value) => {
      if (!Array.isArray(arr)) return -1;
      return arr.indexOf(value);
    };

    // ❌ УДАЛЯЕМ локальный state
    // this.state = { ... };

    if (handleDataSend) {
      this._handleDataSend = handleDataSend;
    } else {
      this._handleDataSend = (data) => { return; };
    }
  }

  async loadSteps(stepsUrl, transitionsUrl, mapper) {
    // ✅ Используем context.getState() вместо this.state
    if (this.context.getState().steps.length) {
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

      // ✅ Обновляем состояние через context
      this.context.setState({
        steps: mapper ? mapper(stepsData) : stepsData,
        transitions: transitionsData,
        currentStepId: stepsData[0]?.textId || null
      });

      this._updateVisitedSteps(this.context.getState().currentStepId, null);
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
    // ✅ Получаем state из context
    const state = this.context.getState();
    const nextSteps = this.getAvailableTransitions().map(t => t.to_step_textid);
    return nextSteps.includes('result');
  }

  _evaluateCondition(condition) {
    try {
      // ✅ Получаем answers из context
      const { answers } = this.context.getState();
      return !condition || condition === 'true' || this.parser.parse(condition).evaluate(answers);
    } catch {
      return false;
    }
  }

  getAvailableTransitions() {
    // ✅ Получаем state из context
    const { transitions, currentStepId } = this.context.getState();
    return transitions.filter(t => 
      t.from_step_textid === currentStepId && 
      this._evaluateCondition(t.condition)
    );
  }

  submitForm() {
    // ✅ Получаем state из context
    const { path, visitedSteps } = this.context.getState();
    const pathAnswers = {};
    
    path.forEach(stepId => {
      Object.assign(pathAnswers, visitedSteps[stepId]?.answers || {});
    });

    console.log('Отправляем данные:', pathAnswers); 
    this._handleDataSend(pathAnswers);
  }

  _initButtons() {
    this.buttonManager.initButtons(
      () => this.prevStep(),
      (action) => {
        if (action === 'submit') {
          this.submitForm();
        } else {
          this.nextStep();
        }
      }
    );
  }

  _updateButtons() {
    // ✅ Передаем state из context
    const state = this.context.getState();
    this.buttonManager.updateButtons(state, state.transitions, this.validator);
  }

  // ... остальные методы остаются похожими, но используют this.context.getState()

  async _renderCurrentStep(direction = 'forward') {
    // ✅ Получаем state из context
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

    // Остальная логика остается той же, но использует context.getState()
    if (this.container.querySelector('fieldset')) {
      await this.animationManager.animateStepOut(direction);
      this.container.innerHTML = '';
    }

    const fieldset = this.generateFieldset(stepData);
    this.container.appendChild(fieldset);
    this._restoreStepAnswers(stepData.textId);
    await this.animationManager.animateStepIn(direction, fieldset);
    this._updateButtons();
  }

  _updateVisitedSteps(stepId, fromTransitionId) {
    if (!stepId) return;

    // ✅ Получаем и обновляем state через context
    const state = this.context.getState();
    const visitedSteps = { ...state.visitedSteps };
    
    if (!visitedSteps[stepId]) {
      visitedSteps[stepId] = { answers: {} };
    }

    visitedSteps[stepId].fromTransitionId = fromTransitionId;

    this.context.setState({
      visitedSteps,
      path: this._updatePathHistory(stepId, state.path) // Обновляем path тоже
    });
  }

  _updatePathHistory(stepId, currentPath) {
    const currentIndex = currentPath.indexOf(stepId);
    console.log('this.path', currentPath);
    
    if (currentIndex === -1) {
      return [...currentPath, stepId];
    } else if (currentIndex < currentPath.length - 1) {
      return currentPath.slice(0, currentIndex + 1);
    }
    
    return currentPath;
  }

  _restoreStepAnswers(stepId) {
    // ✅ Получаем state из context
    const state = this.context.getState();
    const savedAnswers = state.visitedSteps[stepId]?.answers || {};
    
    // ... остальная логика восстановления ответов
    const fields = this.container.querySelectorAll('input, select, textarea');
    const actualFieldNamesForStep = Array.from(fields).map(i => i.name);

    const newSavedAnswersForStep = Object.keys(savedAnswers)
      .filter(i => actualFieldNamesForStep.includes(i))
      .reduce((res, curr) => ({
        ...res,
        [curr]: savedAnswers[curr]
      }), {});

    // ✅ Обновляем visitedSteps через context
    if (state.visitedSteps[stepId]) {
      const updatedVisitedSteps = {
        ...state.visitedSteps,
        [stepId]: {
          ...state.visitedSteps[stepId],
          answers: newSavedAnswersForStep
        }
      };
      
      this.context.setState({ visitedSteps: updatedVisitedSteps });
    }

    // ... логика восстановления значений полей
    fields.forEach(field => {
      if (field.name && savedAnswers[field.name] !== undefined) {
        // ... switch логика
      }
    });
  }

  _saveCurrentStepAnswers() {
    // ✅ Получаем state из context
    const state = this.context.getState();
    const currentStep = state.steps.find(s => s.textId === state.currentStepId);
    if (!currentStep) return;

    const inputs = this.container.querySelectorAll('input, select, textarea');
    let updatedAnswers = { ...state.answers };
    let updatedVisitedSteps = { ...state.visitedSteps };

    inputs.forEach(input => {
      if (input.name) {
        // ... switch логика обновления answers и visitedSteps
      }
    });

    // ✅ Сохраняем обновленные данные через context
    this.context.setState({
      answers: updatedAnswers,
      visitedSteps: updatedVisitedSteps
    });
  }

  nextStep() {
    this._saveCurrentStepAnswers();
    const transitions = this.getAvailableTransitions();

    if (transitions.length === 0) return false;
    if (!this.validator.checkStepValidation()) return;

    const nextTransition = transitions[0];
    const currentState = this.context.getState();
    
    let backUpTextId = currentState.currentStepId;
    
    // ✅ Обновляем текущий шаг через context
    this.context.setState({
      currentStepId: nextTransition.to_step_textid
    });

    this._renderCurrentStep('forward');
    this._updateVisitedSteps(nextTransition.to_step_textid, backUpTextId);
    this._updateButtons();
    return true;
  }

  prevStep() {
    this._saveCurrentStepAnswers();
    
    const state = this.context.getState();
    const currentVisited = state.visitedSteps[state.currentStepId];
    
    if (!currentVisited?.fromTransitionId) return false;

    const fromTransition = state.transitions.find(
      t => t.from_step_textid === currentVisited.fromTransitionId
    );
    
    if (!fromTransition) return false;

    // ✅ Обновляем через context
    this.context.setState({
      currentStepId: fromTransition.from_step_textid,
      path: this._updatePathHistory(fromTransition.from_step_textid, state.path)
    });

    this._renderCurrentStep('backward');
    this._updateButtons();
    return true;
  }
}