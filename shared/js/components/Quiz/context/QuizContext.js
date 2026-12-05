// QuizContext.js
export class QuizContext {
    constructor(initialState = {}) {
      this.state = {
        steps: [],
        transitions: [],
        currentStepId: null,
        visitedSteps: {},
        path: [],
        answers: {},
        ...initialState
      };
      
      this.subscribers = new Set(); // Set для избежания дубликатов
      this.middlewares = []; // Для логирования, аналитики и т.д.
    }
  
    // Основной метод обновления состояния
    setState(updater) {
      const previousState = { ...this.state };
      
      // updater может быть функцией или объектом
      const newState = typeof updater === 'function' 
        ? updater(previousState)
        : { ...previousState, ...updater };
      
      // Выполняем middleware (логирование, валидация и т.д.)
      const finalState = this._applyMiddlewares(previousState, newState);
      
      this.state = finalState;
      this._notifySubscribers(previousState, finalState);
    }
  
    // Подписка на изменения состояния
    subscribe(callback) {
      this.subscribers.add(callback);
      
      // Возвращаем функцию отписки
      return () => {
        this.subscribers.delete(callback);
      };
    }
  
    // Получение текущего состояния
    getState() {
      return { ...this.state }; // Возвращаем копию
    }
  
    // Middleware система (опционально)
    use(middleware) {
      this.middlewares.push(middleware);
    }
  
    // Вспомогательные методы
    getCurrentStep() {
      return this.state.steps.find(step => step.textId === this.state.currentStepId);
    }
  
    getAvailableTransitions(conditionEvaluator) {
      return this.state.transitions.filter(t => 
        t.from_step_textid === this.state.currentStepId && 
        (!t.condition || conditionEvaluator(t.condition))
      );
    }
  
    // Приватные методы
    _applyMiddlewares(previousState, newState) {
      return this.middlewares.reduce((state, middleware) => {
        return middleware(previousState, state) || state;
      }, newState);
    }
  
    _notifySubscribers(previousState, currentState) {
      this.subscribers.forEach(callback => {
        try {
          callback(currentState, previousState);
        } catch (error) {
          console.error('Error in subscriber:', error);
        }
      });
    }
  }