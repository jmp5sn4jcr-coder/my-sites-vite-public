import './_sandbox.css';

import { quizStepsMapper } from '../../../../shared/js/utils/mappers';
import FieldGenerator from '../../../../shared/js/components/Quiz/FieldGenerator';
import FieldSetGeneratorTrans from '../../../../shared/js/components/Quiz/FieldSetGenerator-test-trans';

const fieldGenerator = new FieldGenerator();
/*
// 1. Функция для загрузки данных квиза
async function loadQuizSteps() {
  try {
    const response = await fetch('https://api.termoblok.ru/quiz-steps');

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Ошибка при загрузке шагов квиза:', error);
    return []; // Возвращаем пустой массив в случае ошибки
  }
}

// 2. Загрузка и отображение квиза
async function renderQuiz() {
  const quizData = await loadQuizSteps();

  if (!quizData || !quizData.length) {
    // Показываем сообщение об ошибке или заглушку
    generator.appendField('form-container', {
      type: 'info',
      text: 'Не удалось загрузить вопросы. Пожалуйста, попробуйте позже.'
    });
    return;
  }

  // Преобразуем данные через mapper (если нужно)
  const mappedSteps = quizStepsMapper(quizData);

  // Рендерим каждый шаг
  mappedSteps.forEach(step => {
    if (step.fields) {
      generator.appendField('form-container', step.fields);
    }
  });
}

// 3. Запускаем загрузку при готовности DOM
document.addEventListener('DOMContentLoaded', renderQuiz);*/


//Попытка 2
/*
const quizForm = new FieldSetGenerator(
  {
    handleFormSubmit: (data)=> {
      console.log(data)
    }
  },
  fieldGenerator,
  'quiz-container',
  'prev-btn',
  'next-btn'
);

quizForm.loadSteps('https://api.termoblok.ru/quiz-steps', quizStepsMapper);
*/

const quizForm = new FieldSetGeneratorTrans(
  fieldGenerator,
  'quiz-container',
  'prev-btn',
  'next-btn',
  {
    handleDataSend: (data) => {
      console.log(data);
    }
  }
);

quizForm.loadSteps(
  'https://api.termoblok.ru/quiz-steps',
  'https://api.termoblok.ru/quiz-transitions',
  quizStepsMapper
);
