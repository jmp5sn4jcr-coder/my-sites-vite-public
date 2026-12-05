import { Parser } from 'expr-eval';

// managers/StepManager.js
export class StepManager {
    constructor(context, validator) {
        this.context = context;
        this.validator = validator;

        this.parser = new Parser();
        this.parser.functions.indexOf = (arr, value) => {
        if (!Array.isArray(arr)) return -1;
        return arr.indexOf(value);
        };
    }
  
    nextStep(saveAnswersCallback, renderCallback, updateButtonsCallback) {
      const currentState = this.context.getState();
      saveAnswersCallback();
      
      const transitions = this.getAvailableTransitions();
      if (transitions.length === 0) return false;
      if (!this.validator.checkStepValidation()) return;
      
      const nextTransition = transitions[0];
      const previousStepId = currentState.currentStepId;
  
      this.context.setState({
        currentStepId: nextTransition.to_step_textid
      });
      
      renderCallback('forward');
      this._updateVisitedSteps(nextTransition.to_step_textid, previousStepId);
      updateButtonsCallback();
      return true;
    }
  
    prevStep(saveAnswersCallback, renderCallback, updateButtonsCallback) {
      saveAnswersCallback();
      const state = this.context.getState();
  
      const currentVisited = state.visitedSteps[state.currentStepId];
      if (!currentVisited?.fromTransitionId) return false;
      
      const fromTransition = state.transitions.find(t => 
        t.from_step_textid === currentVisited.fromTransitionId
      );
      if (!fromTransition) return false;
  
      this.context.setState({
        currentStepId: fromTransition.from_step_textid,
        path: this._updatePathHistory(fromTransition.from_step_textid, state.path)
      });
  
      renderCallback('backward');
      updateButtonsCallback();
      return true;
    }
  
    getAvailableTransitions() {
      const { transitions, currentStepId } = this.context.getState();
      return transitions.filter(t => 
        t.from_step_textid === currentStepId && 
        this._evaluateCondition(t.condition)
      );
    }
  
    _evaluateCondition(condition) { // задублировали в степменеджере
        try {
          console.log('parser.parse("indexOf(language, ate({language: ["python"]})', this.parser.parse("indexOf(language, 'python') >=0").evaluate({language: ['python', 'js', 'python']}));
          const { answers } = this.context.getState();
          return !condition || condition === 'true' || this.parser.parse(condition).evaluate(answers); // this.state. answers держим только для этого
        } catch {
          return false;
        }
      }
      

    _updateVisitedSteps(stepId, fromTransitionId) {
        if (!stepId) {
          console.error('Не передан stepId');
          return;
        }
        const state = this.context.getState();
        const visitedSteps = { ...state.visitedSteps }; // это на случай если state.visitedSteps null??
    
        // Инициализируем шаг если его нет
        if (!visitedSteps[stepId]) {
          visitedSteps[stepId] = { answers: {} };
        }
        // Обновляем переход
        visitedSteps[stepId].fromTransitionId = fromTransitionId;
    
        // Обновляем историю пути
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
  
   
    _isPreFinalStep() {
        const nextSteps = this.getAvailableTransitions().map(t => t.to_step_textid);
        return nextSteps.includes('result');
    }
    
  }