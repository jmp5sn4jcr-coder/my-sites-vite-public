// managers/DataManager.js
export class DataManager {
    constructor(context) {
      this.context = context;
    }
  
    restoreStepAnswers(stepId, container) {
        const state = this.context.getState();
        const savedAnswers = state.visitedSteps[stepId]?.answers || {};
        // Для каждого поля в
        const fields = container.querySelectorAll('input, select, textarea');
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
    
      saveCurrentStepAnswers(container) {
        const state = this.context.getState();
        const currentStep = state.steps.find(s => s.textId === state.currentStepId);
        if (!currentStep) return;
    
        const inputs = container.querySelectorAll('input, select, textarea');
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
  }