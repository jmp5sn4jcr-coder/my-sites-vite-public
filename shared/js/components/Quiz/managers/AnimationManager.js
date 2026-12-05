// managers/AnimationManager.js
export class AnimationManager {
    constructor() {
      //this.container = container;
    }
  
    setContainer(container) {
      this.container = container
    }

    async performStepTransition(direction, renderCallback) {
      // 1. Анимируем уход текущего шага (если есть)
      if (this.container.querySelector('fieldset')) {
        await this.animateStepOut(direction);
        this.container.innerHTML = '';
      }
  
      // 2. Вызываем колбэк для рендеринга нового шага
      const newStepElement = renderCallback();
      
      // 3. Анимируем появление нового шага
      await this.animateStepIn(direction, newStepElement);
      
      return newStepElement;
    }
  
    async animateStepOut(direction) {
      const currentFieldset = this.container.querySelector('fieldset');
      if (!currentFieldset) return;
  
      const classesToRemove = ['quiz-opacity-100', 'quiz-translate-x-0'];
      const classesToAdd = [
        'quiz-opacity-0',
        direction === 'forward' ? '-quiz-translate-x-4' : 'quiz-translate-x-4'
      ];
  
      const animationPromise = this.waitForTransitionEnd(currentFieldset);
      currentFieldset.classList.remove(...classesToRemove);
      currentFieldset.classList.add(...classesToAdd);
  
      await animationPromise;
    }
  
    async animateStepIn(direction, stepElement) {
      const hiddenClasses = [
        'quiz-opacity-0',
        direction === 'forward' ? 'quiz-translate-x-4' : '-quiz-translate-x-4'
      ];
      
      stepElement.classList.add(...hiddenClasses);
      this.container.appendChild(stepElement);
  
      this.forceReflow(stepElement);
      const animationPromise = this.waitForTransitionEnd(stepElement);
  
      requestAnimationFrame(() => {
        stepElement.classList.remove(...hiddenClasses);
      });
  
      await animationPromise;
    }
  
    waitForTransitionEnd(element) {
      return new Promise((resolve) => {
        const handleTransitionEnd = (e) => {
          if (e.target !== element) return;
          cleanup();
          resolve();
        };
  
        const timeoutId = setTimeout(() => {
          console.warn('Transition fallback triggered');
          cleanup();
          resolve();
        }, 1500);
  
        const cleanup = () => {
          element.removeEventListener('transitionend', handleTransitionEnd);
          clearTimeout(timeoutId);
        };
  
        element.addEventListener('transitionend', handleTransitionEnd);
      });
    }
  
    forceReflow(element) {
      void element.offsetHeight;
    }
  }